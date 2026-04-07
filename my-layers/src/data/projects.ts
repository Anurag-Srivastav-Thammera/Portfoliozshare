export interface Project {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AI-Powered Analytics Dashboard",
    summary: "Built a real-time analytics platform using React, TypeScript, and machine learning models to predict user behavior.",
    tags: ["React", "TypeScript", "ML", "Analytics"],
    link: "#"
  },
  {
    id: "2",
    title: "E-Commerce Platform",
    summary: "Developed an Agentic AI e-commerce solution with payment integration, inventory management, and customer analytics.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    link: "#"
  },
  {
    id: "3",
    title: "Healthcare Management System",
    summary: "Created a HIPAA-compliant healthcare platform for patient records, appointments, and telemedicine.",
    tags: ["React", "AWS", "Security", "Healthcare"],
    link: "#"
  },
  {
    id: "4",
    title: "IoT Device Controller",
    summary: "Engineered an IoT platform for managing smart home devices with real-time monitoring and automation.",
    tags: ["IoT", "React", "WebSocket", "Python"],
    link: "#"
  },
  {
    id: "5",
    title: "Social Media Analytics Tool",
    summary: "Built a comprehensive tool for tracking social media metrics, sentiment analysis, and engagement patterns.",
    tags: ["React", "D3.js", "NLP", "APIs"],
    link: "#"
  },
  {
    id: "6",
    title: "Blockchain Voting System",
    summary: "Developed a secure, transparent voting platform using blockchain technology and smart contracts.",
    tags: ["Blockchain", "Solidity", "Web3", "React"],
    link: "#"
  }
];
