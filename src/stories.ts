export const stories = {
  screen: [
    "Ask screen",
    "Solve a coding challenge on screen",
    "Hover over the sparkle, crop the exercise and try Solve code. This tour uses a sample answer.",
  ],
  paste: [
    "Quick paste",
    "Assemble a project update",
    "Watch each clip fly to the caret, then move to the front of the bar.",
  ],
  history: [
    "History",
    "Recover a link from yesterday",
    "Open history, filter URLs and paste the matching project link.",
  ],
  rewrite: [
    "Rewrite",
    "Polish a message before sending",
    "Select a rough draft and watch Rewrite replace the text in place.",
  ],
  tasks: [
    "AI actions",
    "Turn meeting notes into tasks",
    "Use Tab in clipboard history to extract owners and deadlines.",
  ],
  images: [
    "Images",
    "Prepare screenshots for the web",
    "Select files in Explorer, resize the batch and export WebP copies.",
  ],
  focus: [
    "Focus Grove",
    "Finish a focused work session",
    "Start a five-minute session and see the tree bloom in accelerated time.",
  ],
  events: [
    "Events",
    "Get a reminder before a call",
    "Open the upcoming agenda and see a calendar reminder arrive.",
  ],
  media: [
    "Media",
    "Change tracks while you work",
    "Pause, skip and resume a sample track from the bar.",
  ],
  settings: [
    "Settings",
    "Personalize your desktop",
    "Explore the bar layout, clipboard settings and capture protection.",
  ],
} as const;
export type Story = keyof typeof stories;
export const names = Object.keys(stories) as Story[];
