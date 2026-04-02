import heroFrame from '../assets/Frame 2133921883.png';
import energyBadgeIcon from '../assets/energy.png';
import thumbsUpIcon from '../assets/thumbsUp.png';
import starsIcon from '../assets/stars.png';
import lockIcon from '../assets/lock.png';
import aiPoweredMatchingIcon from '../assets/Ai powered.png';
import automatedScreeningIcon from '../assets/automated screening.png';
import globeIcon from '../assets/Globe.png';
import usersIcon from '../assets/candidates.png';
import employerChallengesIcon from '../assets/employer challenges.png';
import professionalChallengesIcon from '../assets/professional challenge.png';
import errorIcon from '../assets/error.png';
import fileIcon from '../assets/file.png';
import globeVectorIcon from '../assets/globe vector.png';
import slowProcessesIcon from '../assets/slow processes.png';
import searchIcon from '../assets/search icon.png';
import unclearIcon from '../assets/unclear.png';
import resumeIcon from '../assets/resume.png';
import crossIcon from '../assets/cross.png';
import writingIcon from '../assets/writing.png';
import aiScreensIcon from '../assets/ai screens.png';
import paperIcon from '../assets/paper.png';
import buildingIcon from '../assets/building.png';
import suitcaseIcon from '../assets/Suitcase.png';
import arrowVectorIcon from '../assets/arrow vector.png';
import lowerRecruitmentVectorIcon from '../assets/lower recruitment vector.png';
import tickmarkVectorIcon from '../assets/tickmark vector.png';
import projectVectorIcon from '../assets/project vector.png';
import compilanceVectorIcon from '../assets/compilance vector.png';

const sharedImages = {
  heroFrame,
  energyBadgeIcon,
  thumbsUpIcon,
  starsIcon,
  lockIcon,
  aiPoweredMatchingIcon,
  automatedScreeningIcon,
  globeIcon,
  usersIcon,
  employerChallengesIcon,
  professionalChallengesIcon,
  errorIcon,
  fileIcon,
  globeVectorIcon,
  slowProcessesIcon,
  searchIcon,
  unclearIcon,
  resumeIcon,
  crossIcon,
  writingIcon,
  aiScreensIcon,
  paperIcon,
  buildingIcon,
  suitcaseIcon,
  arrowVectorIcon,
  lowerRecruitmentVectorIcon,
  tickmarkVectorIcon,
  projectVectorIcon,
  compilanceVectorIcon,
};

const createSectorData = (config) => ({
  ...config,
  images: sharedImages,
});

