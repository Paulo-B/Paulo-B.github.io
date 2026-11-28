// All homepage content lives here (replaces the old data/homepage.yml).
// Logos are served from /public/logos/.

export interface Skill {
  title: string;
  logo: string;
  description: string;
}

export interface Job {
  title: string;
  company: string;
  logo: string;
  duration: string;
}

export interface Certification {
  title: string;
  image: string;
  url: string;
}

export interface Education {
  title: string;
  academy: string;
  year: string;
  image: string;
}

export const profile = {
  name: 'Paulo Bento',
  role: 'DevOps Engineer',
  location: 'Portugal',
  social: {
    linkedin: 'https://www.linkedin.com/in/pjbento',
    github: 'https://github.com/Paulo-B',
  },
  bio: 'DevOps Engineer focused on cloud infrastructure, Kubernetes, and open-source. Currently at xGeeks.',
};

export const skills: Skill[] = [
  {
    title: 'Azure',
    logo: '/logos/azure.png',
    description:
      'Experience with most of the fundamental services like VMs, Vnets, Dns Zones, Private Links, Endpoints, AKS, Container Apps, Functions Apps, etc.',
  },
  {
    title: 'K8S',
    logo: '/logos/kubernetes.png',
    description:
      'Experience with various flavours of K8s, including Rancher on-prem, EKS and AKS. Managing, creating, administrating clusters.',
  },
  {
    title: 'AWS',
    logo: '/logos/aws.svg',
    description:
      'Experience with most of the fundamental services like EC2, ECS, EKS, VPC, ALB, NLB, TGW, Route53, etc.',
  },
  {
    title: 'Gitlab CI',
    logo: '/logos/gitlab.png',
    description: 'Experience with developing complex pipelines and re-usable pipelines',
  },
  {
    title: 'Azure Devops',
    logo: '/logos/azure-devops.png',
    description:
      'Experience with developing complex pipeline and re-usable pipelines. Some experience with classic pipelines and Azure Devops Administration',
  },
  {
    title: 'Python',
    logo: '/logos/python.svg',
    description: 'Experience with creating automation and scripts with Python.',
  },
  {
    title: 'Go',
    logo: '/logos/go.png',
    description: 'Experience with some smaller projects and personal projects',
  },
  {
    title: 'Bash',
    logo: '/logos/bash.svg',
    description:
      'Experience doing mid complexity scripts. Sincerily, if it gets too complicated I would prefer to use Python for scripting',
  },
  {
    title: 'OpenTofu (Terraform)',
    logo: '/logos/terraform.svg',
    description: 'Manage infrastructure as Code with Terraform/OpenTofu',
  },
];

// Newest first.
export const experience: Job[] = [
  {
    title: 'Devops Engineer',
    company: 'Synvert Xgeeks',
    logo: '/logos/xgeeks.svg',
    duration: 'January 2024 - Present',
  },
  {
    title: 'System Administrator/Devops Engineer',
    company: 'Eurotux',
    logo: '/logos/eurotux.jpg',
    duration: 'October 2020 - January 2024',
  },
];

export const certifications: Certification[] = [
  {
    title: 'CKA - Expires 25/03/2027',
    image: '/logos/cka.png',
    url: 'https://www.credly.com/badges/caee4814-213f-4363-9192-b9388770a51f',
  },
];

export const education: Education[] = [
  {
    title: 'BSc Informatics Engineering',
    academy: 'Universidade do Minho',
    year: '2016 - 2019',
    image: '/logos/uminho.png',
  },
];

// ---------------------------------------------------------------------------
// About page (from the October 2026 CV). Personal/contact details are intentionally left out.
// ---------------------------------------------------------------------------

export interface Role {
  title: string;
  company: string;
  logo: string;
  location: string;
  period: string;
  highlights: string[];
}

