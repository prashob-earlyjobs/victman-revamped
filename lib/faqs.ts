import { home, type FaqItem } from "@/lib/pages";

export const buyerFaqs: FaqItem[] = [
  ...home.faqs,
  {
    q: "Which delivery formats do you support?",
    a: "Common formats include MP4 video with JSON or CSV metadata, WAV or FLAC audio with transcripts, JPEG or PNG images with a manifest, screen recordings with event logs, and robot learning formats such as RLDS, LeRobot and HDF5. Where possible we deliver in the format your pipeline already uses.",
  },
];

export const partnerFaqs: FaqItem[] = [
  {
    q: "Do partners need their own camera?",
    a: "No equipment is needed to register. Many projects only need a smartphone. When a project needs a specific camera or rig, the brief says so before you accept it.",
  },
  {
    q: "Does registering as a partner guarantee work?",
    a: "No. Registering adds you to our partner network. We invite partners to projects that match their location, language, skills and equipment.",
  },
  {
    q: "Can I collect desk or computer work?",
    a: "Yes, some projects record computer workflows, documents or handwriting. These use test accounts, sample documents or redaction so no real customer data is captured.",
  },
];
