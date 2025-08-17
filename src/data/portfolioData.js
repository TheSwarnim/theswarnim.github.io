import avatarImg from '../assets/myself.png';

const data = {
  name: 'Swarnim Pratap Singh',
  title: 'AI Researcher',
  headline: 'AI Researcher & Software Developer Engineer: experienced in reliable systems, scalable infra, and applied ML research (CUDA, optimization, inference).',
  avatar: avatarImg, // bundled asset path
  socials: {
    linkedin: 'https://linkedin.com/in/theswarnim',
    github: 'https://github.com/theswarnim',
    ml: ['Deep Learning', 'PyTorch', 'NLP', 'Model Optimization', 'CUDA/C++'],
    email: 'swarnim9901@gmail.com',
  },
  // Experiences extracted & condensed from the resume + linkedin. Edit details if needed.
  experiences: [
    {
  projects: [
    { title: 'Prometheus Alert Generator', desc: 'Quickly craft PromQL alerts with an assisted UI (Backstage plugin).', stack: ['TypeScript', 'PromQL', 'Backstage'], link: '#' },
    { title: 'EKS IaC Framework', desc: 'Reusable IaC blueprints to provision and manage EKS clusters.', stack: ['Pulumi', 'AWS', 'Kubernetes'], link: '#' },
    { title: 'Metrics Platform Migration', desc: 'Cost-optimized metrics stack with VictoriaMetrics and better SLOs.', stack: ['Observability', 'K8s', 'VM'], link: '#' },
  ],
      company: 'CoinDCX',
      role: 'Senior Software Developer (SDE 2)',
      period: 'Mar 2025 – Present',
      location: 'Bengaluru, India',
      bullets: [
        'Leading secure & scalable onboarding modules (KYC, auth, customer support integrations).',
        'Designed microservices & APIs using TypeScript, Ruby on Rails, Golang; improved modularity and reliability.',
        'Kubernetes + AWS infrastructure for high availability; mentoring & code reviews.',
      ],
    },
    {
      company: 'CRED',
      role: 'SRE',
      period: 'Feb 2023 – Mar 2025',
      location: 'Bengaluru, India',
      bullets: [
        'Built Prometheus Alert Generator (AI-assisted query interface) as a Backstage plugin.',
        'Created IaC EKS framework with Pulumi; automated cluster provisioning & diagnostics.',
        'Migrated high-scale metrics platform & reduced cost via VictoriaMetrics; saved $50K+.',
      ],
    },
    {
      company: 'Groww',
      role: 'Software Developer Intern',
      period: 'Jun 2022 – Dec 2022',
      location: 'Remote',
      bullets: [
        'Designed batch processing service for mutual fund transaction processing using Kafka.',
        'Automated report downloads and processing; implemented bank doc collection flow.',
      ],
    },
  ],
  skills: {
    languages: ['Golang', 'Python', 'Java', 'Ruby', 'TypeScript', 'C/C++'],
    infra: ['Kubernetes', 'AWS', 'Docker', 'Pulumi', 'Helm', 'ArgoCD'],
    ml: ['CUDA', 'Deep Learning', 'PyTorch', 'NLP', 'Model Optimization'],
  },
  certifications: [
    'Neural Networks and Deep Learning',
    'Improving Deep Neural Networks (Hyperparam tuning, Regularization & Optimization)'
  ],
  projects: [
    {
      title: 'Prometheus Alert Generator (Backstage plugin)',
      desc: 'Natural-language to PromQL assistant, enabling SREs to generate alerts quickly.',
      stack: ['TypeScript', 'Backstage', 'Prometheus'],
      link: 'https://github.com/'
    },
    {
      title: 'EKS IaC framework',
      desc: 'Pulumi-driven EKS provisioning with diagnostics and blueprints.',
      stack: ['Pulumi', 'AWS', 'Kubernetes'],
      link: 'https://github.com/'
    },
    // {
    //   title: 'Inference optimization experiments',
    //   desc: 'CUDA kernels, quantization & distillation trials for faster inference.',
    //   stack: ['PyTorch', 'CUDA', 'Quantization'],
    // },
  ],
};

export const knowledgeBase = [
  { q: ['coin', 'onboard', 'kyc', 'auth'], a: data.experiences[0] },
  { q: ['cred', 'alert', 'prometheus', 'monitoring', 'promtool'], a: data.experiences[1] },
  { q: ['groww', 'mutual', 'kafka', 'batch'], a: data.experiences[2] },
  { q: ['ai', 'research', 'cuda', 'deep', 'neural'], a: {
    company: 'AI Research (Aspiring) & Side Projects', role: 'Research Exploration', period: 'Ongoing', location: 'Personal', bullets: [
      'Actively exploring deep learning fundamentals and practical workflows.',
      // 'Focus: model optimization for inference; learning CUDA/C++ for performance when relevant.',
      // 'Goal: apply AI research rigor on top of strong software engineering background.',
    ]
  }},
];

export default data;
