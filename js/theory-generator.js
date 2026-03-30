import { audioManager } from './audio-manager.js';
import { animationManager } from './animations.js';
import { settingsManager } from './settings.js';
import {
  TYPING_SPEED,
  USE_WIKIPEDIA_SUMMARY,
  WIKIPEDIA_SUMMARY_MAX_LENGTH,
  RESEARCH_SYSTEM_PROMPT,
  RESEARCH_MESSAGE_PREFIX,
  IMAGES_PER_THEORY,
  DEFAULT_IMAGE_WIDTH,
  DEFAULT_IMAGE_HEIGHT,
  IMAGE_PROMPT_DETAIL_LEVEL,
  ALLOWED_IMAGE_ASPECT_RATIOS,
  DEFAULT_IMAGE_STYLE,
  IMAGE_DIVERSITY,
  FORCE_TRANSPARENT_IMAGES,
  GLOBAL_IMAGE_STYLE_INSTRUCTIONS,
  IMAGE_NEGATIVE_PROMPT,
} from './config.js';

/** @tweakable Controls delay (ms) after displaying an inserted theory image */
const IMAGE_INSERT_DELAY = 500;
/** @tweakable Regex string for splitting theory text into sections */
const SECTION_SPLIT_REGEX = '(?=[-•]|\\n\\n)';

class TheoryGenerator {
  constructor() {
    this.conversationHistory = [];
    this.currentChannel = 'game';
    this.isTyping = false;
    this.textQueue = [];
    this.currentTextIndex = 0;
  }

