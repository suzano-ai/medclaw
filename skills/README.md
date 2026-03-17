# MedClaw Skills Integration

MedClaw integrates with the [OpenClaw-Medical-Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills) library, providing access to 70+ ready-made medical AI skills.

## Included Skills (Top 10)

### Clinical
- **medical-entity-extractor** — Extract symptoms, medications, and diagnoses from patient messages
- **clinical-decision-support** — Evidence-based clinical decision documents
- **drug-drug-interaction** — Drug interaction prediction and warnings
- **clinical-reports** — Structured clinical reports (SOAP notes, discharge summaries)

### Research
- **pubmed-search** — Search PubMed for peer-reviewed literature
- **biomedical-search** — Search MEDLINE, ClinVar, OMIM databases
- **clinicaltrials-database** — Query ClinicalTrials.gov for matching trials

### Patient-Facing
- **patiently-ai** — Simplify medical documents for patients

### Administrative
- **prior-auth-review-skill** — Automate insurance prior authorization

### Developer
- **fhir-developer-skill** — FHIR R4 API development assistance

## Usage

### CLI

```bash
# List all available skills
medclaw skills list

# Get details about a specific skill
medclaw skills info medical-entity-extractor

# Install a skill (placeholder)
medclaw skills install pubmed-search
```

### Programmatic

```typescript
import { getAllSkills, getSkill, getSkillsByCategory } from '@medclaw/utils';

// Get all skills
const skills = getAllSkills();

// Get a specific skill
const extractor = getSkill('medical-entity-extractor');

// Get skills by category
const clinicalSkills = getSkillsByCategory('clinical');
```

## Adding More Skills

The full OpenClaw-Medical-Skills library contains 70+ skills. Browse the complete catalog at:
https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills
