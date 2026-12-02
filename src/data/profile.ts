// All homepage content lives here (replaces the old data/homepage.yml).
// Logos are served from /public/logos/.

export interface Skill {
  title: string;
  logo: string;
  description: string;
}

export interface Role {
  title: string;
  duration: string;
}

/** One company with its roles there, newest first. */
export interface Employer {
  company: string;
  /** Extra line under the company name, e.g. a former name. */
  note?: string;
  logo: string;
  roles: Role[];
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
  role: 'Senior DevOps Engineer',
  location: 'Portugal',
  social: {
    linkedin: 'https://www.linkedin.com/in/pjbento',
    github: 'https://github.com/Paulo-B',
  },
  bio: 'Senior DevOps Engineer focused on cloud infrastructure, Kubernetes, and open-source. Currently at Synvert Xgeeks.',
};

export const skills: Skill[] = [
  {
    title: 'Azure',
    logo: '/logos/azure.png',
    description: 'VMs, VNets, DNS zones, Private Link and endpoints, AKS, Container Apps and Function Apps.',
  },
  {
    title: 'AWS',
    logo: '/logos/aws.svg',
    description: 'EC2, ECS, EKS, VPC, ALB/NLB, Transit Gateway, Route 53 and more.',
  },
  {
    title: 'K8S',
    logo: '/logos/kubernetes.png',
    description: 'Building and running clusters across Rancher on-prem, EKS and AKS.',
  },
  {
    title: 'GitOps',
    logo: '/logos/argo.svg',
    description: 'Continuous delivery to Kubernetes with Argo CD and Flux CD.',
  },
  {
    title: 'CI/CD',
    logo: '/logos/git.svg',
    description: 'Reusable pipelines in GitLab CI, Azure DevOps and GitHub, plus Azure DevOps administration.',
  },
  {
    title: 'OpenTofu (Terraform)',
    logo: '/logos/terraform.svg',
    description: 'Infrastructure as code with OpenTofu and Terraform.',
  },
  {
    title: 'Ansible',
    logo: '/logos/ansible.svg',
    description: 'Automating server configuration and deployments with reusable playbooks.',
  },
  {
    title: 'Observability',
    logo: '/logos/prometheus.svg',
    description: 'Metrics, dashboards and alerting with Prometheus, Grafana and Datadog.',
  },
  {
    title: 'Linux & Windows Server',
    logo: '/logos/linux.svg',
    description: 'Administering and troubleshooting RHEL, Gentoo and Windows Server.',
  },
  {
    title: 'Python',
    logo: '/logos/python.svg',
    description: 'Automation and tooling scripts.',
  },
  {
    title: 'Go',
    logo: '/logos/go.png',
    description: 'Smaller tools and personal projects.',
  },
  {
    title: 'Bash',
    logo: '/logos/bash.svg',
    description: 'Everyday scripting — until it gets complicated, then Python.',
  },
];

// Newest first (companies and the roles within each).
export const experience: Employer[] = [
  {
    company: 'Synvert Xgeeks',
    note: 'formerly xGeeks',
    logo: '/logos/xgeeks.svg',
    roles: [
      { title: 'Senior DevOps Engineer', duration: 'January 2025 - Present' },
      { title: 'DevOps Engineer', duration: 'January 2024 - January 2025' },
    ],
  },
  {
    company: 'Eurotux',
    logo: '/logos/eurotux.png',
    roles: [
      { title: 'System Administrator / DevOps Engineer', duration: 'March 2022 - January 2024' },
      { title: 'Junior System Administrator / Junior DevOps Engineer', duration: 'July 2021 - March 2022' },
      { title: 'Intern', duration: 'October 2020 - July 2021' },
    ],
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
// Languages (from the October 2026 CV). Personal/contact details are intentionally left out.
// ---------------------------------------------------------------------------

export interface SpokenLanguage {
  name: string;
  level: string;
}

export const languages: SpokenLanguage[] = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'C1 / C1 (reading / speaking)' },
  { name: 'English', level: 'C1 / B2 (reading / speaking)' },
];
