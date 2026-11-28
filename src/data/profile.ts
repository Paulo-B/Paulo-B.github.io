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
    title: 'AWS',
    logo: '/logos/aws.svg',
    description:
      'Experience with most of the fundamental services like EC2, ECS, EKS, VPC, ALB, NLB, TGW, Route53, etc.',
  },
  {
    title: 'K8S',
    logo: '/logos/kubernetes.png',
    description:
      'Experience with various flavours of K8s, including Rancher on-prem, EKS and AKS. Managing, creating, administrating clusters.',
  },
  {
    title: 'GitOps',
    logo: '/logos/argo.svg',
    description: 'Continuous delivery to Kubernetes with Argo CD and Flux CD.',
  },
  {
    title: 'CI/CD',
    logo: '/logos/git.svg',
    description:
      'Developing complex and re-usable pipelines in GitLab CI, Azure DevOps and GitHub. Some experience with classic pipelines and Azure DevOps administration.',
  },
  {
    title: 'OpenTofu (Terraform)',
    logo: '/logos/terraform.svg',
    description: 'Manage infrastructure as Code with Terraform/OpenTofu',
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
    description:
      'Administering and troubleshooting Linux (RHEL, Gentoo) and Windows Server, including networking and performance issues.',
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
