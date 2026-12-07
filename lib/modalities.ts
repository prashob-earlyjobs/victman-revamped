// The data types Victaman collects. Drives the home grid and, later,
// the per-modality landing pages in the SEO sheet.
export type ModalityMedia =
  | { kind: "video"; src: string; poster: string }
  | { kind: "image"; src: string }
  | { kind: "desk" };

export type Modality = {
  slug: string;
  name: string;
  short: string;
  examples: string[]; // "what you get" bullets on the home grid
  spec: string; // metadata line shown in mono on modality pages
  bullets: string[]; // 3 concrete lines
  formats: string[]; // delivery formats, shown as mono chips
  useCases: string[]; // who uses it, shown as small pills
  sample: { k: string; v: string }[]; // shown as a "sample record" card over the media
  media: ModalityMedia;
};

export const modalities: Modality[] = [
  {
    slug: "egocentric-video-data-collection",
    name: "Egocentric & exocentric video",
    short:
      "First-person and fixed-camera footage of people doing real tasks in homes, shops, kitchens and workplaces, one view or several in sync.",
    examples: ["Head-mounted capture", "Fixed and multi-view cameras", "Task and step labels"],
    spec: "ego · kitchen · 1080p60",
    bullets: [
      "Head-mounted, chest-mounted or fixed tripod cameras",
      "One view or several in sync on the same task",
      "Task, step and hand-object labels on request",
    ],
    formats: ["MP4 · H.264/H.265", "Per-episode JSON", "IMU sidecar (optional)"],
    useCases: ["Robotics", "Activity recognition", "Smart glasses"],
    sample: [
      { k: "view", v: "egocentric" },
      { k: "task", v: "chopping vegetables" },
      { k: "setting", v: "home kitchen" },
      { k: "capture", v: "1080p · 60 fps" },
    ],
    media: {
      kind: "video",
      src: "/clips/01-kitchen-pov.mp4",
      poster: "/clips/01-kitchen-pov.jpg",
    },
  },
  {
    slug: "indian-language-speech-data",
    name: "Speech in Indian languages",
    short:
      "Scripted and conversational speech from native speakers across languages, dialects, ages and acoustic settings.",
    examples: ["Read and spontaneous speech", "Code-mixed audio", "Transcripts on request"],
    spec: "speech · tamil · 16 kHz",
    bullets: [
      "Read prompts, conversations and spontaneous speech",
      "Native speakers of Indian languages, including code-mixed Hinglish",
      "Quiet rooms or real noisy places, as you specify",
    ],
    formats: ["WAV / FLAC · 16–48 kHz", "Transcripts TXT / JSON", "Speaker sheets"],
    useCases: ["Speech recognition", "Voice assistants", "Text to speech"],
    sample: [
      { k: "language", v: "Tamil" },
      { k: "style", v: "spontaneous" },
      { k: "audio", v: "16 kHz mono" },
      { k: "transcript", v: "included" },
    ],
    media: { kind: "image", src: "/hero/03.jpg" },
  },
  {
    slug: "screen-recording-data",
    name: "Desk & screen workflows",
    short:
      "Computer workflows, documents and handwriting recorded at real desks, with test accounts or redaction so no customer data is captured.",
    examples: ["Screen recordings with event logs", "Documents and OCR", "Handwriting"],
    spec: "screen · 1920×1080 · event log",
    bullets: [
      "Screen recordings with mouse and keyboard event logs",
      "Forms, documents, OCR and handwriting",
      "Test accounts, sample documents or redaction, so no customer data is captured",
    ],
    formats: ["MP4 screen capture", "JSONL event log", "PDF / PNG documents"],
    useCases: ["Computer-use agents", "Document AI", "OCR"],
    sample: [
      { k: "app", v: "spreadsheet" },
      { k: "events", v: "click · type · scroll" },
      { k: "screen", v: "1920×1080 · 30 fps" },
      { k: "pii", v: "redacted" },
    ],
    media: { kind: "desk" },
  },
  {
    slug: "image-data-collection",
    name: "Image datasets",
    short:
      "Photos captured to your brief: objects, documents, scenes, people and products under real-world conditions.",
    examples: ["Phone and camera capture", "Controlled variation", "Per-image metadata"],
    spec: "image · retail shelf · low light",
    bullets: [
      "Products, shelves, documents, streets and scenes",
      "Shot on real phones and cameras in real light",
      "Controlled angles and variation to your brief",
    ],
    formats: ["JPEG / PNG / HEIC", "CSV or JSON manifest", "EXIF kept or stripped"],
    useCases: ["Retail vision", "Document AI", "Object recognition"],
    sample: [
      { k: "subject", v: "retail shelf" },
      { k: "device", v: "smartphone" },
      { k: "light", v: "low" },
      { k: "angles", v: "front · 45°" },
    ],
    media: { kind: "image", src: "/clips/05-kirana-shelf-pov.jpg" },
  },
  {
    slug: "robotics-demonstration-data",
    name: "Robotics demonstrations",
    short:
      "Human demonstrations of manipulation and household tasks, recorded for imitation learning and physical AI.",
    examples: ["Teleoperation", "Hand and object tracking", "Task success labels"],
    spec: "demo · fold laundry · multi-cam",
    bullets: [
      "Human demonstrations of household and workshop tasks",
      "Teleoperation and multi-camera setups",
      "Task success and failure labels",
    ],
    formats: ["RLDS", "LeRobot", "HDF5", "MP4 + JSON"],
    useCases: ["Imitation learning", "Humanoids", "Manipulation"],
    sample: [
      { k: "task", v: "soldering a joint" },
      { k: "views", v: "head + bench" },
      { k: "outcome", v: "success" },
      { k: "format", v: "LeRobot" },
    ],
    media: {
      kind: "video",
      src: "/clips/06-soldering-pov.mp4",
      poster: "/clips/06-soldering-pov.jpg",
    },
  },
  {
    slug: "custom-data-collection",
    name: "Custom collection",
    short:
      "Something not on this list? Bring the spec. If it can be captured with consent in India, we can scope it.",
    examples: ["Sensor and multimodal", "Field surveys", "New capture protocols"],
    spec: "custom · your protocol · your format",
    bullets: [
      "Sensor, IMU and multimodal capture",
      "Field surveys and new capture protocols",
      "A paid pilot first, then scale",
    ],
    formats: ["Your schema", "Your storage"],
    useCases: ["Anything not listed"],
    sample: [
      { k: "spec", v: "your protocol" },
      { k: "pilot", v: "first" },
      { k: "delivery", v: "your bucket" },
    ],
    media: {
      kind: "video",
      src: "/clips/04-sewing-machine-pov.mp4",
      poster: "/clips/04-sewing-machine-pov.jpg",
    },
  },
];
