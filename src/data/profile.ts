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
