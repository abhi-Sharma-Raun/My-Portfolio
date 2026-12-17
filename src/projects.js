// Add future projects to this array. The order here is the order on the site.
export const projects = [
  {
    id: "nco-classification",
    category: "Applied AI · Backend",
    title: "NCO Classification Chatbot",
    description: "Maps natural-language job descriptions to National Classification of Occupations codes and asks for more context when the match is ambiguous.",
    stack: ["Python", "FastAPI", "LangGraph", "ChromaDB", "PostgreSQL"],
    highlights: [
      "Built a three-stage workflow that expands the query, retrieves occupation records and analyzes candidate matches.",
      "Used LangGraph interrupts and PostgreSQL checkpoints to pause ambiguous requests and resume after clarification.",
      "Wrote evaluation checks for classification accuracy and retrieval quality across test queries."
    ],
    links: [
      { label: "View source", url: "https://github.com/abhi-Sharma-Raun/NCO-Classification-Chatbot" },
      { label: "Try demo", url: "https://nco-classification-chatbot-frontend.vercel.app/" }
    ]
  },
  {
    id: "more-than-attention",
    category: "Deep learning · Research implementation",
    title: "more-than-attention",
    description: "Reimplemented an encoder–decoder Transformer and a Longformer encoder in PyTorch to explore how attention works across sequence lengths.",
    stack: ["Python", "PyTorch", "Transformers"],
    highlights: [
      "Implemented multi-head self-attention, cross-attention, positional encodings, masking, residual connections, layer normalization and feed-forward layers.",
      "Implemented sparse local attention and global attention for longer sequences.",
      "Exposed window size, dilation, head count and model depth for architecture experiments."
    ],
    links: [
      { label: "View source", url: "https://github.com/abhi-Sharma-Raun/more-than-attention" }
    ]
  }
];
