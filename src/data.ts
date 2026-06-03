/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceDetail, LeadershipMember, BlogPost } from './types';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'erp',
    title: 'School ERP Solutions',
    description: 'A complete school management platform designed to simplify administration and improve operational efficiency.',
    features: [
      'Admissions Management',
      'Fee Management with Automated Receipts',
      'Attendance Tracking for Staff & Students',
      'Examination Management & Report Card Generation',
      'Flexible Timetable & Room Scheduler',
      'Staff & HR Management with Payroll',
      'Instantly Push Parent Notifications',
      'Comprehensive Reports & Executive Analytics'
    ],
    benefits: [
      'Saves up to 60% of administrative time',
      'Paperless admissions and automated ledger reconciliation',
      'Instant cloud data storage with multi-level role permissions'
    ],
    iconName: 'Building2'
  },
  {
    id: 'lms',
    title: 'Learning Management System (LMS)',
    description: 'A digital learning platform that enhances teaching and learning both inside and outside the classroom.',
    features: [
      'Live Online Classes Integration',
      'Digital Assignments & Interactive Assessments',
      'Student Progress Tracking & Learning Journeys',
      'Premium Study Materials & Interactive eBooks',
      'Granular Performance Analytics for Teachers',
      'Collaborative Student Communities & Discussion Hubs'
    ],
    benefits: [
      'Accessible 24/7 on mobile, tablet, or web apps',
      'Enables structured flipped-classroom models',
      'Strengthens home-school connection with transparent parent dashboards'
    ],
    iconName: 'Laptop'
  },
  {
    id: 'robotics',
    title: 'Robotics & STEM Labs',
    description: 'Preparing students for the future through hands-on innovation and experiential learning.',
    features: [
      'Robotics Construction Kits & Microcontrollers',
      'Interactive Block-based & Text-based Coding Tutorials',
      'Artificial Intelligence & Machine Learning Fundamentals',
      'Electronics & Circuit Prototyping Modules',
      'IoT (Internet of Things) Real-world Application Setup',
      'Design Thinking & Computational Modeling Frameworks'
    ],
    benefits: [
      'Aligns with NEP guidelines for early technical vocational exposure',
      'Fosters creative problem-solving and systemic critical thinking',
      'Regular inter-school STEM challenges and innovation showcase guidance'
    ],
    iconName: 'Cpu'
  },
  {
    id: 'space',
    title: 'Space Science Labs',
    description: 'Introducing students to astronomy, space exploration, and scientific discovery.',
    features: [
      'Refractor & Reflector Smart Telescopes',
      'Detailed Astronomy Models & Planetarium Materials',
      'Real-time Space Observation & Night Sky Simulation Campaigns',
      'Space Science & DIY Sounding Rocket Workshops',
      'Research-Based Projects with satellite telemetry kits'
    ],
    benefits: [
      'Expands scientific curiosity and interest in astrophysics',
      'Provides practical application of mathematics, physics, and geography',
      'Affordable lab setup with ready-to-teach visual cosmic guides'
    ],
    iconName: 'Orbit'
  },
  {
    id: 'curriculum',
    title: 'Curriculum Books & Academic Content',
    description: 'High-quality implementation-ready curriculum-aligned learning materials for schools.',
    features: [
      'Modern, highly engaging Textbooks (Grades K-10)',
      'Practical Workbook Activities and Practice Manuals',
      'Aligned digital interactive learning media',
      'Formative & Summative test banks and assessment sheets',
      'Specialized Foundation Program Materials (JEE/NEET alignments)'
    ],
    benefits: [
      'Strictly aligned with CBSE, ICSE, and State Board core curricula',
      'Simplifies teaching planning with exhaustive daily Lesson Plans',
      'Beautiful full-color layouts that stimulate visual retention'
    ],
    iconName: 'BookOpen'
  },
  {
    id: 'consulting',
    title: 'School Consulting Services',
    description: 'Helping educational institutions achieve sustainable growth, reputation, and academic excellence.',
    features: [
      'New School Setup & Infrastructure Development planning',
      'Academic Quality Audits & Teacher Capability mapping',
      'State & National Affiliation / Accreditation Guidance',
      'Curriculum Design, Mapping, and Modernization',
      'Faculty Professional Development & Pedagogy workshops',
      'Standard Operating Procedures (SOPs) development for schools'
    ],
    benefits: [
      'Accelerates school startup cycle and minimizes costly overheads',
      'Significantly upgrades student retention & local academic reputation',
      'Continuous mentor evaluation programs for senior subject experts'
    ],
    iconName: 'Users'
  },
  {
    id: 'marketing',
    title: 'Digital Marketing for Schools',
    description: 'Helping schools modernise communication and significantly improve inquiry conversions.',
    features: [
      'High-performance School Website & Portal design',
      'Active Social Media Management & Visual storytelling campaigns',
      'Admission Funnel & Multi-channel Campaigns management',
      'Google Maps & Local Search visibility optimization',
      'School Brand Identity & Press Kit designing',
      'Localized Lead Generation and Conversion Funnels setup'
    ],
    benefits: [
      'Drives up to 30-40% increase in year-on-year school admissions',
      'Builds strong local organic visibility and community trust',
      'Allows trackable analytics on lead sources and conversion cost'
    ],
    iconName: 'Megaphone'
  },
  {
    id: 'franchise',
    title: 'School Franchise Solutions',
    description: 'Complete operational blueprint and brand validation support for school administrators.',
    features: [
      'National Brand recognition & Regional Trust framework',
      'Robust Academic Framework and Day-wise schedules',
      'Comprehensive School ERP & LMS Integration with pre-loaded databases',
      'Structured recruitment and intensive Teacher Training camps',
      'High-impact Local Marketing & Launch blueprint solutions'
    ],
    benefits: [
      'Dramatically reduces risk of school failure or administrative gap',
      'Provides immediate access to proven operational standard playbooks',
      'Recurred leadership monitoring visits to protect educational margins'
    ],
    iconName: 'Award'
  }
];

