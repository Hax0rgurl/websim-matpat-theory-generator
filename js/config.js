// Configuration and tweakable values

// Research Configuration
/** @tweakable Enable fetching a Wikipedia summary to seed the research stage (true/false) */
export const USE_WIKIPEDIA_SUMMARY = true;
/** @tweakable Maximum characters of the Wikipedia summary to include in the research context */
export const WIKIPEDIA_SUMMARY_MAX_LENGTH = 1000;
/** @tweakable System prompt guiding the AI during the initial research stage */
export const RESEARCH_SYSTEM_PROMPT = "You are a research assistant. Provide detailed, factual information about the topic, including statistics, history, and interesting connections. Focus on unusual or surprising facts that could form the basis of an interesting theory.";
/** @tweakable Prefix for the user‐facing research request */
export const RESEARCH_MESSAGE_PREFIX = "Research and provide key facts, statistics, history, and interesting details about: ";

// Visual Effects
/** @tweakable Controls the intensity of UI element glows (0-20) */
export const DEFAULT_GLOW_INTENSITY = 10;
/** @tweakable Controls how fast text appears (ms between characters) */
export const TYPING_SPEED = 50;
/** @tweakable Controls the volume of typing sounds (0-1) */
export const TYPING_SOUND_VOLUME = 0.2;

// Modal Settings
/** @tweakable Controls the fade-in animation duration for modals (ms) */
export const MODAL_FADE_DURATION = 300;
/** @tweakable Controls the scale of modals when opening (1-1.2) */
export const MODAL_SCALE = 1.05;
/** @tweakable Controls modal background opacity (0-1) */
export const MODAL_BACKDROP_OPACITY = 0.8;
/** @tweakable Controls modal distance from top of screen (px) */
export const MODAL_TOP_OFFSET = 50;

// Animation Timings
/** @tweakable Duration of animation effects (ms) */
export const ANIMATION_DURATION = 500;
/** @tweakable Controls how long MatPat bobs up and down (ms) */
export const MATPAT_BOB_DURATION = 500;
/** @tweakable Controls how far MatPat moves when bobbing (pixels) */
export const MATPAT_BOB_DISTANCE = 5;
/** @tweakable Duration of the text collapse animation (ms) */
export const COLLAPSE_DURATION = 1000;
/** @tweakable Controls how long the hammer swing animation lasts (ms) */
export const HAMMER_SWING_DURATION = 1000;
/** @tweakable Controls the pause between text sections (ms) */
export const SECTION_PAUSE_DURATION = 500;

// Confetti Settings
/** @tweakable Controls how many confetti particles appear */
export const CONFETTI_PARTICLE_COUNT = 50;
/** @tweakable Controls how fast confetti particles move */
export const CONFETTI_VELOCITY = 30;
/** @tweakable Controls how wide confetti spreads (degrees) */
export const CONFETTI_SPREAD = 360;
/** @tweakable Controls how long confetti particles last (ms) */
export const CONFETTI_DURATION = 5000;
/** @tweakable Controls confetti spawn interval (ms) */
export const CONFETTI_INTERVAL = 250;

// UI Settings
/** @tweakable Controls default font size (px) */
export const DEFAULT_FONT_SIZE = 16;
/** @tweakable Controls line spacing (multiplier) */
export const DEFAULT_LINE_HEIGHT = 1.5;
/** @tweakable Controls how long celebration popup stays visible (ms) */
export const CELEBRATION_POPUP_DURATION = 5000;

// Theory Generation Settings
/** @tweakable Controls minimum words per theory section */
export const MIN_SECTION_WORDS = 50;
/** @tweakable Controls maximum words per theory section */
export const MAX_SECTION_WORDS = 200;
/** @tweakable Controls minimum number of sections per theory */
export const MIN_SECTIONS = 3;
/** @tweakable Controls maximum number of sections per theory */
export const MAX_SECTIONS = 8;
/** @tweakable Controls auto-scroll smooth duration (ms) */
export const SCROLL_DURATION = 500;
/** @tweakable Controls how far from bottom to trigger auto-scroll (px) */
export const SCROLL_TRIGGER_DISTANCE = 100;

// Image Generation Settings
/** @tweakable Controls number of images per theory */
export const IMAGES_PER_THEORY = 3;
/** @tweakable Controls image width (px) */
export const DEFAULT_IMAGE_WIDTH = 512;
/** @tweakable Controls image height (px) */
export const DEFAULT_IMAGE_HEIGHT = 512;
/** @tweakable The detail level for AI image prompts ("very detailed", "basic", "photo-realistic", etc.) */
export const IMAGE_PROMPT_DETAIL_LEVEL = "very detailed";
/** @tweakable Allowed set of image output aspect ratios for AI generation (e.g. ["1:1", "4:3", "16:9"]) */
export const ALLOWED_IMAGE_ASPECT_RATIOS = ["1:1", "4:3", "16:9"];
/** @tweakable Default style for AI images ("realistic", "cartoon", "pixel art", etc.) */
export const DEFAULT_IMAGE_STYLE = "realistic";
/** @tweakable Controls the diversity of AI-generated images (0 = very similar, 1 = very diverse) */
export const IMAGE_DIVERSITY = 0.5;

