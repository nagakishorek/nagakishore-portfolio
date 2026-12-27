export type Project = {
  title: string;
  description: string;
  github: string;
  technologies: string[];
};

const projects: Project[] = [
  {
    title: "Terraform-Based AWS EKS Infrastructure",
    description:
      "Modular Infrastructure as Code project provisioning a multi-AZ VPC, public and private subnets, private EKS worker nodes, IAM, and ECR. Includes encrypted, versioned S3 remote state with native S3 lock files and GitHub Actions OIDC for AWS access.",
    github: "https://github.com/nagakishorek/devsecops-eks-project",
    technologies: [
      "Terraform",
      "AWS VPC",
      "Amazon EKS",
      "IAM & OIDC",
      "Amazon ECR",
      "S3 Remote State",
    ],
  },
  {
    title: "DevSecOps CI/CD Pipeline for AWS EKS",
    description:
      "GitHub Actions pipeline integrating application tests and security checks including Gitleaks, CodeQL, SonarQube, Trivy, Checkov and SBOM generation before container publishing to Amazon ECR.",
    github: "https://github.com/nagakishorek/devsecops-eks-project",
    technologies: [
      "GitHub Actions",
      "Gitleaks",
      "CodeQL",
      "SonarQube",
      "Trivy",
      "Checkov",
      "Amazon ECR",
    ],
  },
  {
    title: "Cloud-Native 3-Tier Application on Kubernetes",
    description:
      "A three-tier application project focused on deploying a containerized application to Kubernetes on AWS, with infrastructure and delivery automation.",
    github: "https://github.com/jaiswaladi246/3-Tier-User-Platform-Project",
    technologies: [
      "AWS EKS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Amazon ECR",
    ],
  },
];

export default projects;