export const LEADERSHIP_DATA: LeadershipMember[] = [
  {
    name: 'Dr. Y. Madhusudhana Reddy',
    role: 'Founder & Director',
    experience: '25+ Years in Education Management',
    bio: 'An education leader with over 25 years of experience in academic administration, institutional development, school leadership, and educational entrepreneurship. His vision is to build a modern education ecosystem where schools, teachers, students, and technology work together to create meaningful learning experiences and future-ready communities.',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256'
  },
  {
    name: 'Mrs. S. Radhika Reddy',
    role: 'Co-Founder & Director of Academics',
    experience: '15+ Years in Pedagogy & Curriculum Design',
    bio: 'A passionate educationist specializing in early childhood and foundation program pedagogy. Having mentored over 200+ primary school teachers across South India, her dedication guides Gnosis Edworks curriculum books to remain highly student-centered and compliant with state and national standards.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Transforming Tier-2 & Tier-3 Schools: The Integration of ERP and STEM Labs',
    category: 'STEM & Tech Integration',
    date: 'May 15, 2026',
    author: 'Dr. Y. Madhusudhana Reddy',
    snippet: 'Exploring how accessible automation combined with experiential STEM programs can place regional schools on equal footing with metro institutions.',
    content: `In the modern educational environment, the digital divide remains a significant barrier for schools in tier-2, tier-3, and emerging markets. High infrastructure costs, lack of qualified trainers, and complicated software systems prevent many institutions from achieving modern educational standards. 

Gnosis Edworks Pvt. Ltd. represents a decisive bridge for these communities. By delivering custom School ERP packages coupled directly with turnkey Robotics & STEM Labs, we enable regional schools to simultaneously automate operations and deliver standard technological education. It is not just about having software; it is about establishing a systemic learning environment where local students work with telesopes, build active IoT devices, and code algorithms. Let's delve into our tested model:

1. **Integrated CRM & fee automations** reduce administrative overhead, redirecting capital directly into experiential lab infrastructure.
2. **Standardised curricula and teacher guides** remove the hurdle of specialized STEM instructor dependency. Any passionate science teacher can lead space science and coding lessons using our structures.
3. **Structured parent communications** keep the local community active and proud of original engineering projects built right on campus.`,
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=640&h=400'
  },
  {
    id: 'post-2',
    title: 'Readying Students for the Space Age: Introducing Space Science Labs in Classrooms',
    category: 'Future Skills',
    date: 'April 20, 2026',
    author: 'Scientific Advisory Board',
    snippet: 'Astronomy and space sciences are no longer high-tier luxury topics. Discover how affordable setups are changing student career choices.',
    content: `Space exploration has entered a historic private boom cycle, and our students must look beyond simple workbook diagrams. Introducing Space Science Labs into school campuses sparks immediate visual and tactile curiosity that cannot be replicated by lectures.

A modern space science lab doesn't require a NASA-level budget. A curated setup with modern refractor smart-telesopes, digital sky models, and practical rocket-building workshops forms an highly functional learning hub. At Gnosis Edworks, we facilitate:
- Real-time space observation coordinates that align with the school's secondary science syllabi.
- Hands-on assembly models illustrating orbital mechanics, eclipses, and lunar cycles.
- Practical atmospheric workshops where students assemble and test light telemetry sensors.

These collaborative projects reinforce mathematical and physical sciences, preparing students for highly demanded engineering, astrophysics, and aerospace careers of the future.`,
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=640&h=400'
  },
  {
    id: 'post-3',
    title: 'The Blueprint of a Student-Centered Learning Management System',
    category: 'Digital LMS',
    date: 'March 12, 2026',
    author: 'Tech Engineering Team',
    snippet: 'What features are mandatory to truly engage students rather than creating a dry portal of PDF assignments?',
    content: `A common misstep in post-pandemic digital education is compiling an online curriculum that amounts to nothing more than a folder of static PDFs and videos. This lacks interactive feedback loops and fails to capture student focus.

An highly functional Learning Management System (LMS) should prioritize standard collaborative pathways:
- **Gamified Learning Anchors**: Tracking progress with modular indicators, achievements, and structural paths.
- **Micro-Assessments**: Automated short testing routines that adapt to learning speeds instead of massive monthly tests.
- **Active Parent Portals**: A transparent window for parents listing student growth parameters, assignment completions, and subject rankings.

When a school binds this dynamic LMS approach with standard ERP information, they create a master record that allows teachers to proactively address children's learning gaps before they reflect in exams.`,
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=640&h=400'
  }
];

