export interface DemoStep {
  id: string;
  title: string;
  description: string;
  href: string;
  highlight?: string;
}

export const demoSteps: DemoStep[] = [
  {
    id: "dashboard",
    title: "Command Center",
    description:
      "Portfolio is live: $12.85M · AI flags Technology concentration at 42%.",
    href: "/dashboard",
    highlight: "risk-warning",
  },
  {
    id: "engine",
    title: "FSM Decision Engine",
    description:
      "NVDA in Active Management. Switch to TSLA to see Profit Protection after risk rise.",
    href: "/engine?position=pos-nvda",
    highlight: "fsm-graph",
  },
  {
    id: "trade",
    title: "Trade TRD-20482",
    description: "Open the NVDA timeline — signal → risk check → open → HOLD.",
    href: "/trades/TRD-20482",
    highlight: "timeline",
  },
  {
    id: "assistant",
    title: "AI Assistant",
    description: 'Ask: "Why did the system reduce Tesla exposure?"',
    href: "/assistant?thread=chat-tsla",
    highlight: "chat",
  },
  {
    id: "audit",
    title: "Audit Log",
    description: "Decision #98271 records the FSM transition with full reasons.",
    href: "/audit?q=98271",
    highlight: "decision-98271",
  },
];
