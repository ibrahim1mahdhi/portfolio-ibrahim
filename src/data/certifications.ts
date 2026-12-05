import type { Certification } from "@/types";

// verificationUrl stays empty until a real credential link is available.
export const certifications: Certification[] = [
  { id: "oci-ai", name: "OCI AI Foundations Associate", issuer: "Oracle", verificationUrl: "" },
  { id: "oci-data", name: "OCI Data Certified Foundations Associate", issuer: "Oracle", verificationUrl: "" },
  { id: "oci", name: "Oracle Cloud Infrastructure", issuer: "Oracle", verificationUrl: "" },
  { id: "cyber-intro", name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", verificationUrl: "" },
  { id: "ccna-1", name: "CCNA I", issuer: "Cisco", verificationUrl: "" },
  { id: "ccna-2", name: "CCNA II", issuer: "Cisco", verificationUrl: "" },
];