export const INVESTOR_FAQS = [
  {
    q: 'Why does Gnosis Edworks focus on Tier-2 and Tier-3 educational markets?',
    a: 'Metropolitan education markets are oversaturated with expensive standalone solutions that do not scale well in tier-2 and tier-3 sectors. Broad regional markets in India contain over 70% of emerging private schools that actively seek modernization but require a single affordable, turnkey ecosystem. Our integrated ERP, STEM, space labs, and curriculum products solve their service fragmentation challenges.'
  },
  {
    q: 'What is the partnership model of Gnosis Edworks Pvt. Ltd.?',
    a: 'We operate on an integrated school transformation model. We provide school ERP & LMS setups, deliver advanced lab kits on a turnkey install-and-train arrangement, supply high-quality textbooks, and support unified schools through simple academic affiliation and franchise plans.'
  },
  {
    q: 'How does the company ensure continuous technology updates for school clients?',
    a: 'Our platforms run on cloud-native architectures that are pushed with automatic software, LMS, and security updates. For physical labs (Robotics & Space Science), we work directly with experienced trainers who provide scheduled quarterly physical audits, module reviews, and teacher training sessions.'
  }
];

export const IMPACT_COUNTERS = [
  { val: '45+', label: 'Schools Transformed' },
  { val: '12,000+', label: 'Active Students Enrolled' },
  { val: '650+', label: 'Educators Trained' },
  { val: '98%', label: 'Parent Satisfaction Rate' }
];

export const SCHOOL_TESTIMONIALS = [
  {
    quote: "Integrating Gnosis School ERP and Robotics Lab changed the entire competitive positioning of our institution. We saw a 35% growth in admissions in Ashok Nagar.",
    author: "Shri. K. Varadarajulu, Chairman",
    school: "Vikas High School"
  },
  {
    quote: "Gnosis Edworks curriculum and books removed all preparation roadblocks for our classroom teachers. The daily lesson maps and aligned smart LMS dashboard work smoothly.",
    author: "Mrs. G. Sujatha Rai, Principal",
    school: "Century Global Academy"
  }
];