// Full career path, newest first.
export const journey: Role[] = [
  {
    title: 'Senior DevOps Engineer',
    company: 'Synvert Xgeeks',
    logo: '/logos/xgeeks.svg',
    location: 'Viseu, Portugal',
    period: 'Jan 2025 – Present',
    highlights: [
      'Co-designing and planning the Azure infrastructure for a product that handles confidential information',
      'Designing and implementing CI/CD for applications in a monorepo',
      'Planning a migration from Azure to on-prem Kubernetes',
      'Designing a DevOps framework for a company that had none',
      'Migrating servers from on-prem to Azure',
      'Architecting cloud solutions and improving existing ones',
    ],
  },
  {
    title: 'DevOps Engineer',
    company: 'xGeeks',
    logo: '/logos/xgeeks.svg',
    location: 'Viseu, Portugal',
    period: 'Jan 2024 – Jan 2025',
    highlights: [
      'Planning, providing and maintaining infrastructure in Azure',
      'Creating metrics and alerts for the product',
      'Leading a small DevOps team: distributing tasks and setting priorities with other leads and stakeholders',
      'Designing reusable, maintainable CI/CD',
      'Helping improve communication between teams',
    ],
  },
  {
    title: 'System Administrator / DevOps Engineer',
    company: 'Eurotux',
    logo: '/logos/eurotux.jpg',
    location: 'Braga, Portugal',
    period: 'Mar 2022 – Jan 2024',
    highlights: [
      'Providing infrastructure as code on AWS and Azure',
      'Administering Windows and Linux servers',
      'Maintaining Kubernetes clusters',
      'Writing and adjusting Ansible playbooks',
      'Designing Azure cloud solutions and architectures',
      'Planning Kubernetes cluster infrastructure on AWS, Azure and on-prem',
      'Troubleshooting network, performance and server problems',
    ],
  },
  {
    title: 'Junior System Administrator / Junior DevOps Engineer',
    company: 'Eurotux',
    logo: '/logos/eurotux.jpg',
    location: 'Braga, Portugal',
    period: 'Jul 2021 – Mar 2022',
    highlights: [
      'Providing infrastructure as code on AWS and Azure',
      'Administering Windows and Linux servers',
      'Maintaining Kubernetes clusters',
      'Automating configuration with Ansible playbooks',
      'Creating CI/CD for various projects',
    ],
  },
  {
    title: 'Intern',
    company: 'Eurotux',
    logo: '/logos/eurotux.jpg',
    location: 'Braga, Portugal',
    period: 'Oct 2020 – Jul 2021',
    highlights: [
      'Researched Kubernetes and its ecosystem: CNI (Calico, Cilium), CSI (Longhorn), admission control (OPA Gatekeeper, Kyverno), GitOps (Argo CD, Flux CD), ingress controllers and Rancher',
    ],
  },
];

export interface ToolGroup {
  name: string;
  tools: string[];
}

export const toolbox: ToolGroup[] = [
  {
    name: 'Azure',
    tools: ['AKS', 'Container Apps', 'Function Apps', 'Virtual Machines', 'Scale Sets', 'Virtual Networks', 'VWAN', 'Application Gateway', 'Load Balancers', 'Firewall', 'API Management', 'Key Vault', 'ACR', 'Azure AD', 'Azure Domain Services', 'Managed Identity', 'Roles', 'Azure Monitor', 'Azure Migrate'],
  },
  {
    name: 'AWS',
    tools: ['EKS', 'EC2', 'Lambda', 'VPC', 'Transit Gateway', 'ALB', 'ELB', 'Route 53', 'RDS', 'S3', 'ECR', 'SNS', 'IAM', 'CloudTrail', 'CloudWatch'],
  },
  {
    name: 'Kubernetes',
    tools: ['Docker', 'containerd', 'Rancher', 'Calico', 'MetalLB', 'Longhorn', 'KEDA', 'Capsule', 'OPA Gatekeeper', 'Sealed Secrets', 'SOPS'],
  },
  { name: 'CI/CD & GitOps', tools: ['GitLab CI', 'GitHub', 'Azure DevOps', 'Argo CD', 'Flux CD', 'Git'] },
  { name: 'IaC & Config', tools: ['Terraform / OpenTofu', 'Ansible'] },
  {
    name: 'Systems',
    tools: ['Linux', 'RHEL', 'Gentoo', 'Windows Server 2016–2022', 'Nginx', 'Apache', 'PostgreSQL', 'MongoDB'],
  },
  { name: 'Observability', tools: ['Prometheus', 'Grafana', 'Datadog', 'Nagios'] },
  { name: 'Languages & Scripting', tools: ['Bash', 'Python', 'Go', 'PowerShell'] },
];

export interface SpokenLanguage {
  name: string;
  level: string;
}

export const languages: SpokenLanguage[] = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'C1' },
  { name: 'English', level: 'C1 reading & listening · B2 writing & speaking' },
];
