/**
 * OpenClaw Medical Skills Registry
 *
 * Integrates skills from the OpenClaw-Medical-Skills library:
 * https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills
 */

export interface SkillDefinition {
  name: string;
  description: string;
  category: SkillCategory;
  source: string;
  version: string;
  tags: string[];
}

export type SkillCategory =
  | 'clinical'
  | 'research'
  | 'patient-facing'
  | 'administrative'
  | 'developer';

const SKILLS_BASE_URL =
  'https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills/tree/main/skills';

const skillRegistry: SkillDefinition[] = [
  {
    name: 'medical-entity-extractor',
    description:
      'Extracts symptoms, medications, diagnoses, and procedures from patient messages using NLP',
    category: 'clinical',
    source: `${SKILLS_BASE_URL}/medical-entity-extractor`,
    version: '1.0.0',
    tags: ['nlp', 'extraction', 'symptoms', 'medications', 'diagnoses'],
  },
  {
    name: 'clinical-decision-support',
    description:
      'Generates evidence-based clinical decision documents from patient data and guidelines',
    category: 'clinical',
    source: `${SKILLS_BASE_URL}/clinical-decision-support`,
    version: '1.0.0',
    tags: ['decision-support', 'evidence-based', 'guidelines'],
  },
  {
    name: 'drug-drug-interaction',
    description:
      'Predicts and warns about potential drug-drug interactions from medication lists',
    category: 'clinical',
    source: `${SKILLS_BASE_URL}/drug-drug-interaction`,
    version: '1.0.0',
    tags: ['pharmacology', 'drug-safety', 'interactions'],
  },
  {
    name: 'clinical-reports',
    description:
      'Generates structured clinical reports including SOAP notes and discharge summaries',
    category: 'clinical',
    source: `${SKILLS_BASE_URL}/clinical-reports`,
    version: '1.0.0',
    tags: ['documentation', 'soap-notes', 'reports'],
  },
  {
    name: 'pubmed-search',
    description:
      'Searches PubMed for peer-reviewed scientific literature and returns structured results',
    category: 'research',
    source: `${SKILLS_BASE_URL}/pubmed-search`,
    version: '1.0.0',
    tags: ['literature', 'pubmed', 'evidence'],
  },
  {
    name: 'biomedical-search',
    description:
      'Searches biomedical databases including MEDLINE, ClinVar, and OMIM for clinical data',
    category: 'research',
    source: `${SKILLS_BASE_URL}/biomedical-search`,
    version: '1.0.0',
    tags: ['databases', 'medline', 'genomics'],
  },
  {
    name: 'clinicaltrials-database',
    description:
      'Queries ClinicalTrials.gov for active and recruiting trials matching patient criteria',
    category: 'research',
    source: `${SKILLS_BASE_URL}/clinicaltrials-database`,
    version: '1.0.0',
    tags: ['clinical-trials', 'recruitment', 'research'],
  },
  {
    name: 'patiently-ai',
    description:
      'Simplifies complex medical documents and results into patient-friendly language',
    category: 'patient-facing',
    source: `${SKILLS_BASE_URL}/patiently-ai`,
    version: '1.0.0',
    tags: ['patient-education', 'health-literacy', 'simplification'],
  },
  {
    name: 'prior-auth-review-skill',
    description:
      'Automates insurance prior authorization review by matching clinical data to payer criteria',
    category: 'administrative',
    source: `${SKILLS_BASE_URL}/prior-auth-review-skill`,
    version: '1.0.0',
    tags: ['insurance', 'prior-auth', 'billing'],
  },
  {
    name: 'fhir-developer-skill',
    description:
      'Assists with FHIR R4 API development including resource mapping and bundle generation',
    category: 'developer',
    source: `${SKILLS_BASE_URL}/fhir-developer-skill`,
    version: '1.0.0',
    tags: ['fhir', 'interoperability', 'api', 'hl7'],
  },
];

export function getAllSkills(): SkillDefinition[] {
  return [...skillRegistry];
}

export function getSkill(name: string): SkillDefinition | undefined {
  return skillRegistry.find((s) => s.name === name);
}

export function getSkillsByCategory(
  category: SkillCategory,
): SkillDefinition[] {
  return skillRegistry.filter((s) => s.category === category);
}