// Default GUI toggles
/** @tweakable Default: Show MatPat image in UI */
export const DEFAULT_SHOW_MATPAT = true;
/** @tweakable Default: Enable glow effects on the GUI */
export const DEFAULT_SHOW_GLOW = true;
/** @tweakable Default: Let AI add emojis to theory text */
export const DEFAULT_USE_EMOJIS = false;

// UI Element Sizes
/** @tweakable Controls continue button size (px) */
export const CONTINUE_BUTTON_SIZE = {
  width: 120,
  height: 40
};

// Theme Colors
/** @tweakable Main theme colors */
export const THEME_COLORS = {
  game: '#ffff00',
  food: '#ff4444',
  film: '#44ff44',
  style: '#44ffff'
};
/** @tweakable Available theory channel keys (matching data-channel attributes) */
export const THEORY_CHANNELS = ['game', 'food', 'film', 'style'];
/** @tweakable Display labels for each theory channel */
export const CHANNEL_LABELS = {
  game: 'Game Theory',
  food: 'Food Theory',
  film: 'Film Theory',
  style: 'Style Theory',
};
/** @tweakable Width of the settings modal content (percentage of viewport width) */
export const SETTINGS_MODAL_WIDTH_PERCENT = 80;
/** @tweakable Maximum width of the settings modal content (pixels) */
export const SETTINGS_MODAL_MAX_WIDTH_PX = 800;
/** @tweakable Vertical offset of the settings modal from top of viewport (pixels) */
export const SETTINGS_MODAL_TOP_OFFSET = 50;
/** @tweakable Minimum words for theory length slider */
export const MIN_THEORY_LENGTH = 200;
/** @tweakable Maximum words for theory length slider */
export const MAX_THEORY_LENGTH = 2000;
/** @tweakable Step increment for theory length slider */
export const THEORY_LENGTH_STEP = 100;
/** @tweakable Default selected theory length (words) */
export const DEFAULT_THEORY_LENGTH = 500;
/** @tweakable Controls the size of the hammer image displayed during swing animation (px) */
export const HAMMER_IMAGE_SIZE = { width: 80, height: 80 };
/** @tweakable Controls max height of settings dialog (vh) */
export const SETTINGS_DIALOG_MAX_HEIGHT_VH = 80;

// Settings Window Styling
/** @tweakable Background color of the settings window */
export const SETTINGS_WINDOW_BACKGROUND_COLOR = "#2a2a2a";
/** @tweakable Backdrop opacity for the settings window (0-1) */
export const SETTINGS_WINDOW_BACKDROP_OPACITY = 0.8;

// Version History modal/window
/** @tweakable Controls width of the version history modal (percentage of viewport width) */
export const VERSION_HISTORY_WIDTH_PERCENT = 70;
/** @tweakable Controls maximum width of the version history modal (pixels) */
export const VERSION_HISTORY_MAX_WIDTH_PX = 700;
/** @tweakable Controls background color of the version history modal */
export const VERSION_HISTORY_BACKGROUND_COLOR = "#2a2a2a";
/** @tweakable Controls backdrop opacity of the version history modal (0-1) */
export const VERSION_HISTORY_BACKDROP_OPACITY = 0.5;

// --- AI Image Generator Advanced Prompt Tweakables ---
/** @tweakable When true, always tell the AI image generator to produce images with a transparent background if possible */
export const FORCE_TRANSPARENT_IMAGES = false;
/** @tweakable Extra prompt/instruction given to the AI for ALL generated images (for global style guidance, e.g. 'vivid, high contrast, game-theory style') */
export const GLOBAL_IMAGE_STYLE_INSTRUCTIONS = "high contrast, energetic, vivid, on-topic for YouTube theory thumbnail";
/** @tweakable Preferred negative prompt (things the image must NOT include, e.g. 'no text, no watermarks, not blurry') */
export const IMAGE_NEGATIVE_PROMPT = "no text, no watermarks, not blurry, not cropped poorly, not NSFW";

// --- Help Modal & Button Customization ---
/** @tweakable The pixel size (diameter, in px) of the help button */
export const HELP_BUTTON_SIZE_PX = 50;
/** @tweakable Help button's top offset from the page (in px) */
export const HELP_BUTTON_TOP_OFFSET_PX = 20;
/** @tweakable Help button's left offset from the page (in px) */
export const HELP_BUTTON_LEFT_OFFSET_PX = 20;
/** @tweakable Help button background color */
export const HELP_BUTTON_BG_COLOR = "#ffff00";
/** @tweakable Help button icon color */
export const HELP_BUTTON_ICON_COLOR = "black";
/** @tweakable Help modal width (percent of viewport) */
export const HELP_MODAL_WIDTH_PERCENT = 80;
/** @tweakable Help modal max width (px) */
export const HELP_MODAL_MAX_WIDTH_PX = 800;
/** @tweakable Help modal padding (px) */
export const HELP_MODAL_PADDING_PX = 20;
/** @tweakable Help modal background color */
export const HELP_MODAL_BG_COLOR = "#2a2a2a";
/** @tweakable Help modal text color */
export const HELP_MODAL_TEXT_COLOR = "white";
/** @tweakable Help modal backdrop opacity (0-1) */
export const HELP_MODAL_BACKDROP_OPACITY = 0.8;