  async generateTheory() {
    const topicInput = document.getElementById('topic-input');
    const theoryContainer = document.getElementById('theory-container');
    const theoryText = document.getElementById('theory-text');
    const loading = document.getElementById('loading');
    const matpat = document.getElementById('matpat');
    const theoryLength = parseInt(document.getElementById('length-slider').value);

    if (!topicInput.value.trim()) {
      alert('Please enter a topic first!');
      return;
    }

    matpat.classList.add('talking');
    loading.style.display = 'flex';
    theoryContainer.style.display = 'none';

    try {
      // Build research context with optional Wikipedia summary
      const researchMessages = [];
      if (USE_WIKIPEDIA_SUMMARY) {
        try {
          const wikiRes = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topicInput.value)}`
          );
          if (wikiRes.ok) {
            const wikiData = await wikiRes.json();
            const summary = wikiData.extract || "";
            researchMessages.push({
              role: "system",
              content: `Wikipedia summary (first ${WIKIPEDIA_SUMMARY_MAX_LENGTH} chars): ${summary.substring(0, WIKIPEDIA_SUMMARY_MAX_LENGTH)}`
            });
          }
        } catch (err) {
          console.warn("Wikipedia summary fetch error:", err);
        }
      }
      // Add our configurable system prompt
      researchMessages.push({ role: "system", content: RESEARCH_SYSTEM_PROMPT });
      // Add the user-facing research request
      researchMessages.push({
        role: "user",
        content: `${RESEARCH_MESSAGE_PREFIX}${topicInput.value}`
      });
      const research = await websim.chat.completions.create({ messages: researchMessages });

      // ----- IMAGE PROMPT GENERATION -----
      // Select random aspect ratio
      const aspect = ALLOWED_IMAGE_ASPECT_RATIOS[
        Math.floor(Math.random() * ALLOWED_IMAGE_ASPECT_RATIOS.length)
      ];

      // Dynamic image styles available by channel, or fallback to default
      const channelImageStyles = {
        game: "videogame style, vibrant, bold, dramatic, digital art",
        food: "food photography, appetizing, well lit, photo-realistic, colorful",
        film: "cinematic still, movie poster, high contrast, film grain, sharp focus",
        style: "editorial fashion, stylish, elegant, high-contrast, Pinterest style"
      };
      const channelStyle = channelImageStyles[this.currentChannel] || DEFAULT_IMAGE_STYLE;

      // Prompt for image prompts
      const imagePromptCompletion = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content:
              `You are an expert AI image prompt engineer for AI image generators.

Given the following research, create ${IMAGES_PER_THEORY} separate, ${IMAGE_PROMPT_DETAIL_LEVEL} prompts for images that:

- Illustrate or symbolize key ideas or dramatic moments from the theory. 
- Are suitable for YouTube video thumbnail images on a theory or explainer channel;
- Match this style: ${channelStyle}, ${GLOBAL_IMAGE_STYLE_INSTRUCTIONS}
- Exclude: ${IMAGE_NEGATIVE_PROMPT}
- Use at least some direct references to the research.
- Each image prompt should include a "description" and a "style" field. 

RESEARCH:
"${research.content}"

Respond ONLY in JSON using this structure:
{
  "prompts": [
    {
      "description": "string",
      "style": "string" // e.g. "realistic", "artistic", "diagram", etc
    }
  ]
}
`
          }
        ],
        json: true
      });

      const imagePrompts = JSON.parse(imagePromptCompletion.content).prompts;

      const imagePromises = imagePrompts.map((prompt, i) =>
        websim.imageGen({
          prompt: `${prompt.description}, ${prompt.style} style, ${channelStyle}, ${IMAGE_PROMPT_DETAIL_LEVEL}, ${GLOBAL_IMAGE_STYLE_INSTRUCTIONS}`,
          aspect_ratio: aspect,
          width: DEFAULT_IMAGE_WIDTH,
          height: DEFAULT_IMAGE_HEIGHT,
          transparent: !!FORCE_TRANSPARENT_IMAGES,
          // Diversity/seed could be modulated here, e.g. by using i in combination with IMAGE_DIVERSITY
          ...(IMAGE_DIVERSITY > 0 ? { seed: Math.floor(Math.random() * 100000 * IMAGE_DIVERSITY + i * 1e3) } : {})
        })
      );

      // theory content generation
      const newMessage = {
        role: "user", 
        content: `Using this research: "${research.content}", generate a Game Theory style explanation/theory about: ${topicInput.value}`
      };
      
      this.conversationHistory.push(newMessage);
      this.conversationHistory = this.conversationHistory.slice(-5);

      const systemPrompts = {
        game: `You are MatPat from Game Theory. Using the provided research, respond in his signature enthusiastic style, using his catchphrases and mannerisms.`,
        food: `You are MatPat from Food Theory. Focus on the culinary science, chemistry, and history behind foods and restaurants. Use food puns and cooking terminology.`,
        film: `You are MatPat from Film Theory. Analyze plot holes, hidden meanings, and behind-the-scenes secrets. Reference cinematography, directing techniques, and movie history.`,
        style: `You are MatPat from Style Theory. Break down fashion trends, design principles, and style evolution. Reference color theory, fashion history, and cultural impact.`
      };

      const completion = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `${systemPrompts[this.currentChannel]}
              Include lots of "BUT WAIT!" moments, references to science/math/history, and wild but seemingly logical connections.
              
              Format your response with clear sections and bullet points like this:
              - Start with an attention-grabbing introduction
              - Use bullet points for listing evidence or key points
              - Include at least 2-3 main sections with supporting bullet points
              - Add dramatic "BUT WAIT!" revelations between sections
              - Include numerical data or statistics when relevant
              - End with a mind-blowing conclusion
              
              Always end with "But hey, that's just a theory, a ${this.currentChannel.charAt(0).toUpperCase() + this.currentChannel.slice(1)} Theory! Thanks for watching!"
              Keep responses approximately ${theoryLength} words.
              Be energetic, use caps lock for emphasis occasionally, and maintain a fun, engaging tone.
              Reference specific facts from the research to make your theory more credible.`
          },
          ...this.conversationHistory
        ]
      });

      const generatedImages = await Promise.all(imagePromises);

      this.textQueue = this.splitIntoSections(completion.content);

      const sectionsPerImage = Math.floor(this.textQueue.length / generatedImages.length);
      generatedImages.forEach((img, index) => {
        const position = (index + 1) * sectionsPerImage;
        if (position < this.textQueue.length) {
          this.textQueue.splice(
            position,
            0,
            `<div class="theory-image"><img src="${img.url}" alt="Theory illustration" style="width:100%; height:100%; object-fit:cover;"></div>`
          );
        }
      });

      matpat.classList.remove('talking');
      loading.style.display = 'none';
      theoryContainer.style.display = 'block';

      theoryText.innerHTML = '';
      theoryContainer.scrollTop = 0;

      theoryContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

      this.currentTextIndex = 0;
      this.isTyping = false;

      this.typeNextSection();

      this.conversationHistory.push(completion);

    } catch (error) {
      matpat.classList.remove('talking');
      console.error('Error:', error);
      loading.style.display = 'none';
      theoryText.textContent = 'Oops! Something went wrong generating the theory. Please try again!';
      theoryContainer.style.display = 'block';
    }
  }

  async typeText(text) {
    if (settingsManager.currentSettings.useEmojis) {
      text = this.addEmojisToText(text);
    }

    const theoryText = document.getElementById('theory-text');
    const matpat = document.getElementById('matpat');
    const theoryContainer = document.getElementById('theory-container');

    this.isTyping = true;
    matpat.classList.add('talking');

    if (text.startsWith('<div class="theory-image">')) {
      theoryText.innerHTML += text;
      theoryContainer.scrollTop = theoryContainer.scrollHeight;
      await new Promise(resolve => setTimeout(resolve, IMAGE_INSERT_DELAY));
    } else {
      const words = text.split(' ');
      for (let i = 0; i < words.length && this.isTyping; i++) {
        const word = words[i];
        if (word.startsWith('-') || word.startsWith('•')) {
          theoryText.innerHTML += '<br>• ' + word.substring(1);
        } else {
          theoryText.innerHTML += (i > 0 ? ' ' : '') + word;
        }

        audioManager.playRandomTypeSound();

        theoryContainer.scrollTop = theoryContainer.scrollHeight;

        const containerRect = theoryContainer.getBoundingClientRect();
        if (containerRect.bottom > window.innerHeight) {
          window.scrollTo({
            top: window.scrollY + (containerRect.bottom - window.innerHeight) + 100,
            behavior: 'smooth'
          });
        }

        await new Promise(resolve => setTimeout(resolve, TYPING_SPEED));
      }
    }

    matpat.classList.remove('talking');
    this.isTyping = false;

    const processedIndex = this.currentTextIndex - 1;
    if (processedIndex < this.textQueue.length - 1) {
      this.createContinueButton();
    } else {
      this.showGenerateNewButton();
    }
  }

  typeNextSection() {
    if (this.currentTextIndex < this.textQueue.length) {
      this.typeText(this.textQueue[this.currentTextIndex]);
      this.currentTextIndex++;
    }
  }

  createContinueButton() {
    const existingBtn = document.querySelector('.continue-btn');
    if (existingBtn) {
      existingBtn.remove();
    }

    const btn = document.createElement('button');
    btn.textContent = 'Continue';
    btn.className = 'continue-btn';
    btn.onclick = () => {
      btn.remove();
      this.typeNextSection();
    };
    document.getElementById('theory-container').appendChild(btn);

    btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  showGenerateNewButton() {
    const generateNewBtn = document.getElementById('generateNew');
    generateNewBtn.style.display = 'block';
    generateNewBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  resetAndGenerateNew() {
    const topicInput = document.getElementById('topic-input');
    animationManager.animateHammerSwing(topicInput).then(() => {
      const theoryContainer = document.getElementById('theory-container');
      theoryContainer.classList.add('theory-container-collapse');
      setTimeout(() => {
        this.resetState();
      }, 1000);
    });
  }

  resetState() {
    const theoryContainer = document.getElementById('theory-container');
    const theoryText = document.getElementById('theory-text');
    const generateNewBtn = document.getElementById('generateNew');
    const topicInput = document.getElementById('topic-input');

    theoryContainer.style.display = 'none';
    theoryContainer.classList.remove('theory-container-collapse');
    generateNewBtn.style.display = 'none';
    theoryText.innerHTML = '';
    topicInput.value = '';
    this.currentTextIndex = 0;
    this.textQueue = [];
  }

  splitIntoSections(text) {
    const splitter = new RegExp(SECTION_SPLIT_REGEX);
    return text
      .split(splitter)
      .map(section => section.trim())
      .filter(section => section);
  }

  addEmojisToText(text) {
    const emojiMappings = {
      'theory': '🤔',
      'game': '🎮',
      'food': '🍔',
      'film': '🎬',
      'style': '👗',
      'but wait': '⚡',
      'evidence': '🔍',
      'conclusion': '💡'
    };

    Object.entries(emojiMappings).forEach(([word, emoji]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      text = text.replace(regex, `${emoji} ${word}`);
    });

    return text;
  }
}

export const theoryGenerator = new TheoryGenerator();