export const FEATURES = [
  {
    id: "logging",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Breakdown Event Logging",
    description:
      "Record all faults as they occur — description, severity, location, and actions taken. Nothing is missed, nothing forgotten.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    tag: "Real-time",
    tagColor: "#006a66",
  },
  {
    id: "history",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Asset Linked Failure History",
    description:
      "Each breakdown is linked to the asset on which it occurred. Over time, you develop a full failure history showing patterns, chronic problems, and underlying causes.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
    tag: "Analytics",
    tagColor: "#532aa8",
  },
  {
    id: "workflow",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Repair Workflow Tracking",
    description:
      "Monitor all repairs from the moment a breakdown is reported through to final sign-off. Everyone knows what is happening, what is pending, and who is responsible.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80",
    tag: "Workflow",
    tagColor: "#006a66",
  },
  {
    id: "mttr",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Downtime & MTTR Analytics",
    description:
      "Time the duration of each asset outage and your team's speed to fix it. Use Mean Time to Repair data to identify where your response process needs improvement.",
    img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=700&q=80",
    tag: "Intelligence",
    tagColor: "#532aa8",
  },
  {
    id: "recurring",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    title: "Recurring Failure Identification",
    description:
      "FusionEdge identifies common breakdown patterns across assets, enabling you to act before the next failure occurs — not after.",
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=80",
    tag: "Predictive",
    tagColor: "#006a66",
  },
];
