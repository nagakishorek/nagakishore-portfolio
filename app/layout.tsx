import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nagakishore.com"),
  title: {
    default: "Naga Kishore K | Cloud & DevOps Engineer",
    template: "%s | Naga Kishore K",
  },
  description:
    "Naga Kishore K is a Cloud & DevOps Engineer with 6 years of experience in AWS, Kubernetes, Terraform, Docker and CI/CD automation.",
  keywords: [
    "Naga Kishore",
    "Cloud DevOps Engineer",
    "AWS",
    "Amazon EKS",
    "Kubernetes",
    "Terraform",
    "Docker",
    "GitHub Actions",
    "DevSecOps",
    "CI/CD",
  ],
  openGraph: {
    type: "website",
    url: "https://nagakishore.com",
    siteName: "Naga Kishore K | Cloud & DevOps Engineer",
    title: "Naga Kishore K | Cloud & DevOps Engineer",
    description:
      "Cloud infrastructure, Kubernetes, Terraform and secure CI/CD automation.",
  },
  twitter: {
    card: "summary",
    title: "Naga Kishore K | Cloud & DevOps Engineer",
    description:
      "Cloud infrastructure, Kubernetes, Terraform and secure CI/CD automation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}