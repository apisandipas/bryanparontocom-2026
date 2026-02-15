export interface Project {
  title: string
  description: string
  tags: string[]
  link: string
}

export const projects: Project[] = [
  {
    title: 'Cloud Migration Platform',
    description:
      'Led the architecture and development of a cloud migration platform that automated infrastructure provisioning and application deployment across AWS and GCP.',
    tags: ['TypeScript', 'AWS', 'Terraform', 'React'],
    link: '#',
  },
  {
    title: 'Real-Time Analytics Dashboard',
    description:
      'Built a real-time analytics dashboard processing millions of events per day with sub-second latency using event-driven architecture.',
    tags: ['Node.js', 'Kafka', 'PostgreSQL', 'D3.js'],
    link: '#',
  },
  {
    title: 'Developer Productivity CLI',
    description:
      'Created an open-source CLI tool that streamlines common development workflows, reducing setup time by 80% for new team members.',
    tags: ['Go', 'CLI', 'Open Source', 'DevOps'],
    link: '#',
  },
  {
    title: 'E-Commerce Microservices',
    description:
      'Designed and implemented a microservices architecture for a high-traffic e-commerce platform handling 50k+ concurrent users.',
    tags: ['Kubernetes', 'gRPC', 'Redis', 'React'],
    link: '#',
  },
]
