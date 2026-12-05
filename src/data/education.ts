import type { EducationSource } from "@/types";

export const education: EducationSource[] = [
  {
    id: "enig",
    degree: {
      en: "Engineering Degree in Communications and Networks",
      fr: "Diplôme d'ingénieur en Communications et Réseaux",
    },
    institution: { en: "National Engineering School of Gabès", fr: "École Nationale d'Ingénieurs de Gabès" },
    shortName: "ENIG",
    period: "2023 — 2026",
  },
  {
    id: "ipeig",
    degree: { en: "Preparatory Studies in Technology", fr: "Cycle préparatoire technologique" },
    institution: {
      en: "Preparatory Institute for Engineering Studies of Gabès",
      fr: "Institut Préparatoire aux Études d'Ingénieurs de Gabès",
    },
    shortName: "IPEIG",
    period: "2021 — 2023",
  },
  {
    id: "bac",
    degree: { en: "Technical Baccalaureate", fr: "Baccalauréat technique" },
    institution: { en: "Secondary education", fr: "Enseignement secondaire" },
    shortName: "BAC",
    period: "2021",
  },
];
