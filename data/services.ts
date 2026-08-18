
export interface Service {
  category: string;
  items: { name: string; description: string }[];
}

export const services: Service[] = [
  {
    category: 'Strategy',
    items: [
      { name: 'Digital Strategy', description: 'Growth systems grounded in real data. Market analysis, audience mapping, and a direct path from investment to revenue.' },
      { name: 'Brand Strategy', description: 'Positioning, messaging, and competitive differentiation that gives your company a distinct, defensible identity.' },
      { name: 'Growth Planning', description: 'Channel selection, resource allocation, and 90-day roadmaps built around your specific business objectives.' },
    ],
  },
  {
    category: 'Marketing',
    items: [
      { name: 'Performance Marketing', description: 'Paid media built to pay off. Google, Meta, LinkedIn — precise targeting and relentless optimization.' },
      { name: 'SEO & Content', description: 'Sustainable organic growth through technical foundations, authoritative content, and strategic link acquisition.' },
      { name: 'Social Media', description: 'Social strategies that build real audiences, not vanity metrics. Content and community that converts.' },
    ],
  },
  {
    category: 'Design',
    items: [
      { name: 'Brand Identity', description: 'Visual systems, logos, and tone of voice that give companies a memorable identity in competitive markets.' },
      { name: 'UI/UX Design', description: 'Interface design rooted in user psychology — every interaction designed to reduce friction and increase conversion.' },
      { name: 'Creative Direction', description: 'Art direction, campaign concepting, and visual storytelling that earns attention in crowded feeds.' },
    ],
  },
  {
    category: 'Technology',
    items: [
      { name: 'Web Development', description: 'From landing pages to complex platforms — built to perform, scale, and convert.' },
      { name: 'Mobile Applications', description: 'Native Android applications we have built and launched on the Play Store. See our work above.' },
      { name: 'Web Applications', description: 'Full-stack web applications with clean architecture, built for real operational use at scale.' },
    ],
  },
];