export const sectorData = {
  energy: createSectorData({
    id: 'energy',
    label: 'Energy',
    trustBar: [
      { icon: 'thumbsUpIcon', text: 'Trusted by 10,000+ job seekers' },
      { icon: 'starsIcon', text: '4.6 /5 stars', isRating: true },
      { icon: 'lockIcon', text: 'GDPR certified data protection' },
    ],
    hero: {
      badgeText: 'Energy Recruitment Reimagined',
      headingLine1: 'Power the Future.',
      headingLine2Prefix: 'Transform ',
      headingAccent: 'Energy',
      headingLine2Suffix: ' Hiring.',
      description:
        'From oil & gas to renewables, nuclear to hydrogen connect specialized energy talent with critical projects.',
      primaryCta: 'Hire Contractors',
      secondaryCta: 'Build Your Energy Resume',
    },
    whySection: {
      headingPrefix: 'Why the industry chooses ',
      headingAccent: 'avua',
      description:
        'We streamline the complex nature of construction hiring into a simple, efficient workflow.',
      cards: [
        {
          icon: 'aiPoweredMatchingIcon',
          title: 'AI-Powered Matching',
          description:
            'Intelligent algorithms match candidates to roles based on technical skills, certifications, and project experience',
        },
        {
          icon: 'automatedScreeningIcon',
          title: 'Automated Screening',
          description:
            'Conversational AI interviews assess technical competencies and safety compliance before human review',
        },
        {
          icon: 'globeIcon',
          title: 'Global Energy Access',
          description:
            'Connect with specialized energy professionals worldwide across all sectors and project types',
        },
        {
          icon: 'usersIcon',
          title: 'Streamlined Hiring',
          description:
            'Reduce time-to-hire with structured candidate profiles and end-to-end contractor management',
        },
      ],
    },
    challengesSection: {
      headingPrefix: 'Energy Talent is Complex. ',
      headingAccent: 'Hiring',
      headingSuffix: " Shouldn't Be.",
      description:
        "The global energy sector is transforming at unprecedented speed. Traditional recruitment methods can't keep pace with the specialized, project-based nature of modern energy work.",
      versusLabel: 'VS',
      employerTitle: 'Employer Challenges',
      employerTitleIcon: 'employerChallengesIcon',
      professionalTitle: 'Professional Challenges',
      professionalTitleIcon: 'professionalChallengesIcon',
      employerItems: [
        {
          icon: 'errorIcon',
          title: 'Talent Shortage',
          description: 'Critical shortage of experienced engineers and specialized professionals.',
        },
        {
          icon: 'fileIcon',
          title: 'Niche Requirements',
          description: 'Highly specific technical skills across multiple energy sub-sectors',
        },
        {
          icon: 'fileIcon',
          title: 'Contract Complexity',
          description: 'Project-based workforce with varying contract lengths and requirements',
        },
        {
          icon: 'globeVectorIcon',
          title: 'Global Competition',
          description: 'Competing worldwide for qualified, experienced energy professionals',
        },
        {
          icon: 'slowProcessesIcon',
          title: 'Slow Processes',
          description: 'Extended time-to-hire delays critical project timelines and delivery',
        },
      ],
      professionalItems: [
        {
          icon: 'searchIcon',
          title: 'Scattered Opportunities',
          description: 'Difficulty finding relevant energy roles consolidated in one platform',
        },
        {
          icon: 'unclearIcon',
          title: 'Unclear Expectations',
          description: 'Inconsistent requirements across different energy sub-sectors',
        },
        {
          icon: 'resumeIcon',
          title: 'Resume Complexity',
          description: 'Structuring technical, project-based resumes for energy sector',
        },
        {
          icon: 'crossIcon',
          title: 'Limited Visibility',
          description: 'Hard to connect with employers hiring for contract or project work',
        },
        {
          icon: 'errorIcon',
          title: 'Compliance Navigation',
          description: 'Managing complex certifications and regulatory requirements',
        },
      ],
    },
    processSection: {
      eyebrow: 'For Employers',
      headingPrefix: 'Hire Energy Talent, ',
      headingAccent: 'Powered',
      headingSuffix: ' by AI',
      description:
        'Connect with specialized energy professionals through intelligent matching, AI-driven screening, and streamlined contractor management.',
      steps: [
        {
          icon: 'writingIcon',
          title: '1. Post Your Energy Role',
          iconColor: '#7c3aed',
          description:
            'Create detailed job postings with technical requirements, certifications, and project specifics across all energy sectors. Your role goes live instantly to our network of qualified professionals.',
        },
        {
          icon: 'aiScreensIcon',
          title: '2. AI Screens Candidates',
          iconColor: '#7c3aed',
          description:
            'Our conversational AI conducts intelligent first-round interviews, assessing technical competencies, safety compliance, project experience, and availability eliminating unqualified applicants automatically.',
        },
        {
          icon: 'usersIcon',
          title: '3. Review & Select',
          iconColor: '#7c3aed',
          description:
            'Access standardized candidate profiles with structured data highlighting skills, certifications, project history, and references. Compare qualified candidates side-by-side and make informed decisions quickly.',
        },
        {
          icon: 'paperIcon',
          title: '4. Onboard & Manage',
          iconColor: '#7c3aed',
          description:
            'Complete the full contractor lifecycle: generate contracts, handle payroll, ensure compliance, manage documentation, and process secure payments all from one platform with audit-ready records.',
        },
      ],
    },
    futureSection: {
      eyebrow: 'Why avua?',
      headingLine1Prefix: 'The Future of ',
      headingLine1Accent: 'Energy',
      headingLine2: 'Recruitment',
      description:
        'avua transforms how energy companies hire and how energy professionals build careers. Our AI-powered platform addresses the unique challenges of the energy sector with specialized tools and industry expertise.',
      employerTitle: 'For Energy Employers',
      employerIcon: 'buildingIcon',
      employerDescription:
        "Whether you're managing upstream oil and gas operations, commissioning nuclear facilities, developing renewable energy projects, or maintaining power infrastructure, avua accelerates your talent acquisition. Our platform specializes in contract-based and project-specific hiring across all energy sub-sectors including petroleum engineering, nuclear safety, wind and solar energy, hydroelectric power, energy storage systems, and grid modernization.",
      employerBenefits: [
        { title: '85%', subtitle: 'Reduction in time-to-hire', icon: 'arrowVectorIcon' },
        { title: 'Access global talent', subtitle: 'Across all energy sectors', icon: 'tickmarkVectorIcon' },
        { title: 'Lower recruitment costs', subtitle: 'Compared to traditional agencies', icon: 'lowerRecruitmentVectorIcon' },
        {
          title: 'Ensure compliance',
          subtitle: 'With automated documentation',
          icon: 'lockIcon',
          iconColor: '#f59e0b',
        },
      ],
      professionalTitle: 'For Energy Professionals',
      professionalIcon: 'suitcaseIcon',
      professionalDescription:
        'From early-career project managers to experienced civil engineers, structural consultants to MEP engineers, avua connects you with opportunities aligned to your expertise. Navigate your contractor career with tools designed for technical professionals including engineers, project managers, HSE specialists, site supervisors, and construction specialists working in commercial, residential, infrastructure, industrial, and heavy civil construction.',
      professionalBenefits: [
        { title: 'Direct access', subtitle: 'To verified energy sector employers', icon: 'tickmarkVectorIcon' },
        { title: 'Industry-specific resume tools', subtitle: 'For technical roles', icon: 'tickmarkVectorIcon' },
        { title: 'Project-based opportunities', subtitle: 'With clear requirements', icon: 'projectVectorIcon' },
        {
          title: 'Career development resources',
          subtitle: 'For energy professionals',
          icon: 'suitcaseIcon',
          iconColor: '#f59e0b',
        },
      ],
    },
  }),
  healthcare: createSectorData({
    id: 'healthcare',
    label: 'Healthcare',
    trustBar: [
      { icon: 'thumbsUpIcon', text: 'Trusted by 12,000+ healthcare professionals' },
      { icon: 'starsIcon', text: '4.7 /5 stars', isRating: true },
      { icon: 'lockIcon', text: 'HIPAA-aware secure candidate workflows' },
    ],
    hero: {
      badgeText: 'Healthcare Recruitment Reimagined',
      headingLine1: 'Power Better Care.',
      headingLine2Prefix: 'Transform ',
      headingAccent: 'Healthcare',
      headingLine2Suffix: ' Hiring.',
      description:
        'From hospitals to telehealth and diagnostics connect qualified medical talent to mission-critical teams faster.',
      primaryCta: 'Hire Healthcare Staff',
      secondaryCta: 'Build Your Medical Resume',
    },
    whySection: {
      headingPrefix: 'Why the industry chooses ',
      headingAccent: 'avua',
      description:
        'We simplify complex healthcare hiring into a structured, compliant, and efficient workflow.',
      cards: [
        {
          icon: 'aiPoweredMatchingIcon',
          title: 'Clinical Skill Matching',
          description:
            'AI aligns clinicians and specialists to role requirements, licenses, and care settings',
        },
        {
          icon: 'automatedScreeningIcon',
          title: 'Automated Pre-Screening',
          description:
            'Structured interviews evaluate credentials, shift fit, and patient-care readiness',
        },
        {
          icon: 'globeIcon',
          title: 'Regional Talent Reach',
          description:
            'Discover verified healthcare professionals across cities, states, and networks',
        },
        {
          icon: 'usersIcon',
          title: 'Faster Team Staffing',
          description:
            'Reduce vacancy time with standardized candidate insights and hiring pipelines',
        },
      ],
    },
    challengesSection: {
      headingPrefix: 'Healthcare Hiring is Complex. ',
      headingAccent: 'Staffing',
      headingSuffix: " Shouldn't Be.",
      description:
        "Healthcare demand is growing rapidly. Traditional recruitment struggles to keep pace with role urgency, compliance, and staffing continuity.",
      versusLabel: 'VS',
      employerTitle: 'Provider Challenges',
      employerTitleIcon: 'employerChallengesIcon',
      professionalTitle: 'Professional Challenges',
      professionalTitleIcon: 'professionalChallengesIcon',
      employerItems: [
        { icon: 'errorIcon', title: 'Critical Vacancies', description: 'Hard-to-fill roles in nursing, emergency, and specialty care teams.' },
        { icon: 'fileIcon', title: 'Credential Verification', description: 'Manual checks for licenses and certifications slow hiring.' },
        { icon: 'fileIcon', title: 'Shift Complexity', description: 'Balancing full-time, contract, and per-diem staffing needs.' },
        { icon: 'globeVectorIcon', title: 'Regional Competition', description: 'Hospitals and clinics compete for limited qualified talent.' },
        { icon: 'slowProcessesIcon', title: 'Long Time-to-Hire', description: 'Delays impact patient care quality and continuity.' },
      ],
      professionalItems: [
        { icon: 'searchIcon', title: 'Fragmented Openings', description: 'Relevant roles are spread across multiple job portals and agencies.' },
        { icon: 'unclearIcon', title: 'Unclear Expectations', description: 'Different facilities have inconsistent role and shift criteria.' },
        { icon: 'resumeIcon', title: 'Profile Complexity', description: 'Presenting certifications and experience clearly is difficult.' },
        { icon: 'crossIcon', title: 'Limited Visibility', description: 'Qualified professionals are not easily discovered by top employers.' },
        { icon: 'errorIcon', title: 'Compliance Burden', description: 'Managing healthcare documentation and policy requirements is time-consuming.' },
      ],
    },
    processSection: {
      eyebrow: 'For Healthcare Employers',
      headingPrefix: 'Hire Healthcare Talent, ',
      headingAccent: 'Powered',
      headingSuffix: ' by AI',
      description:
        'Connect with specialized healthcare professionals using smart matching, AI screening, and structured onboarding.',
      steps: [
        { icon: 'writingIcon', title: '1. Publish Care Roles', description: 'Post role requirements, shifts, certifications, and care environment details in minutes.' },
        { icon: 'aiScreensIcon', title: '2. AI Screens Applicants', description: 'AI assesses role fit, certifications, availability, and communication readiness before review.' },
        { icon: 'usersIcon', title: '3. Compare & Select', description: 'Review standardized candidate profiles and shortlist with confidence.' },
        { icon: 'paperIcon', title: '4. Onboard Securely', description: 'Handle documentation, verification, and onboarding in one streamlined workflow.' },
      ],
    },
    futureSection: {
      eyebrow: 'Why avua?',
      headingLine1Prefix: 'The Future of ',
      headingLine1Accent: 'Healthcare',
      headingLine2: 'Recruitment',
      description:
        'avua helps care providers hire faster and helps healthcare professionals find better opportunities with confidence.',
      employerTitle: 'For Healthcare Employers',
      employerIcon: 'buildingIcon',
      employerDescription:
        'Whether you manage hospitals, specialty clinics, laboratories, or home-care services, avua supports staffing with speed and compliance-focused workflows built for healthcare.',
      employerBenefits: [
        { title: 'Faster hiring', subtitle: 'Reduce open-shift delays', icon: 'lowerRecruitmentVectorIcon' },
        { title: 'Verified talent', subtitle: 'Role-ready professionals', icon: 'tickmarkVectorIcon' },
        { title: 'Lower agency spend', subtitle: 'Through direct access', icon: 'lowerRecruitmentVectorIcon' },
        { title: 'Compliance-ready', subtitle: 'Centralized documentation', icon: 'compilanceVectorIcon' },
      ],
      professionalTitle: 'For Healthcare Professionals',
      professionalIcon: 'suitcaseIcon',
      professionalDescription:
        'From nurses and physicians to therapists and technicians, avua connects professionals with healthcare employers aligned to expertise, shifts, and career goals.',
      professionalBenefits: [
        { title: 'Direct opportunities', subtitle: 'With trusted employers', icon: 'tickmarkVectorIcon' },
        { title: 'Resume guidance', subtitle: 'For healthcare roles', icon: 'tickmarkVectorIcon' },
        { title: 'Shift flexibility', subtitle: 'By role and availability', icon: 'projectVectorIcon' },
        { title: 'Career growth', subtitle: 'Resources and support', icon: 'suitcaseIcon' },
      ],
    },
  }),
  robotics: createSectorData({
    id: 'robotics',
    label: 'Robotics',
    trustBar: [
      { icon: 'thumbsUpIcon', text: 'Trusted by 8,500+ robotics builders' },
      { icon: 'starsIcon', text: '4.8 /5 stars', isRating: true },
      { icon: 'lockIcon', text: 'Secure workflows for IP-sensitive hiring' },
    ],
    hero: {
      badgeText: 'Robotics Recruitment Reimagined',
      headingLine1: 'Build the Future.',
      headingLine2Prefix: 'Transform ',
      headingAccent: 'Robotics',
      headingLine2Suffix: ' Hiring.',
      description:
        'From automation startups to advanced manufacturing connect robotics engineers and specialists to high-impact teams.',
      primaryCta: 'Hire Robotics Talent',
      secondaryCta: 'Build Your Robotics Resume',
    },
    whySection: {
      headingPrefix: 'Why the industry chooses ',
      headingAccent: 'avua',
      description:
        'We turn technical robotics hiring into a structured process with speed, precision, and domain fit.',
      cards: [
        { icon: 'aiPoweredMatchingIcon', title: 'Deep Skill Matching', description: 'Match candidates by robotics stack, controls, perception, and deployment experience' },
        { icon: 'automatedScreeningIcon', title: 'Automated Tech Screening', description: 'AI evaluates real-world project depth and role-specific technical requirements' },
        { icon: 'globeIcon', title: 'Global Robotics Network', description: 'Access specialized engineers and researchers across global robotics hubs' },
        { icon: 'usersIcon', title: 'Streamlined Hiring Ops', description: 'Move from shortlist to offer faster with structured candidate comparisons' },
      ],
    },
    challengesSection: {
      headingPrefix: 'Robotics Hiring is Complex. ',
      headingAccent: 'Recruiting',
      headingSuffix: " Shouldn't Be.",
      description:
        'Demand for robotics talent is outpacing supply. Teams need faster ways to identify niche skill sets and ship products.',
      versusLabel: 'VS',
      employerTitle: 'Employer Challenges',
      employerTitleIcon: 'employerChallengesIcon',
      professionalTitle: 'Professional Challenges',
      professionalTitleIcon: 'professionalChallengesIcon',
      employerItems: [
        { icon: 'errorIcon', title: 'Talent Scarcity', description: 'Limited pool of experienced robotics engineers and integrators.' },
        { icon: 'fileIcon', title: 'Niche Skill Demand', description: 'Roles require specialized experience in controls, SLAM, or embedded systems.' },
        { icon: 'fileIcon', title: 'Project Complexity', description: 'Hiring across R&D, prototype, and production stages needs precision.' },
        { icon: 'globeVectorIcon', title: 'Global Competition', description: 'Top teams compete aggressively for the same candidate pool.' },
        { icon: 'slowProcessesIcon', title: 'Speed-to-Hire Pressure', description: 'Delays can slow product milestones and go-to-market plans.' },
      ],
      professionalItems: [
        { icon: 'searchIcon', title: 'Scattered Robotics Roles', description: 'Hard to find openings that match specific technical strengths.' },
        { icon: 'unclearIcon', title: 'Ambiguous Requirements', description: 'Role expectations are often inconsistent between employers.' },
        { icon: 'resumeIcon', title: 'Project Portfolio Complexity', description: 'Difficult to present prototype and production impact clearly.' },
        { icon: 'crossIcon', title: 'Visibility Gaps', description: 'Qualified professionals are missed without structured profiles.' },
        { icon: 'errorIcon', title: 'Evaluation Friction', description: 'Multi-round technical evaluations can be slow and repetitive.' },
      ],
    },
    processSection: {
      eyebrow: 'For Robotics Employers',
      headingPrefix: 'Hire Robotics Talent, ',
      headingAccent: 'Powered',
      headingSuffix: ' by AI',
      description:
        'Identify technical fit quickly with AI-assisted screening and structured decision tools built for robotics hiring.',
      steps: [
        { icon: 'writingIcon', title: '1. Define The Role', description: 'Specify core stack, domain requirements, and project objectives for targeted matching.' },
        { icon: 'aiScreensIcon', title: '2. AI Validates Fit', description: 'AI interviews assess technical depth, product thinking, and deployment experience.' },
        { icon: 'usersIcon', title: '3. Compare Candidates', description: 'Use standardized profiles to evaluate capabilities and team fit side-by-side.' },
        { icon: 'paperIcon', title: '4. Hire & Onboard', description: 'Complete offer and onboarding workflows in one clear process.' },
      ],
    },
    futureSection: {
      eyebrow: 'Why avua?',
      headingLine1Prefix: 'The Future of ',
      headingLine1Accent: 'Robotics',
      headingLine2: 'Recruitment',
      description:
        'avua helps robotics companies build world-class teams and helps specialists find projects where they can create impact.',
      employerTitle: 'For Robotics Employers',
      employerIcon: 'buildingIcon',
      employerDescription:
        'Whether you build industrial automation, autonomous systems, or robotics software, avua accelerates hiring through domain-specific workflows and technical screening.',
      employerBenefits: [
        { title: 'Faster staffing', subtitle: 'For critical engineering roles', icon: 'lowerRecruitmentVectorIcon' },
        { title: 'Niche talent access', subtitle: 'Across robotics domains', icon: 'tickmarkVectorIcon' },
        { title: 'Lower hiring overhead', subtitle: 'With structured automation', icon: 'lowerRecruitmentVectorIcon' },
        { title: 'Better process control', subtitle: 'With consistent evaluations', icon: 'compilanceVectorIcon' },
      ],
      professionalTitle: 'For Robotics Professionals',
      professionalIcon: 'suitcaseIcon',
      professionalDescription:
        'From perception and controls engineers to embedded and software specialists, avua connects professionals to meaningful robotics opportunities worldwide.',
      professionalBenefits: [
        { title: 'Direct employer access', subtitle: 'For role-aligned opportunities', icon: 'tickmarkVectorIcon' },
        { title: 'Portfolio-first profiles', subtitle: 'Showcase technical depth', icon: 'tickmarkVectorIcon' },
        { title: 'Project-fit opportunities', subtitle: 'Matched by specialization', icon: 'projectVectorIcon' },
        { title: 'Career acceleration', subtitle: 'Through better visibility', icon: 'suitcaseIcon' },
      ],
    },
  }),
};

export const sectorKeys = Object.keys(sectorData);
