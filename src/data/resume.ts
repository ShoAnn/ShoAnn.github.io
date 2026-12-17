export interface ProjectLink {
  label: string
  url: string
}

export interface TechGroup {
  category: string
  items: string[]
}

export interface Project {
  slug: string
  title: string
  tagline: string
  overview: string
  goals?: string[]
  howItWorks?: string
  howItWorksImage?: string
  timeline?: string[]
  links: ProjectLink[]
  featuresTitle?: string
  features?: string[]
  upcoming?: string[]
  techStack?: TechGroup[]
  challenges?: string[]
  lessons?: string[]
  takeaways?: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Experience {
  role: string
  company: string
  points: string[]
}

export interface EducationItem {
  institution: string
  detail: string
}

export interface OrganizationItem {
  organization: string
  role: string
  duration: string
}

export interface Contact {
  label: string
  value: string
  href?: string
}

export const profile = {
  name: 'M. Shokhibul Anwar',
  shortName: 'Anwar',
  title: 'Software Engineer',
  tagline:
    "Welcome to my site, I'm a software engineer from Ponorogo, Indonesia. I can build many types of websites, mobile appa, I know basic data engineering and machine learning, and I am very eager to learn new tech.",
  birthDate: '2002-06-06',
  graduatedDate: '2026-01-15',
}

export function getYearsSince(dateString: string): number {
  const past = new Date(dateString)
  const today = new Date()
  let years = today.getFullYear() - past.getFullYear()
  const monthDiff = today.getMonth() - past.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < past.getDate())) {
    years--
  }
  return years
}

export const skills: SkillGroup[] = [
  {
    category: 'Front-end',
    items: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Astro', 'ShadCN'],
  },
  {
    category: 'Back-end',
    items: ['Node.js', 'Next.js', 'PHP', 'Laravel', 'Go', 'Gin', 'Python', 'REST', 'JWT', 'QA'],
  },
  {
    category: 'Database',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'DynamoDB', 'Prisma', 'Drizzle', 'sqlc'],
  },
  {
    category: 'DevOps',
    items: ['Git', 'GitHub Actions CI/CD', 'GitLab', 'Linux Sysadmin', 'Microsoft Azure', 'AWS'],
  },
  {
    category: 'Data Science',
    items: ['Python', 'SQL', 'Pandas', 'NumPy'],
  },
  {
    category: 'Machine Learning',
    items: ['PyTorch', 'RAG', 'LangChain', 'HuggingFace'],
  },
]

export const experience: Experience[] = [
  {
    role: 'Freelance Software Developer',
    company: 'Self-employed',
    points: [
      'Contributed to the development of 3 software products: an inventory management web app, a web-based IoT dashboard, and a WhatsApp bot for customer service and sales automation',
      'Improved business processes in bookkeeping, reports, and labor efficiency by 20-60%',
      'Managed to complete the development within the timeline',
      'Maintained good teamwork with other members of the team',
      'Successfully performed integration with third-party APIs (Firebase, WhatsApp)',
    ],
  },
]

export const universityEducation: EducationItem[] = [
  {
    institution: 'Universitas Trunojoyo Madura',
    detail: 'Teknik Informatika · IPK 3.45',
  },
]

export const schoolEducation: EducationItem[] = [
  {
    institution: 'SMAN 1 Kauman, Ponorogo',
    detail: 'Matematika dan Ilmu Pengetahuan Alam',
  },
]

export const organizations: OrganizationItem[] = [
  { organization: 'Organisasi Mahasiswa Daerah', role: 'Public Relation Officer', duration: '1 year' },
  { organization: 'Unit Kegiatan Mahasiswa - EECOM', role: 'General Administration Officer', duration: '6 months' },
  { organization: 'Kepramukaan', role: 'Honorary member', duration: '2 years' },
  { organization: 'Student Council SMA', role: 'Member', duration: '1 year' },
]

export const contacts: Contact[] = [
  {
    label: 'Email',
    value: 'amshokhibul@gmail.com',
    href: 'mailto:amshokhibul@gmail.com',
  },
  {
    label: 'Phone',
    value: '(+62) 895182 74971',
    href: 'tel:+6289518274971',
  },
  {
    label: 'LinkedIn',
    value: 'm-shokhibul-anwar',
    href: 'https://linkedin.com/in/m-shokhibul-anwar',
  },
]

export const projects: Project[] = [
  {
    slug: 'rag-chatbot',
    title: 'RAG Legal Chatbot',
    tagline:
      "Scientific and schematic implementation and testing of a RAG framework for a Legal Chatbot using Indonesia's Criminal Law data.",
    overview:
      'A Retrieval-Augmented Generation (RAG) chatbot that answers Indonesian criminal law questions by retrieving relevant statutes from a corpus of 5,474 legal documents and generating answers grounded exclusively in those retrieved texts.',
    goals: [
      'Creating an accurate model for a legal chatbot',
      'Creating a chatbot with a source of truth that is flexible, up-to-date, and comprehensive based on real statutory regulation',
    ],
    howItWorks:
      'This project follows the basic RAG schema first introduced in 2023. The main focus of this project is to test the effectiveness of the method itself to process legal text, so not many pre- or post-processing steps were added to process the data.',
    howItWorksImage: '/how-rag-works.webp',
    timeline: ['Started: January 2025 - December 2025', 'Status: Completed'],
    links: [
      { label: 'GitHub', url: 'https://github.com/ShoAnn/indo-legal' },
      { label: 'HuggingFace', url: 'https://huggingface.co/ShoAnn/datasets' },
    ],
    featuresTitle: 'Planned features for a complete chatbot',
    features: [
      'Hybrid Search (Vector + Keyword): combines semantic vector search with BM25 keyword matching to capture specific legal terminology, citation formats, or party names.',
      'OCR & Multimodal Document Processing: extracts text from scanned PDFs, court filings, deeds, contracts, and embedded tables or charts.',
      'Semantic & Legal Structure Chunking: breaks documents down along structural legal lines (sections, articles, clauses, schedules) instead of arbitrary sentence splits.',
      'Metadata Filtering: narrows searches by jurisdiction, governing law, matter ID, document type, effective date, or party.',
      'Cross-Encoder Re-Ranking: re-ranks retrieved chunks based on exact legal relevance before passing them to the LLM.',
      'Pinpoint Source Citations: every answer includes hyperlinked, clickable inline citations that jump directly to the specific page, section, or paragraph used as context.',
      'Side-by-Side Document Viewer: displays the retrieved original text (PDF viewer, contract clause preview) adjacent to the generated answer for rapid human verification.',
      'Confidence Scoring & Refusal Handling: assigns a confidence score to answers based on retrieved context, triggering a strict "no source, no answer" refusal or warning when retrieval is insufficient.',
      'Contract Clause & Deviation Extraction: compares contract terms against approved playbook standards, highlighting missing, non-standard, or high-risk clauses.',
      'Matter & Case File QA: searches across massive case files, transcripts, discovery documents, and internal emails to summarize matter histories.',
      'Precedent & Memo Synthesis: synthesizes past advice, firm memos, and legal opinions to maintain consistent positions across client matters.',
      'Regulatory & Policy Tracking: searches across updated statutes, regulations, or compliance guidelines with date-filtered retrieval to ensure current rules are applied.',
      'Role-Based Access Control (RBAC): integrates with enterprise permissions (e.g., Active Directory, SharePoint) to ensure users only retrieve documents they are authorized to view.',
      'PII Redaction & Data Masking: automatically redacts Personally Identifiable Information (PII) or sensitive terms prior to query execution or model context window insertion.',
      'Privilege & Confidentiality Guardrails: identifies potential attorney-client privileged materials and restricts output generation based on ethical walls.',
      'Audit Trail & Query Logging: logs all queries, retrieved passages, model parameters, and outputs with timestamps for legal compliance reviews.',
      'Exportable Case Files: exports conversation histories along with source context, footnotes, and full text extracts into PDF, Word, or case management platforms.',
      'Legal Disclaimer Insertion: automatically appends customizable non-legal-advice or firm usage disclaimers to responses.',
    ],
    techStack: [
      {
        category: 'Language',
        items: ['Python — everything in this project is written in Python'],
      },
      {
        category: 'Platform',
        items: ['Google Colab: scraping, parsing, cleaning, preprocessing, training, testing', 'Kaggle Kernel: fallback when Colab is down or hits limits'],
      },
      {
        category: 'Python Libraries',
        items: [
          'Data processing: pandas, numpy, matplotlib, datasets (HuggingFace)',
          'RAG pipeline: LangChain, transformers, unsloth, datasets (HuggingFace)',
          'Scraping: beautifulsoup, selenium, puppeteer',
        ],
      },
      {
        category: 'Pre-trained LLMs',
        items: ['SeaLLMs-v3-7B', 'Llama-SEA-LION-v3.5-8B', 'Gemma-3-4B', 'Qwen3-8B'],
      },
      {
        category: 'Evaluation & Demo',
        items: ['RAGAS, Python standard library', 'Gradio'],
      },
    ],
    challenges: [
      'Tedious data acquisition process. Old statutory documents often have irregular formatting, damaged or missing text, and image-based documents, requiring more manual processing steps to obtain consistent and clean data.',
      'Hardware constraints. LLMs require heavy compute during training and inference, so frequent checkpoint dumps were necessary to save training progress.',
    ],
    lessons: [
      'There were many personal deductions and opinions from experts at hukumonline.com that often come from their experience, which LLMs do not have and therefore cannot imitate.',
      'Training data quality significantly affects model response.',
      'LLMs require very heavy compute to run.',
      'Larger parameter LLMs do not guarantee better responses.',
    ],
    takeaways: [
      'Retrieval steps should involve more query and data processing.',
      'Data should be cleaner and more consistently formatted across all types of legal basis.',
      'Generator prompting needs to be further studied.',
    ],
  },
  {
    slug: 'get-a-job',
    title: 'Get a Job',
    tagline: 'A job tracking web app with a resume builder and (soon to be) AI resume builder.',
    overview:
      'Get a Job is a job application tracking app that streamlines the job search by centralizing every stage of the hiring process into an organized structure. Designed to replace the current widely used methods of spreadsheets and note apps, the platform allows candidates to log applications, track status updates from initial submission to final offer, and store tailored resumes and cover letters for every role. Additional integration features such as deadline reminders, interview scheduling, and automated metrics further optimize the user\'s time and effort.',
    links: [{ label: 'GitHub', url: 'https://github.com/ShoAnn/get-a-j-b' }],
    featuresTitle: 'Features',
    features: [
      'Job application and resume/CV tracking',
      'Add, view, edit, and archive job applications with role title, company, status, application date, and portal link',
      '9 application statuses: draft, sent, under_review, interview_scheduled, offer_extended, accepted, rejected, withdrawn, archived',
      'List view with search, status filter, and sorting by application date, company, or status',
      'Detail page with two-column layout — job information on the left, note editor on the right',
      'Kanban board: drag and drop columns grouped by status; releasing a card instantly updates the job status',
      'Dashboard: statistics for total saved and total applied, chart status details (Recharts), and days since first application',
      'Authentication & accounts: sign up/sign in with email, username, and password; JWT access token in an httpOnly cookie with refresh token rotation',
    ],
    upcoming: [
      'Dark mode toggle',
      'Upload and manage resumes',
      'Empty pages, error pages, and loading skeletons',
      'Email + calendar notifications for upcoming interviews and expiring applications',
      'Resume parser that auto-fills application forms from uploaded files',
      'Company/role salary ranges, expected compensation, and follow-up reminders',
      'Interview scheduling with built-in prep notes and question tracker',
      'Pagination for long lists',
      'Export of application history for personal reporting',
      'Publicly shareable "my job search stats" page capture or image generation',
    ],
    techStack: [
      { category: 'Front-end', items: ['TypeScript', 'Next.js 16', 'React 19', 'Recharts', '@dnd-kit/core (drag-and-drop)'] },
      { category: 'Styling', items: ['Tailwind CSS 4'] },
      { category: 'Back-end', items: ['Go 1.25, net/http router (standard library)'] },
      { category: 'Data access', items: ['sqlc (sql to Go generator)', 'pgx (DB driver)', 'golang-migrate (migration tool)'] },
      { category: 'Database', items: ['PostgreSQL 18'] },
      { category: 'Authentication', items: ['JWT (HttpOnly cookie)', 'bcrypt', 'Refresh token rotation'] },
      { category: 'Validation', items: ['go-playground/validator (backend)', 'Zod (frontend)'] },
      { category: 'Testing', items: ['Vitest + Testing Library (frontend)', 'Testify (backend)'] },
      { category: 'Infrastructure', items: ['Docker Compose', 'Air (Go live reload)', 'Adminer (DB UI client)'] },
    ],
    challenges: [
      'Outdated tutorials',
      'Too many different patterns across tutorials',
      'Unclear direction because goals were unspecified',
      'Having to remember so many design patterns',
    ],
    lessons: [
      'Set MVP features at the beginning',
      'Have a strong foundation first before learning new tools',
      'Learn more about system design',
      'Learn more about UI/UX',
      'Learn more about testing (QA)',
      'No need to follow best practices at first',
      'Better not to follow complicated design patterns at first while still learning',
    ],
  },
]
