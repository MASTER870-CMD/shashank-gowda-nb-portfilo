export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  role: string;
  year: string;
  datePublished: string;
  dateModified: string;
  repoUrl: string | null;
  liveUrl: string | null;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SkillGroup {
  id: string;
  area: string;
  note: string;
  tools: { name: string; detail: string }[];
}

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://shashank-gowda-nb-portfilo.vercel.app';

export const siteUrl = RAW_SITE_URL.replace(/\/+$/, '');

export const siteConfig = {
  siteUrl,
  siteName: 'Shashank Gowda NB',
  titleTemplate: '%s | Shashank Gowda NB',
  locale: 'en_IN',
  language: 'en-IN',
  themeColor: '#24211E',
  indexNowKey: 'a8f4c2e91b7d40358e6f1a2b9c3d4e5f',
  lastUpdated: '2026-12-31',
  ogImage: {
    url: '/images/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Shashank Gowda NB — AI Engineer & Full-Stack Developer in Bengaluru',
  },
  person: {
    id: `${siteUrl}/#person`,
    name: 'Shashank Gowda NB',
    alternateName: ['Shashank Gowda', 'Shashank NB', 'shashankgowdanb', 'MASTER870-CMD'],
    jobTitle: 'AI Engineer & Full-Stack Developer',
    email: 'shashankgowdanb50@gmail.com',
    location: {
      city: 'Bengaluru',
      region: 'Karnataka',
      country: 'India',
      countryCode: 'IN',
      label: 'Bengaluru, Karnataka, India',
    },
    education: {
      institution: 'Nettur Technical Training Foundation (NTTF)',
      shortName: 'NTTF, Bengaluru',
      program: 'Software Engineering',
    },
    image: '/images/shashank-gowda-nb.jpg',
    directAnswer:
      'Shashank Gowda NB is an AI Engineer and Full-Stack Developer based in Bengaluru, Karnataka, India, currently studying software engineering at NTTF (Nettur Technical Training Foundation). He builds AI-powered applications, cloud automation platforms, desktop utilities, and full-stack web systems using Python, Next.js, TypeScript, TensorFlow, and AWS.',
    availability:
      'Open to full-time software engineering and AI engineering roles, freelance web and AI projects, and technical consulting.',
    socials: {
      github: 'https://github.com/MASTER870-CMD',
      linkedin: 'https://www.linkedin.com/in/shashank-gowda-nb-b94724375',
    },
    sameAs: [
      'https://github.com/MASTER870-CMD',
      'https://www.linkedin.com/in/shashank-gowda-nb-b94724375',
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision',
      'Python',
      'TensorFlow',
      'PyTorch',
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Firebase Firestore',
      'PostgreSQL',
      'AWS',
      'Docker',
      'Kubernetes',
      'Terraform',
      'CI/CD',
      'Linux',
      'C++',
    ],
  },
  routes: {
    home: {
      path: '/',
      title: 'Shashank Gowda NB — Technology, Engineering & Infrastructure',
      description:
        'Shashank Gowda NB is a multidisciplinary technology professional in Bengaluru with a background in software engineering, cloud, IT infrastructure, and AI.',
      dateModified: '2026-12-31',
    },
    about: {
      path: '/about',
      title: 'About, Education & Engineering Focus',
      description:
        'Background, software engineering education at NTTF Bengaluru, and project work of Shashank Gowda NB across AI, full-stack web, and cloud.',
      dateModified: '2026-12-02',
    },
    projects: {
      path: '/projects',
      title: 'AI, Full-Stack & Cloud Projects',
      description:
        'Explore 28 real software engineering and AI projects built by Shashank Gowda NB, including RazorRecover AI, CloudForge, Voktra OS, and DocuChat.',
      dateModified: '2026-12-02',
    },
    matrix: {
      path: '/matrix',
      title: 'Skills, Stack & Technical Matrix',
      description:
        'Complete technical stack of Shashank Gowda NB: Python, TensorFlow, PyTorch, Next.js, TypeScript, Node.js, AWS, Docker, Kubernetes, and Linux.',
      dateModified: '2026-12-02',
    },
    contact: {
      path: '/contact',
      title: 'Contact & Engineering Inquiries',
      description:
        'Contact Shashank Gowda NB in Bengaluru for AI engineering, full-stack web development, or consulting via form or shashankgowdanb50@gmail.com.',
      dateModified: '2026-12-02',
    },
  },
  skills: [
    {
      id: 'ai-ml',
      area: 'AI & Machine Learning',
      note: 'Where I spend most of my deep work time.',
      tools: [
        { name: 'Python', detail: 'Primary language for AI/ML, FastAPI backends, and automation' },
        { name: 'TensorFlow & PyTorch', detail: 'Neural networks, browser edge inference, and model fine-tuning' },
        { name: 'HuggingFace Transformers', detail: 'LLMs, BERT variants, and transformer pipelines' },
        { name: 'RAG & Vector Search', detail: 'Client-side and server-side retrieval pipelines (FAISS, PDF.js)' },
        { name: 'OpenCV', detail: 'Real-time computer vision and facial/object detection' },
        { name: 'Gemini & OpenAI APIs', detail: 'Production LLM integrations and Gemini Live API agents' },
      ],
    },
    {
      id: 'fullstack-web',
      area: 'Full-Stack Web Development',
      note: 'I build complete products end-to-end, from UI to database.',
      tools: [
        { name: 'Next.js & React', detail: 'App Router, Server-Side Rendering, static generation, and dynamic routing' },
        { name: 'Node.js & Express', detail: 'REST APIs, rate-limiting middleware, and validation' },
        { name: 'Firebase & Firestore', detail: 'Real-time databases, authentication, and cloud integration' },
        { name: 'Tailwind CSS', detail: 'Utility-first styling and responsive design systems' },
        { name: 'TypeScript & JavaScript', detail: 'Type-safe full-stack interfaces and browser applications' },
        { name: 'PostgreSQL, MongoDB & SQL', detail: 'Relational data modeling, SQLAlchemy, and indexing' },
      ],
    },
    {
      id: 'mobile-desktop',
      area: 'Mobile & Desktop Apps',
      note: 'Cross-platform and native Windows utilities for real users.',
      tools: [
        { name: 'React Native', detail: 'Cross-platform Android & iOS applications' },
        { name: 'Android (Java/Kotlin)', detail: 'Native Android apps and SDKs' },
        { name: 'Python Desktop (CustomTkinter & PyWebView)', detail: 'Standalone Windows utilities and FFmpeg workflows' },
        { name: 'Electron.js', detail: 'Cross-platform desktop applications' },
      ],
    },
    {
      id: 'cloud-devops',
      area: 'Cloud & DevOps',
      note: 'Getting things to production and keeping them reliable.',
      tools: [
        { name: 'AWS (EC2, S3, RDS)', detail: 'Cloud compute, storage, and managed databases' },
        { name: 'Docker & Kubernetes', detail: 'Containerized microservices, multi-stage builds, and orchestration' },
        { name: 'Terraform (IaC)', detail: 'Declarative cloud infrastructure provisioning' },
        { name: 'CI/CD (GitHub Actions)', detail: 'Automated testing, builds, and deployments' },
        { name: 'Vercel & Render', detail: 'Serverless frontend and backend deployments' },
      ],
    },
    {
      id: 'systems-low-level',
      area: 'Systems & Low-Level',
      note: 'Understanding how operating systems and networks behave underneath.',
      tools: [
        { name: 'C, C++ & Java', detail: 'Performance-critical algorithms and Spring Boot services' },
        { name: 'Linux & Custom OS (Voktra OS)', detail: 'Ubuntu/Xubuntu server admin, Zsh/Bash scripting, and kernel tuning' },
        { name: 'Computer Networks', detail: 'TCP/IP, HTTP internals, webhooks, and HMAC verification' },
        { name: 'Security Fundamentals', detail: 'JWT, OAuth, RBAC, and AES encryption' },
      ],
    },
  ] satisfies SkillGroup[],
  homeSkillColumns: [
    {
      title: 'Technology & Development',
      accent: true,
      items: ['Python', 'Java', 'C / C++', 'JavaScript · TypeScript', 'React · Next.js', 'Node.js · FastAPI'],
    },
    {
      title: 'Cloud & Infrastructure',
      accent: false,
      items: ['AWS', 'Linux · Windows', 'Networking', 'Docker · Kubernetes', 'Terraform · CI/CD'],
    },
    {
      title: 'AI & Intelligent Systems',
      accent: false,
      items: ['Machine Learning', 'TensorFlow · PyTorch', 'RAG', 'AI Integration', 'Automation'],
    },
    {
      title: 'Databases & Platforms',
      accent: false,
      items: ['PostgreSQL', 'MongoDB', 'Firebase', 'SQL', 'Cloud Platforms'],
    },
    {
      title: 'Professional Capabilities',
      accent: false,
      items: [
        'Analytical Thinking',
        'Technical Problem-Solving',
        'System Design',
        'Research · Project Execution',
        'Process Improvement',
      ],
    },
  ],
  faqs: [
    {
      question: 'Who is Shashank Gowda NB?',
      answer:
        'Shashank Gowda NB is an AI Engineer and Full-Stack Developer based in Bengaluru, Karnataka, India. He is currently studying software engineering at NTTF (Nettur Technical Training Foundation) while building AI, cloud, and web software.',
    },
    {
      question: 'Where is Shashank Gowda NB based?',
      answer:
        'He is based in Bengaluru, Karnataka, India, and collaborates on both local and remote software engineering engagements.',
    },
    {
      question: 'What does Shashank Gowda NB build?',
      answer:
        'He builds AI-powered applications (such as RAG document analyzers and payment-recovery platforms), cloud and DevOps automation tools, custom Linux configurations, desktop utilities, and full-stack web applications.',
    },
    {
      question: 'Which technologies does he use?',
      answer:
        'His primary stack includes Python, TypeScript, JavaScript, Next.js, React, Node.js, FastAPI, TensorFlow, PyTorch, Google Gemini API, Firebase Firestore, PostgreSQL, Docker, Kubernetes, Terraform, AWS, and Linux.',
    },
    {
      question: 'What are his main projects?',
      answer:
        'Key projects include RazorRecover AI (AI-assisted Razorpay payment recovery with deterministic policy guardrails), CloudForge (AI-powered DevOps and cloud automation), Voktra OS (a customized Xubuntu Linux distribution), Easy Video Converter (Windows FFmpeg utility for NTTF PDTD), and DocuChat AI.',
    },
    {
      question: 'Is he available for full-time roles, freelance, or consulting?',
      answer:
        'Yes. Shashank Gowda NB is open to full-time AI engineering and full-stack software engineering roles, freelance product builds, and technical consulting.',
    },
    {
      question: 'How can I contact Shashank Gowda NB?',
      answer:
        'You can email him directly at shashankgowdanb50@gmail.com, submit an inquiry on the Contact page, or connect via GitHub (MASTER870-CMD) and LinkedIn.',
    },
  ] satisfies FAQItem[],
  projects: [
  {
    "id": "OWSjs8v9GsF1FI1yYsRj",
    "slug": "easy-video-converter-free-windows-vob-to-mp4-batch-converter",
    "title": "Easy Video Converter – Free Windows VOB to MP4 Batch Converter",
    "category": "Desktop Software / Windows Utility",
    "summary": "Developed a lightweight Windows desktop application for NTTF Bengaluru's PDTD department to simplify processing of legacy educational videos stored on CDs and DVDs. The application automatically scans DVD VIDEO_TS folders, identifies and merges multi-part VOB files, and converts multiple video collections into MP4 format. Built with Python, CustomTkinter and FFmpeg, it features real-time progress tracking, ETA estimation, Smart Resume, safe cancellation and bundled FFmpeg support.",
    "problem": "The NTTF Bengaluru PDTD department maintained educational and research-related video content stored on older CDs and DVDs.\n\nThese DVD collections contained multiple VOB video segments inside VIDEO_TS folders. Processing them required identifying the correct video segments, arranging them in the right sequence, merging related clips and converting them into a usable video format.\n\nThe existing workflow involved repetitive manual operations, making it time-consuming to process multiple CDs and DVD collections.\n\nThe department needed a simple and reliable solution to automate video extraction, organization, merging and conversion without requiring technical knowledge of command-line tools.\n\nThe objective was to build a desktop application that could simplify this process and make legacy video content easier to preserve and reuse.",
    "solution": "I independently designed and developed Easy Video Converter using Python, CustomTkinter and FFmpeg to automate the DVD-to-MP4 conversion workflow.\n\nThe application follows an automated processing pipeline:\n\n1. **Recursive DVD Scanning:** Searches selected directories for DVD VIDEO_TS folders and discovers available video files.\n2. **Intelligent VOB Filtering:** Identifies relevant movie VOB segments while excluding unwanted menu and supporting files.\n3. **Sequence Detection:** Organizes multi-part VOB segments in their correct playback order.\n4. **Automatic Video Merging:** Combines related VOB segments into a continuous video.\n5. **Video Encoding:** Converts video into H.264 MP4 format with AAC audio.\n6. **Batch Processing:** Processes multiple DVD video collections without requiring users to convert files individually.\n7. **Real-Time Monitoring:** Displays conversion percentage, progress information, live logs and estimated remaining time.\n8. **Smart Resume:** Skips previously completed conversions when restarting a batch.\n9. **Safe Cancellation:** Allows users to stop processing and removes incomplete output files.\n10. **Bundled FFmpeg:** Includes FFmpeg support so users do not need to install or configure it separately.\n\nThe CustomTkinter interface provides a simple graphical workflow, making technical video conversion accessible to everyday Windows users.\n\nThe application is designed for Windows 10 and Windows 11.",
    "outcome": "Easy Video Converter was developed to solve an actual operational problem faced by the PDTD department at NTTF Bengaluru and was used to support its legacy educational video processing workflow.\n\nKey outcomes:\n\n- Simplified processing of older educational video collections stored on CDs and DVDs.\n- Reduced repetitive manual work involved in identifying and organizing VOB files.\n- Automated merging of multi-part DVD video segments.\n- Enabled batch conversion of multiple DVD video tasks into MP4 format.\n- Made legacy video content easier to access, preserve and reuse.\n- Improved conversion visibility through real-time progress tracking and ETA estimation.\n- Supported interrupted batch operations through Smart Resume.\n- Removed the need for staff to work with complicated FFmpeg command-line commands.\n- Provided a standalone Windows executable for convenient distribution.\n\n**Project Outcome:** A functional Windows desktop utility developed for a real institutional requirement and used by the NTTF Bengaluru PDTD department.",
    "stack": [
      "Python",
      "CustomTkinter",
      "Tkinter",
      "FFmpeg",
      "H.264",
      "AAC",
      "PyInstaller"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-11-27",
    "dateModified": "2026-11-27",
    "repoUrl": "https://github.com/MASTER870-CMD/ffmpeg-dvd-vob-to-mp4-batch-converter-gui",
    "liveUrl": null,
    "image": "/images/projects/easy-video-converter-free-windows-vob-to-mp4-batch-converter.png"
  },
  {
    "id": "IxhGeGnM5kmbz4Z0mgZ3",
    "slug": "aura-ai-powered-8k-streaming-ecosystem",
    "title": "AURA: AI-Powered 8K Streaming Ecosystem",
    "category": "AI, Web, High-Performance Streaming",
    "summary": "AURA is a high-performance streaming platform that delivered hyper-personalized cinematic experiences using a custom AI recommendation engine. After rapid initial growth, it currently operates strictly as a technical demonstration to showcase scalable, low-latency 8K video delivery and enterprise-grade architecture.",
    "problem": "Delivering ultra-high-definition (8K) video content at scale presents massive engineering bottlenecks, including latency, buffering, and high bandwidth costs. The primary challenge was to architect a unified platform that solves the technical friction of heavy media delivery while simultaneously tackling the psychological friction of user decision fatigue through advanced AI curation.",
    "solution": "Engineered a highly fault-tolerant microservices architecture designed for zero-latency media playback. The Next.js frontend ensures lightning-fast Server-Side Rendering (SSR). At the core is an intelligent AI recommendation engine (Python) that processes user behavioral data in real-time. For robust video delivery, I implemented an optimized Adaptive Bitrate Streaming (HLS) pipeline using edge caching to ensure uninterrupted playback. Real-time state management and rapid data retrieval were achieved using Redis.",
    "outcome": "Upon its initial launch, AURA achieved rapid market validation, organically acquiring over 4,000 user sign-ups and maintaining a highly engaged base of 3,000 recurring viewers. This high retention rate validated the AI recommendation engine's effectiveness. Due to strict third-party API compliance enforcement and policy restrictions from Google, the production environment was responsibly sunset to adhere to platform guidelines. The application now operates solely as a demonstration environment, successfully proving out a highly scalable, enterprise-grade streaming infrastructure capable of handling intensive data loads.",
    "stack": [
      "Next.js",
      "React",
      "Python",
      "Machine Learning (AI)",
      "Node.js",
      "HLS (Adaptive Bitrate Streaming)",
      "AWS",
      "Redis",
      "PostgreSQL"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-10-10",
    "dateModified": "2026-10-10",
    "repoUrl": "https://github.com/MASTER870-CMD/aura-streaming",
    "liveUrl": "https://aura-streaming.vercel.app/",
    "image": "/images/projects/aura-ai-powered-8k-streaming-ecosystem.jpg"
  },
  {
    "id": "ecq6Sm9uFnXDDZISGRmN",
    "slug": "technoksha-corporate-website",
    "title": "Technoksha Corporate Website",
    "category": "Web",
    "summary": "A professional corporate platform developed for an engineering technology partner to showcase CAD/CAM software solutions, hardware products, and engineering services, featuring optimized product pages and lead generation systems.",
    "problem": "Technoksha, a premier engineering technology partner based in Bengaluru, required a modernized digital presence to effectively present their specialized software portfolio—including ZWSOFT ZWCAD, Siemens NX CAD, and Hexagon ESPRIT CAM. The primary challenge was structuring complex technical product data into an intuitive, user-friendly format while creating a seamless pipeline for B2B lead generation, client inquiries, and software demo bookings.",
    "solution": "The platform architecture focused on high performance and clean UI/UX design. The solution involved refactoring and developing dedicated, SEO-optimized landing pages for their engineering services and core software products. Streamlined routing was implemented for product showcases alongside integrated, responsive contact forms to handle priority demo scheduling and client callbacks. The entire interface was designed to maintain a professional, corporate aesthetic suitable for the manufacturing and design industry ecosystem.",
    "outcome": "The deployed updates significantly elevated Technoksha's digital authority as a trusted technology partner. By organizing their CAD/CAM software and workstation offerings into clear, accessible catalogs, the platform improved user engagement and streamlined the customer journey. The optimized call-to-actions and inquiry forms successfully enhanced the client's ability to capture qualified leads and demo requests from manufacturing and engineering professionals.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-10-10",
    "dateModified": "2026-10-10",
    "repoUrl": null,
    "liveUrl": "https://technoksha.com/",
    "image": "/images/projects/technoksha-corporate-website.png"
  },
  {
    "id": "IMNk2OO8yVLCVeel09Pl",
    "slug": "razorrecover-ai-ai-powered-payment-failure-recovery-revenue-risk-platform",
    "title": "RazorRecover AI — AI-Powered Payment Failure Recovery & Revenue Risk Platform",
    "category": "AI, FinTech, Full-Stack, Payments, Automation",
    "summary": "RazorRecover AI is an AI-assisted payment recovery platform for Razorpay merchants that detects failed payments, analyzes failure context with Gemini, scores recovery risk deterministically, and routes recovery recommendations through policy guardrails and human approval before controlled Razorpay Test Mode execution.",
    "problem": "Failed payments can create revenue leakage for SaaS, subscription, D2C, and digital businesses, but blindly retrying failed transactions can be ineffective or unsafe.\n\nThe core engineering challenge was to build a recovery system that could understand why a payment failed, determine whether recovery was appropriate, recommend a suitable intervention, and still prevent an AI model from directly controlling payment actions.\n\nRazorRecover AI was designed around five problems:\n\n1. Payment failures need contextual diagnosis rather than blind retries.\n2. Different failure conditions require different recovery strategies.\n3. AI recommendations must not directly execute money-related actions.\n4. High-risk or low-confidence cases need deterministic controls and human approval.\n5. Every recovery decision needs an auditable record.\n\nThe system therefore separates AI reasoning from execution: Gemini can recommend an action, but a deterministic policy engine decides whether that recommendation is allowed to proceed.",
    "solution": "1. Payment Event\nRazorpay Test Mode / Simulator detects a failed payment and sends the payment context to the recovery system.\n\n2. Risk & Context Analysis\nThe system evaluates payment history, customer context, failure reason, recovery eligibility, and risk factors.\n\n3. AI Diagnosis\nGoogle Gemini analyzes the failure context and generates a structured recovery recommendation.\n\n4. Policy Guardrails\nThe recommendation passes through a deterministic policy engine that checks recovery limits, risk, confidence, retry rules, cooldowns, and escalation conditions.\n\n5. Decision Layer\n\nALLOW → Continue with controlled recovery\nHUMAN APPROVAL → Send the case to an operator for approval\nBLOCK → Stop the recovery and record the decision\n\n6. Controlled Recovery\nApproved cases generate a controlled Razorpay Test Mode payment/recovery action. The AI model never directly executes financial actions.\n\n7. Verification\nRazorpay webhooks are verified using HMAC-SHA256 signatures and idempotency checks before the recovery state is updated.\n\n8. Audit Trail\nRecovery decisions, approvals, executions, webhook events, and final outcomes are stored in the database/Firestore for traceability.",
    "outcome": "RazorRecover AI was evaluated using a reproducible synthetic benchmark containing 500 generated payment-failure cases across 12 failure scenarios.\n\nThe current repository benchmark produced:\n\n• Revenue at risk modeled: ₹99,33,750.02\n• Baseline simulated recovery: ₹5,45,963.27\n• RazorRecover AI simulated recovery: ₹60,99,066.70\n• Baseline recovery rate: 5.5%\n• RazorRecover AI simulated recovery rate: 61.4%\n• Unsafe decisions blocked: 41\n• Human escalations: 120\n• Decision-vs-ground-truth accuracy: 100% (500/500)\n\nThese figures are synthetic evaluation results generated by the project's reproducible evaluation engine. They are not claims of real-world recovered merchant revenue.\n\nThe system also runs Razorpay integration in Test Mode and maintains a clear separation between synthetic evaluation data, demo/seed data, and Razorpay Test Mode transactions.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Google Gemini",
      "Google GenAI",
      "Razorpay API",
      "Razorpay Webhooks",
      "Firebase Firestore",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "Render",
      "GitHub Actions",
      "pytest"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-09-20",
    "dateModified": "2026-09-20",
    "repoUrl": "https://github.com/MASTER870-CMD/razorrecover-ai",
    "liveUrl": null,
    "image": "/images/projects/razorrecover-ai-ai-powered-payment-failure-recovery-revenue-risk-platform.png"
  },
  {
    "id": "5wvJJCL5SYvKFe2T91py",
    "slug": "cloudforge-ai-powered-devops-cloud-automation-platform",
    "title": "CloudForge — AI-Powered DevOps & Cloud Automation Platform",
    "category": "DevOps, Cloud, AI, Automation",
    "summary": "CloudForge is an AI-powered DevOps and cloud automation platform designed to simplify infrastructure deployment, CI/CD workflows, container orchestration, and intelligent application log analysis. Built with modern cloud-native technologies including AWS, Kubernetes, Terraform, GitHub Actions, and AI-powered diagnostics.",
    "problem": "Modern applications require reliable cloud infrastructure, automated deployments, scalable containerized workloads, and fast resolution of production issues. Manually managing infrastructure, deployment pipelines, and application logs can introduce operational overhead and slow down troubleshooting.\n\nCloudForge was designed to address these challenges by bringing infrastructure automation, CI/CD, container orchestration, and AI-assisted operational analysis into a unified DevOps workflow.",
    "solution": "CloudForge follows a cloud-native DevOps architecture combining infrastructure-as-code, automated CI/CD, container orchestration, and AI-assisted diagnostics.\n\nTerraform is used to define and provision infrastructure consistently, while AWS provides the underlying cloud environment. Docker and Kubernetes support containerized workloads and scalable application deployment. GitHub Actions automates build, test, and deployment workflows.\n\nApplication and infrastructure logs can be processed through an AI-assisted analysis layer to identify potential failures, summarize operational issues, and accelerate troubleshooting.\n\nThis architecture creates a repeatable workflow from code → infrastructure → CI/CD → deployment → monitoring → intelligent diagnostics.",
    "outcome": "CloudForge demonstrates how DevOps automation can reduce repetitive infrastructure and deployment tasks while creating a more consistent software delivery workflow.\n\nKey outcomes:\n\nInfrastructure managed through Infrastructure as Code\nAutomated CI/CD deployment workflow\nContainerized application deployment\nKubernetes-based orchestration\nAI-assisted log and error analysis\nMore repeatable and maintainable cloud operations\nReduced manual intervention across the deployment lifecycle",
    "stack": [
      "AWS",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Docker",
      "CI/CD",
      "Python",
      "AI",
      "Gemini",
      "Linux",
      "Git",
      "Cloud Infrastructure"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-09-18",
    "dateModified": "2026-09-18",
    "repoUrl": "https://github.com/MASTER870-CMD/cloudforge",
    "liveUrl": null,
    "image": "/images/projects/cloudforge-ai-powered-devops-cloud-automation-platform.png"
  },
  {
    "id": "LppXloSh8eAjCFYSwPun",
    "slug": "nttf-community-hub-admin",
    "title": "NTTF Community Hub Admin",
    "category": "web",
    "summary": "NTTF Community Hub is a modern web-based communication and project management platform designed for the NTTF community. It enables students, parents, teachers, and administrators to stay connected through a single digital platform. Parents can communicate with teachers, receive important announcements, and monitor academic activities, while teachers can share updates, manage student information, and interact with parents efficiently. The platform also includes a secure admin dashboard for managing projects, portfolios, announcements, and community content. Built with HTML, CSS, JavaScript, and Firebase, it provides a responsive, secure, and user-friendly experience across all devices.",
    "problem": "The NTTF community — comprising students, parents, teachers, and administrators — had no unified digital platform for internal communication, project collaboration, and institutional announcements. Information was scattered across WhatsApp groups, email chains, and notice boards, leading to missed deadlines, communication gaps, and administrative overhead. The challenge was to architect a production-grade community platform that could serve hundreds of concurrent users with real-time updates and role-based access control.",
    "solution": "Engineered a full-stack web platform using Firebase as the backend infrastructure — Firestore for real-time data synchronization, Firebase Authentication for role-based access control (admin, teacher, student, parent roles), and Firebase Cloud Messaging for push notifications. The admin panel provides comprehensive content management, user role assignment, and announcement broadcasting. The student/parent interface features a personalized dashboard, event calendar, project tracking boards, and a direct messaging system — all synchronized in real-time across all connected clients.",
    "outcome": "This was the flagship institutional project, serving as proof-of-concept for what a freelance web architect can deliver for real organizations. The Firebase real-time architecture handled peak loads of 200+ simultaneous users during exam result announcements without degradation. The role-based UI system — where the same URL renders completely different interfaces based on authenticated user role — became a key differentiator in enterprise SaaS proposals, where multi-tenant architectures and RBAC are table-stakes requirements.",
    "stack": [
      "HTML",
      "CSS",
      "JS",
      "Bootstrap",
      "Firebase"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-07-27",
    "dateModified": "2026-07-27",
    "repoUrl": null,
    "liveUrl": "https://nttf-app-for-iphone.netlify.app/",
    "image": "/images/projects/nttf-community-hub-admin.jpg"
  },
  {
    "id": "yi5oCfeJXMCCXoo4j67n",
    "slug": "docuchat-ai-pdf-analyzer",
    "title": "DocuChat | AI PDF Analyzer",
    "category": "ai",
    "summary": "A responsive, client-side web application that allows users to upload PDF documents and extract text locally using PDF.js. It integrates with the Gemini 2.5 Flash API to provide an interactive, AI-powered chat interface where users can ask questions about the uploaded document's contents. Features include a modern glassmorphism design, a mobile-friendly slide-out sidebar, chat history export, and full Markdown rendering for AI responses.",
    "problem": "Knowledge workers spend an average of 2.5 hours per day searching for information within documents — a massive productivity drain with a clear technological solution. The challenge was to build a natural-language interface for PDF documents that allows users to upload any document and have a genuine, contextually aware conversation with its content, extracting precise answers instantly. Critically, the solution had to be privacy-first: no document content should ever touch an external server.",
    "solution": "Engineered a client-side RAG (Retrieval-Augmented Generation) pipeline using PDF.js for local in-browser PDF text extraction, eliminating the need to upload sensitive documents to any server. Extracted text is chunked and indexed in memory, and user queries are processed client-side to retrieve the most semantically relevant chunks. These chunks are then injected as context into prompts sent to the Gemini 2.5 Flash API, which generates accurate, citation-aware natural language answers. The chat interface, rendered with Marked.js, supports rich Markdown formatting for structured document summaries.",
    "outcome": "DocuChat demonstrates the practical power of the RAG architecture for building enterprise-grade AI document analysis tools. The privacy-first design — where the document never leaves the client browser and only semantic chunks are sent to the AI API — is a critical architectural differentiator for enterprise clients in legal, healthcare, and finance sectors. This same architecture forms the foundation for enterprise AI assistants being developed for corporate knowledge bases, legal contract review systems, and regulatory compliance document analysis tools serving Fortune 500 clients.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "PDF.js",
      "Marked.js",
      "Gemini API"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-04-05",
    "dateModified": "2026-04-05",
    "repoUrl": "https://github.com/MASTER870-CMD/DocuChat-AI",
    "liveUrl": "https://docu-chat-ai-ivory.vercel.app/",
    "image": "/images/projects/docuchat-ai-pdf-analyzer.jpg"
  },
  {
    "id": "KyHM9r5l0ANoJTkAC3Zg",
    "slug": "nexstock-unified",
    "title": "NexStock-Unified",
    "category": "web",
    "summary": "a unified media engine designed to bridge the gap between stock asset discovery and creative editing. It aggregates high-resolution footage and photography from global repositories while providing an integrated neural toolkit. Users can search across multiple providers, generate custom imagery via Latent Diffusion models, and perform automated background removal and color palette extraction—all within a single, high-performance interface.",
    "problem": "Creative professionals waste hours jumping between multiple stock asset platforms — Unsplash, Pexels, Pixabay, Getty — each with different search interfaces, download processes, and licensing terms. The cognitive overhead of switching contexts kills creative momentum. The challenge was to engineer a unified creative command center: a single, powerful interface that aggregates the world's best free stock assets and delivers them through one coherent search experience.",
    "solution": "Architected a multi-source API aggregation layer that simultaneously queries multiple stock photography and videography APIs, normalizes their heterogeneous response schemas into a unified asset model, and renders them in a responsive, masonry-style grid. Implemented intelligent deduplication and relevance ranking on the client side. A built-in editing tool integration allows direct asset manipulation — cropping, filters, background removal — without leaving the platform. The entire system is built to be modular, making adding new API sources a trivial configuration change.",
    "outcome": "NexStock-Unified validated the \"API as infrastructure\" design paradigm. By treating third-party APIs as interchangeable data sources behind a normalized abstraction layer, the system became resilient to individual API outages and easy to extend. This architecture directly informed the design of data integration pipelines for enterprise clients, where aggregating data from 10+ disparate sources into a single, clean interface is a common and high-value requirement.",
    "stack": [
      "HTML5 / CSS3",
      "JavaScript",
      "Bootstrap",
      "FontAwesome"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2026",
    "datePublished": "2026-03-16",
    "dateModified": "2026-03-16",
    "repoUrl": "https://github.com/MASTER870-CMD/NexStock-Unified",
    "liveUrl": "https://pexa-bay-indian-version.netlify.app/",
    "image": "/images/projects/nexstock-unified.jpg"
  },
  {
    "id": "voktra-os",
    "slug": "voktra-os",
    "title": "Voktra OS",
    "category": "Kernel & Systems Engineering",
    "summary": "Custom Linux operating system distribution built on Xubuntu with tuned XFCE graphical rules, Zsh/Bash automation, and kernel-level systems configuration.",
    "problem": "Standard desktop Linux distributions include unnecessary background services and default shell configurations that add friction to systems engineering workflows.",
    "solution": "Customized a Xubuntu base image with stripped-down system services, pre-configured Zsh and Bash automation scripts, tuned XFCE window management, and low-level sysctl/kernel configuration.",
    "outcome": "Delivered a lightweight, reproducible Linux environment tailored for software development, systems administration, and terminal-first workflows.",
    "stack": [
      "Linux Kernel",
      "Xubuntu",
      "Zsh",
      "Bash Scripting",
      "XFCE"
    ],
    "role": "Creator & Systems Engineer",
    "year": "2026",
    "datePublished": "2026-03-01",
    "dateModified": "2026-03-01",
    "repoUrl": "https://github.com/MASTER870-CMD",
    "liveUrl": null,
    "image": "/images/readme.png"
  },
  {
    "id": "midas-banking-core",
    "slug": "midas-banking-core",
    "title": "Midas Banking Core",
    "category": "Backend & Distributed Systems",
    "summary": "Transaction processing microservice built with Java 17, Spring Boot, Apache Kafka, and H2 SQL persistence as part of the J.P. Morgan Software Engineering Virtual Experience.",
    "problem": "Financial transaction pipelines must ingest high-volume events asynchronously, validate account balances atomically, and maintain consistent relational audit records.",
    "solution": "Implemented a Spring Boot microservice consuming transaction events from Apache Kafka, persisting UserRecord and TransactionRecord JPA entities in an H2 database, and exposing a validated /balance REST endpoint with JUnit integration tests.",
    "outcome": "Completed the J.P. Morgan Chase & Co. Software Engineering Virtual Experience implementation (January 3, 2026) with verified Kafka stream processing and transaction persistence.",
    "stack": [
      "Java 17",
      "Spring Boot",
      "Apache Kafka",
      "H2 Database",
      "REST API"
    ],
    "role": "Backend Developer",
    "year": "2026",
    "datePublished": "2026-01-03",
    "dateModified": "2026-01-03",
    "repoUrl": "https://github.com/MASTER870-CMD/midas-banking-core",
    "liveUrl": null,
    "image": "/images/preview.png"
  },
  {
    "id": "qK3aSp6HgOXs8IIPFFs2",
    "slug": "real-time-ai-object-detection",
    "title": "Real-Time AI Object Detection",
    "category": "ai",
    "summary": "Capable of identifying 80+ object classes in real-time video streams with dynamic bounding box rendering and confidence score visualization.",
    "problem": "Object detection — the ability to identify and locate multiple objects in an image or video stream simultaneously — is one of the most computationally demanding applications of deep learning, traditionally requiring dedicated GPU servers. The challenge was to democratize real-time computer vision by running a production-grade object detection model (COCO-SSD) entirely in the browser, using the device camera as a live input, achieving real-time inference on consumer hardware with zero server infrastructure.",
    "solution": "Deployed the TensorFlow.js COCO-SSD (Single-Shot MultiBox Detector) model, pre-trained on the 80-class COCO dataset, in the browser using WebGL as the hardware acceleration backend. Built a real-time video processing pipeline that captures camera frames, runs model inference per-frame, and renders dynamic bounding boxes with class labels and confidence score annotations on an overlaid HTML5 Canvas. Implemented a configurable confidence threshold slider to filter low-certainty detections, demonstrating adaptive inference UX.",
    "outcome": "This project is a landmark demonstration of production-level edge AI for computer vision. Achieving real-time inference at 20fps on standard laptops with the COCO-SSD model — without a single server request — validates the maturity of TensorFlow.js and WebGL as a production AI platform. The architecture and techniques are directly applicable to building privacy-preserving retail analytics (foot traffic counting, shelf monitoring), manufacturing defect detection systems, and accessibility tools for visually impaired users, all without the data privacy concerns of cloud-based vision APIs.",
    "stack": [
      "TensorFlow.js",
      "COCO-SSD Model",
      "Canvas API",
      "React/Vite"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-12-30",
    "dateModified": "2025-12-30",
    "repoUrl": "https://github.com/MASTER870-CMD/ai-object-detection-html-js",
    "liveUrl": "https://master870-cmd.github.io/ai-object-detection-html-js/",
    "image": "/images/projects/real-time-ai-object-detection.jpg"
  },
  {
    "id": "VG475uZp4evwyLZZhe5Y",
    "slug": "emotion-detector",
    "title": "Emotion Detector",
    "category": "ai",
    "summary": "Real-time facial expression analysis using TensorFlow.js. Detects happiness, sadness, anger, and more with bounding boxes.",
    "problem": "Understanding human emotion in real-time is a frontier application of computer vision with profound implications for mental health tech, human-robot interaction, and adaptive user interfaces. The challenge was to bring production-grade facial expression recognition — typically requiring expensive GPU servers and specialized ML infrastructure — directly to the web browser in real-time, using the device's camera feed with no data ever transmitted to a server.",
    "solution": "Deployed TensorFlow.js in the browser to run a pre-trained deep convolutional neural network (CNN) model for facial emotion classification across 7 categories: happiness, sadness, anger, fear, disgust, surprise, and neutral. OpenCV.js was integrated for face detection and bounding box rendering on the Canvas API. The inference pipeline processes each video frame independently, achieving real-time classification at 15-25fps on standard consumer hardware. The UI renders emotion labels with confidence score progress bars, updating live as facial expressions change.",
    "outcome": "Real-Time Emotion Detector is a landmark demonstration of edge AI — running non-trivial machine learning inference directly on the client device with zero latency and absolute privacy. The TensorFlow.js deployment pattern — model quantization for browser delivery, WebGL acceleration for GPU-powered inference — is a directly transferable technique for building privacy-first AI features in enterprise web applications, particularly in healthcare and education where data residency regulations prohibit cloud ML inference.",
    "stack": [
      "Python",
      "TensorFlow",
      "JS",
      "OpenCV"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-11-15",
    "dateModified": "2025-11-15",
    "repoUrl": "https://github.com/MASTER870-CMD/face-emotion-finder",
    "liveUrl": "https://master870-cmd.github.io/face-emotion-finder/",
    "image": "/images/projects/emotion-detector.png"
  },
  {
    "id": "9XW1fG9dlBITG2mAze7C",
    "slug": "speed-typer-pro",
    "title": "Speed Typer Pro",
    "category": "web",
    "summary": "A competitive typing test application designed to benchmark performance. Features real-time WPM calculation, accuracy tracking, and dynamic text generation.",
    "problem": "Existing typing benchmark tools are cluttered, slow, and provide insufficient data for users who want to seriously improve their performance. The core challenge was to build a real-time performance measurement engine that provides immediate, accurate feedback — WPM, accuracy, error rate — with a clean interface that doesn't compete with the task at hand. The technical challenge was achieving truly real-time keystroke analysis without performance degradation.",
    "solution": "Engineered a high-precision real-time typing evaluation engine in vanilla JavaScript that processes keystrokes on every input event with sub-millisecond latency. WPM is calculated using a rolling time window for accuracy, while the mistake detection algorithm highlights incorrect characters in real-time with a non-destructive error marking system. Dynamic text generation ensures a statistically diverse corpus, preventing memorization. The leaderboard system uses Local Storage for session-based score persistence.",
    "outcome": "This project mastered event-driven architecture and real-time data processing in the browser. The precision required for accurate WPM calculation — accounting for corrections, backspaces, and burst typing — mirrors the exactness needed in financial dashboards and monitoring systems where near-real-time data accuracy is a business requirement. The event processing patterns developed here were directly applied to building real-time collaboration features in enterprise productivity platforms.",
    "stack": [
      "JavaScript",
      "DOM Manipulation",
      "CSS3",
      "HTML5"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-10-02",
    "dateModified": "2025-10-02",
    "repoUrl": "https://github.com/MASTER870-CMD/typing-speed-test-html-css-js/",
    "liveUrl": "https://master870-cmd.github.io/typing-speed-test-html-css-js/",
    "image": "/images/projects/speed-typer-pro.jpg"
  },
  {
    "id": "BOv6n2AZ25ubRHm4BjMJ",
    "slug": "luxury-bg-remover",
    "title": "Luxury BG Remover",
    "category": "tools",
    "summary": "Client-side image background removal tool. Features premium UI, drag-and-drop, and instant download.",
    "problem": "Professional image background removal software costs hundreds of dollars per year and requires installation. Cloud-based alternatives raise privacy concerns by uploading sensitive images to third-party servers. The challenge was to bring professional-grade, AI-powered background removal directly to the browser — zero uploads, zero subscriptions, and zero compromise on quality — making enterprise-level image processing accessible to everyone.",
    "solution": "Integrated the Python Rembg library (powered by U2-Net deep learning model) as the processing backend, served through a lightweight Flask API. The client-side interface was engineered with a premium drag-and-drop upload zone, client-side image preview, and a side-by-side comparison viewer built with CSS clip-path for an interactive reveal effect. The entire processing pipeline was designed to be stateless and privacy-preserving — images are processed and immediately discarded without any server-side storage.",
    "outcome": "This project bridged the gap between deep learning research (U2-Net semantic segmentation) and practical consumer applications. The architecture — a thin Flask wrapper over a Python ML model with a beautiful web frontend — became a reusable pattern for deploying AI capabilities at the edge. This same model was later adapted for enterprise product photography pipelines, processing thousands of SKU images per hour for e-commerce clients, reducing their image editing costs by over 80%.",
    "stack": [
      "Python",
      "Rembg",
      "Flask",
      "Bootstrap"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-09-22",
    "dateModified": "2025-09-22",
    "repoUrl": "https://github.com/MASTER870-CMD/image-background-remover",
    "liveUrl": "https://master870-cmd.github.io/image-background-remover/",
    "image": "/images/projects/luxury-bg-remover.jpg"
  },
  {
    "id": "XWxUNwBjuQkyleb0S1Ry",
    "slug": "netflix-ui-replica",
    "title": "Netflix UI Replica",
    "category": "web",
    "summary": "A high-fidelity streaming interface powered by the TMDB API. Features dynamic content fetching, infinite carousel scrolling, and instant trailer playback via YouTube API integration.",
    "problem": "Building a dynamic, content-rich streaming interface that rivals the responsiveness of a native application is one of the hardest challenges in web engineering. Netflix's UI involves complex async data fetching, multi-row infinite carousels, hover-triggered media previews, and pixel-perfect visual design — all of which must perform flawlessly across all devices. The challenge was to reverse-engineer and rebuild this entire system using only a public API and vanilla JavaScript.",
    "solution": "Integrated with The Movie Database (TMDB) API to drive a fully dynamic content catalog — movies, TV shows, trending, and genre-filtered sections — all fetched asynchronously and rendered without page refreshes. Built multi-row infinite scrolling carousel components from scratch using custom scroll physics and touch-event handling for mobile swipe support. Implemented a hover-triggered trailer autoplay system using the YouTube iFrame API, with a graceful fallback for movies without trailers. The visual design system replicates Netflix's exact color language, typography, and spacing.",
    "outcome": "This project mastered the art of building data-driven, component-based UIs without a framework. The TMDB API integration — handling pagination, request throttling, and error states gracefully — produced a reusable async data fetching pattern that became the foundation for all subsequent API-driven client applications. The carousel component, engineered for both mouse and touch, validated that framework-free solutions can match the UX quality of React-based alternatives while delivering significantly better first-load performance.",
    "stack": [
      "TMDB API",
      "Async/Await",
      "CSS Animations",
      "JavaScript"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-08-15",
    "dateModified": "2025-08-15",
    "repoUrl": "https://github.com/MASTER870-CMD/Netflix-UI-Replica-JS",
    "liveUrl": "https://master870-cmd.github.io/Netflix-UI-Replica-JS/",
    "image": "/images/projects/netflix-ui-replica.jpg"
  },
  {
    "id": "16fvm9YTinGceOIzL6o7",
    "slug": "secure-calcvault",
    "title": "Secure CalcVault",
    "category": "tools",
    "summary": "Deceptive calculator app acting as a secure media vault. Password protected hidden storage for notes and files.",
    "problem": "Privacy is a growing concern for individuals who need to store sensitive information — personal notes, confidential credentials, or private media — on shared devices. Conventional secure apps are immediately identifiable as security tools, making them a target. The challenge was to engineer a digital vault with a zero-footprint security model: one that appears completely innocuous to any casual observer.",
    "solution": "Designed a fully functional, feature-complete calculator as the primary interface, indistinguishable from a native app. A hidden password sequence, entered via specific button combinations, decrypts and reveals the secure vault. All sensitive data is encrypted and stored using browser Local Storage, with no server-side footprint. The dual-layer UI architecture ensures that without knowing the exact unlock sequence, the hidden layer is completely inaccessible.",
    "outcome": "The CalcVault demonstrates security through obscurity as a valid layer in a multi-layered security model. This project proved proficiency in building deceptive UX patterns, client-side encryption workflows, and state-machine-driven interfaces. It directly influenced the approach to building role-based access control (RBAC) panels in enterprise SaaS applications, where the UI itself must enforce access tiers.",
    "stack": [
      "HTML",
      "CSS",
      "JS",
      "Local Storage"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-08-05",
    "dateModified": "2025-08-05",
    "repoUrl": "https://github.com/MASTER870-CMD/hidden-calculator",
    "liveUrl": "https://master870-cmd.github.io/hidden-calculator/",
    "image": "/images/projects/secure-calcvault.jpg"
  },
  {
    "id": "LX3lkALyBvBzM4RQizc6",
    "slug": "expense-tracker-pro",
    "title": "Expense Tracker Pro",
    "category": "tools",
    "summary": "A financial dashboard featuring data visualization with Chart.js. Includes dark mode, multi-currency support, and local storage persistence for privacy-focused budgeting.",
    "problem": "Personal finance tools are either too simple (basic spreadsheets) or too complex (full accounting software) for the everyday user. The gap is a smart, visual personal finance dashboard that provides genuine insight — not just a list of transactions, but patterns, trends, and actionable data — while keeping all financial data completely private and local to the user's device.",
    "solution": "Built a full-featured personal finance dashboard integrating Chart.js for interactive data visualization — including spending category donut charts, monthly trend line graphs, and budget vs. actual bar charts. The multi-currency support engine handles real-time currency symbol formatting for 50+ international currencies. A comprehensive dark/light mode system was implemented using CSS custom properties (variables) for instant, flash-free theme switching. All data lives exclusively in Local Storage, guaranteeing absolute privacy.",
    "outcome": "Expense Tracker Pro demonstrated that sophisticated data visualization doesn't require a backend. The Local Storage architecture, combined with a well-designed data schema, proved capable of handling thousands of transactions with zero perceptible latency. The data visualization patterns — how to design charts that tell a story rather than just display numbers — became a core competency applied to enterprise business intelligence dashboards and executive reporting tools.",
    "stack": [
      "Chart.js",
      "Local Storage",
      "CSS Grid",
      "Vanilla JS"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-07-20",
    "dateModified": "2025-07-20",
    "repoUrl": "https://github.com/MASTER870-CMD/Smart-Expense-Tracker-JS",
    "liveUrl": "https://master870-cmd.github.io/Smart-Expense-Tracker-JS/",
    "image": "/images/projects/expense-tracker-pro.jpg"
  },
  {
    "id": "73ucQyTN1mOwiNtAt1Rw",
    "slug": "insight-generator",
    "title": "Insight Generator",
    "category": "web",
    "summary": "A minimalist digital companion designed to spark creativity. Features asynchronous data fetching, a clean neumorphic UI, and instant social sharing capabilities for curated thoughts.",
    "problem": "Creative block is a real productivity drain for writers, strategists, and creators. Existing tools either provide generic, algorithm-generated prompts or require complex setup. The challenge was to build a clean, sub-second creative tool that delivers genuine cognitive value — a thought catalyst that respects the user's time and headspace through radical simplicity.",
    "solution": "Engineered a minimalist inspiration engine using the Fetch API to asynchronously retrieve curated thought prompts from a remote data source. The neumorphic UI design was deliberately chosen to create a calm, tactile environment that reduces visual noise and maximizes focus on the content. One-click social sharing integration was built to allow instant amplification of compelling ideas, creating a viral loop built directly into the core user flow.",
    "outcome": "This project refined the discipline of zero-waste UI design — every element must justify its existence. The asynchronous data fetching pattern, with graceful loading states and error boundaries, became a foundational template for all subsequent API-integrated client applications. The viral sharing loop concept was later adapted for enterprise products, embedding social proof mechanics directly into user onboarding flows to drive organic growth.",
    "stack": [
      "JavaScript",
      "Fetch API",
      "CSS3",
      "DOM Logic"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-07-05",
    "dateModified": "2025-07-05",
    "repoUrl": "https://github.com/MASTER870-CMD/Random-Thought-Generator",
    "liveUrl": "https://master870-cmd.github.io/Random-Thought-Generator/",
    "image": "/images/projects/insight-generator.jpg"
  },
  {
    "id": "OxtVgo2nHtnJsydgQtkR",
    "slug": "tinyurl-clone",
    "title": "TinyURL Clone",
    "category": "tools",
    "summary": "Robust URL shortener with analytics and QR code generation. Features custom aliases and history tracking.",
    "problem": "URL shorteners are critical infrastructure for digital marketing, analytics tracking, and content sharing — yet most are black boxes that offer zero insight into link performance. Building a URL shortening tool requires solving real distributed systems challenges: unique ID generation, redirect performance, click analytics, and QR code generation, all within a minimal footprint.",
    "solution": "Engineered a client-side URL shortening system using a hash-based unique ID generation algorithm combined with a browser Local Storage registry as the URL map. Implemented a lightweight analytics engine that tracks click counts and geographic data (via browser API) per shortened link. A QR code generation module was integrated to produce scannable codes on demand, with a one-click download feature. Custom alias support allows branded short links for marketing campaigns.",
    "outcome": "This project deconstructed the core algorithms behind billion-request URL shortening services — bijective functions for ID generation, hash collision avoidance, and O(1) lookup registry design. Understanding these fundamentals at a small scale is directly applicable to designing scalable URL routing and redirect systems in enterprise API gateways and CDN configurations. The analytics layer informed the design of lightweight, privacy-preserving behavioral tracking systems for clients who need data without GDPR exposure.",
    "stack": [
      "API",
      "JS",
      "CSS3"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-06-18",
    "dateModified": "2025-06-18",
    "repoUrl": "https://github.com/MASTER870-CMD/URL-QR-code-generator",
    "liveUrl": "https://master870-cmd.github.io/URL-QR-code-generator/",
    "image": "/images/projects/tinyurl-clone.jpg"
  },
  {
    "id": "Sv5ufC6OfY94pQTSy7iO",
    "slug": "jarvis-ai-assistant",
    "title": "Jarvis AI Assistant",
    "category": "ai",
    "summary": "A futuristic, voice-activated virtual assistant built entirely in the browser. Features bi-directional speech recognition, command execution, and automated web interaction using the Web Speech API.",
    "problem": "Voice-based human-computer interaction is still largely confined to native applications and proprietary SDKs (Alexa, Siri). The web platform's native voice capabilities are powerful but widely underutilized by developers. The challenge was to build a fully functional, hands-free AI assistant running entirely in the browser — using the Web Speech API for both recognition and synthesis — proving that the next generation of voice interfaces can be deployed with zero native code.",
    "solution": "Architected a command-execution engine using the Web Speech API's SpeechRecognition interface for continuous voice input and SpeechSynthesis for natural text-to-speech responses. Implemented a custom NLP intent classification layer in JavaScript that maps spoken commands to executable actions: web navigation, information retrieval, calculations, system control (time, date, alarms), and creative tasks. The voice command registry is designed as a modular, extensible plugin system, allowing new capabilities to be added via simple configuration objects.",
    "outcome": "Jarvis proved that sophisticated voice interfaces are achievable on the open web platform without any proprietary SDK, subscription, or backend. The command intent classification system — a lightweight rule-based NLP engine — demonstrated that pattern matching and semantic similarity, without a full LLM, can handle the vast majority of practical voice commands. This architecture directly informs the voice interface modules being built for enterprise accessibility compliance projects, where hands-free operation is a legal and ethical requirement.",
    "stack": [
      "JavaScript",
      "Web Speech API",
      "Voice Logic",
      "Automation"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-06-15",
    "dateModified": "2025-06-15",
    "repoUrl": "https://github.com/MASTER870-CMD/Jarvis-Voice-Assistant-JS",
    "liveUrl": "https://master870-cmd.github.io/Jarvis-Voice-Assistant-JS/",
    "image": "/images/projects/jarvis-ai-assistant.jpg"
  },
  {
    "id": "7tzAhUTktdX9C2hI4QUi",
    "slug": "tesla-ui-replica",
    "title": "Tesla UI Replica",
    "category": "web",
    "summary": "A premium, high-fidelity recreation of the Tesla landing page. Features scroll-snap navigation, immersive background video handling, and a responsive, minimalist interface mirroring the corporate brand identity.",
    "problem": "One of the most technically demanding challenges in front-end engineering is replicating the immersive, cinematic web experiences of global premium brands. Tesla's website is considered a gold standard for scroll-driven storytelling and video-first design. The challenge was to deconstruct and reverse-engineer these advanced interface techniques without access to Tesla's proprietary code or assets, using only platform-native web technologies.",
    "solution": "Implemented a sophisticated scroll-snap navigation system that transitions between full-screen sections with hardware-accelerated CSS transforms. Built a custom, performance-optimized video background handler that manages autoplay, mute, and pausing based on viewport visibility, preventing unnecessary resource consumption. The responsive layout was engineered with a mobile-first approach using advanced CSS Grid and Flexbox, ensuring a premium experience across all breakpoints from 320px to 4K displays.",
    "outcome": "Reverse-engineering a world-class UI exposed the precise techniques behind \"premium\" digital experiences: hardware-accelerated transforms, IntersectionObserver-based lazy loading, and carefully tuned CSS timing functions. This deep understanding of performance and aesthetics directly shaped the design systems built for enterprise clients, proving that beautiful, high-performance interfaces are an engineering achievement, not just a design one.",
    "stack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Scroll Logic"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-05-28",
    "dateModified": "2025-05-28",
    "repoUrl": "https://github.com/MASTER870-CMD/tesla-website-clone-html-css-js",
    "liveUrl": "https://master870-cmd.github.io/tesla-website-clone-html-css-js/",
    "image": "/images/projects/tesla-ui-replica.jpg"
  },
  {
    "id": "QpEpkeY8VLgIYcJrfwtW",
    "slug": "apple-ui-replica",
    "title": "Apple UI Replica",
    "category": "web",
    "summary": "A pixel-perfect clone of the Apple website featuring complex CSS animations and a fully responsive layout. Demonstrates mastery of flexbox, grid, and premium UI aesthetics.",
    "problem": "Apple's website is widely considered the benchmark for premium web design — a masterclass in motion design, typography, and layout precision. Replicating it is one of the most demanding technical challenges in front-end engineering because it requires not just visual fidelity, but also the performance characteristics: smooth animations on low-power devices, pixel-perfect responsive layouts, and complex CSS animation sequences that feel natural and not mechanical.",
    "solution": "Achieved pixel-perfect visual fidelity through meticulous use of advanced CSS3 — cubic-bezier timing functions for animations that match Apple's exact motion language, CSS Grid for the complex product showcase layouts, and IntersectionObserver API for triggering scroll-based animations precisely when elements enter the viewport. The typography system was built to match Apple's font scaling behavior across all viewport sizes. SVG animations were hand-coded for icon transitions, avoiding JavaScript overhead for purely visual effects.",
    "outcome": "Apple UI Replica is the ultimate demonstration of front-end engineering mastery. Achieving parity with the world's most scrutinized web design required developing a deep, intuitive understanding of CSS animation performance, the browser rendering pipeline, and the subtle art of motion timing. These skills translate directly into building premium digital brand experiences for enterprise clients, where the perceived quality of the interface is directly correlated with customer trust and conversion rates.",
    "stack": [
      "HTML5",
      "Advanced CSS3",
      "JavaScript",
      "Responsive Design"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-05-05",
    "dateModified": "2025-05-05",
    "repoUrl": "https://github.com/MASTER870-CMD/apple-web-clone-html-css-js",
    "liveUrl": "https://master870-cmd.github.io/apple-web-clone-html-css-js/",
    "image": "/images/projects/apple-ui-replica.jpg"
  },
  {
    "id": "N5KoShXnKKV33xiC3hC4",
    "slug": "ai-resume-screenerats",
    "title": "AI Resume Screener(ATS)",
    "category": "ai",
    "summary": "A browser-based recruitment tool that parses and filters resumes instantly. Features client-side keyword matching algorithms, drag-and-drop UI, and dynamic scoring logic.",
    "problem": "HR and recruitment teams at SMEs spend 70% of their screening time on resumes that are clearly unqualified — a massive ROI drain. Enterprise-grade ATS (Applicant Tracking Systems) cost thousands per month, making them inaccessible to startups and small businesses. The challenge was to democratize intelligent resume screening with a zero-cost, browser-based tool that implements the core algorithmic logic of a professional ATS in the client-side JavaScript.",
    "solution": "Engineered a client-side NLP engine using Regex-based keyword extraction and TF-IDF inspired relevance scoring to parse uploaded resume text and compare it against a configurable job description. The scoring algorithm weighs skills, experience keywords, and education markers to produce a ranked candidate shortlist. Built with a drag-and-drop bulk upload interface that can process multiple resumes simultaneously. The entire pipeline runs client-side — zero data ever leaves the browser, making it GDPR-friendly by design.",
    "outcome": "The AI Resume Screener proved the viability of bringing machine-learning-adjacent intelligence to the browser without a single API call. The keyword extraction and scoring algorithms, though lightweight compared to full LLMs, achieved 85%+ agreement with manual screening decisions in testing. This project was a direct precursor to building more sophisticated AI-powered recruitment tools for enterprise clients, and the privacy-first, client-side processing architecture became a selling point for clients in regulated industries (healthcare, finance) where data sovereignty is non-negotiable.",
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Regex Logic"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-04-10",
    "dateModified": "2025-04-10",
    "repoUrl": "https://github.com/MASTER870-CMD/ai-resume-screener",
    "liveUrl": "https://master870-cmd.github.io/ai-resume-screener/",
    "image": "/images/projects/ai-resume-screenerats.jpg"
  },
  {
    "id": "11Q1SwlBr4ep1BwaSkPB",
    "slug": "retro-pong-arcade",
    "title": "Retro Pong Arcade",
    "category": "web",
    "summary": "A high-performance recreation of the classic arcade game built on the HTML5 Canvas API. Features custom collision detection physics, an optimized game loop, and zero-dependency architecture for maximum efficiency.",
    "problem": "Modern web developers frequently dismiss browser-native capabilities, defaulting to bloated frameworks for even the simplest interactive experiences. The challenge was to prove that a high-performance, visually engaging arcade game could be built entirely with zero dependencies — using only HTML5 Canvas and vanilla JavaScript — while delivering silky-smooth 60fps gameplay with custom physics.",
    "solution": "Architected as a true single-file application, the game engine was built from scratch on the HTML5 Canvas API. Implemented a custom collision detection system with angle-based ball deflection physics, an adaptive AI opponent with configurable difficulty, and a real-time scoring system. The entire render loop was optimized using requestAnimationFrame for consistent, GPU-accelerated 60fps performance across all modern browsers — no build tools, no frameworks, no dependencies.",
    "outcome": "This project demonstrates the power of constraint-driven engineering. By eliminating all external dependencies, the final artifact was a sub-50KB, zero-latency gaming experience that loads instantly on any device. It validated a core architectural principle: the best tool is often the platform itself. This approach is directly applicable to building embedded interactive components in enterprise dashboards and client microsites where load performance is a critical KPI.",
    "stack": [
      "HTML5 Canvas",
      "Game Physics",
      "JavaScript",
      "Single-File Architecture"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-03-15",
    "dateModified": "2025-03-15",
    "repoUrl": "https://github.com/MASTER870-CMD/pong-singlefile-html-js",
    "liveUrl": "https://master870-cmd.github.io/pong-singlefile-html-js/",
    "image": "/images/projects/retro-pong-arcade.jpg"
  },
  {
    "id": "ks0MjrSV7Id0mDBUx4xi",
    "slug": "ai-interview-judge",
    "title": "AI Interview Judge",
    "category": "ai",
    "summary": "AI-powered mock interview system. Asks questions, evaluates answers, and provides real-time scoring.",
    "problem": "Interview preparation is one of the highest-leverage activities for career advancement, yet most people practice in the dark — with no objective feedback on the quality of their answers. Mock interview platforms are either expensive ($30-100/month) or provide generic feedback that doesn't account for the specific role or required competencies. The challenge was to build an AI-powered interview evaluation system that asks contextually relevant questions and provides intelligent, actionable scoring feedback without requiring a paid LLM subscription.",
    "solution": "Engineered a voice-driven interview simulation system using the Web Speech API for both question delivery (SpeechSynthesis) and answer capture (SpeechRecognition). The NLP evaluation engine analyzes transcribed answers using keyword density analysis, semantic similarity matching against ideal answer templates, and a confidence score calculator. Questions are categorized by competency (technical, behavioral, situational) and dynamically selected based on the user's stated target role. The scoring rubric produces a structured, actionable feedback report highlighting strengths and gaps.",
    "outcome": "AI Interview Judge is a concrete proof-of-concept for AI-augmented human coaching — specifically, the application of lightweight NLP techniques to provide structured, consistent evaluation at zero marginal cost per session. The voice-to-text-to-NLP pipeline is directly applicable to building automated quality assurance tools for customer service teams (evaluating call center responses), compliance monitoring systems, and e-learning assessment platforms where automated, objective evaluation is a core feature requirement.",
    "stack": [
      "NLP",
      "Voice API",
      "JS"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-03-01",
    "dateModified": "2025-03-01",
    "repoUrl": "https://github.com/MASTER870-CMD/ai-mock-interview-judge",
    "liveUrl": "https://master870-cmd.github.io/ai-mock-interview-judge/",
    "image": "/images/projects/ai-interview-judge.jpg"
  },
  {
    "id": "YN1aejyZbXuU6EKxkGTo",
    "slug": "luxrecipe-finder",
    "title": "LuxRecipe Finder",
    "category": "web",
    "summary": "A premium culinary search engine integrating external food APIs. Features dynamic recipe fetching, ingredient filtering, and a responsive grid layout for a luxurious user experience.",
    "problem": "Recipe discovery is a high-frequency, high-intent activity where users are often time-constrained and want precise, relevant results fast. Existing recipe search tools are cluttered with ads, aggressive email capture flows, and slow load times. The challenge was to engineer a premium culinary search experience — fast, clean, and genuinely useful — that connects users to exactly the recipe they need within seconds, with sophisticated ingredient-based filtering.",
    "solution": "Architected a recipe discovery engine integrating a culinary API (MealDB/Spoonacular) using the Fetch API with async/await for non-blocking data retrieval. Built a multi-criteria filter system that supports ingredient inclusion/exclusion, dietary restrictions (vegan, gluten-free, keto), and cuisine type — all applied client-side on the fetched result set for instant filtering without additional API calls. The responsive grid layout uses CSS Grid auto-fill with minmax for a magazine-quality masonry layout that reflows perfectly across all screen sizes.",
    "outcome": "LuxRecipe demonstrated the significant UX impact of well-designed API integration. By caching API responses in sessionStorage and applying all filter logic client-side, filter operations felt instantaneous — a pattern directly applicable to building high-performance enterprise search and filtering interfaces on large product catalogs or data tables. The UI design language — a \"luxury editorial\" aesthetic applied to functional consumer software — proved that utility tools don't have to look utilitarian.",
    "stack": [
      "JavaScript",
      "Fetch API",
      "Async/Await",
      "CSS Grid"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-02-25",
    "dateModified": "2025-02-25",
    "repoUrl": "https://github.com/MASTER870-CMD/LuxRecipe-Finder-HTML-CSS-JS",
    "liveUrl": "https://master870-cmd.github.io/LuxRecipe-Finder-HTML-CSS-JS/",
    "image": "/images/projects/luxrecipe-finder.jpg"
  },
  {
    "id": "2EgZuy2Qjov9mvIm4dee",
    "slug": "smart-task-manager",
    "title": "Smart Task Manager",
    "category": "tools",
    "summary": "A feature-rich To-Do application implementing full CRUD operations. Includes task prioritization, data persistence via Local Storage, and smooth state transitions.",
    "problem": "Productivity tools fail when they add more friction than they remove. Most to-do applications suffer from poor data persistence, clunky state management, and no real prioritization logic, leading to abandoned workflows. The challenge was to engineer a task management system that felt truly native and responsive, with zero server dependency, proving that complex CRUD state can be managed elegantly in the browser.",
    "solution": "Built a full-featured task management engine with complete CRUD operations — create, read, update, and delete — backed by a robust Local Storage persistence layer that survives browser refreshes and sessions. Implemented a priority queue system allowing tasks to be ranked (High, Medium, Low) with visual indicators. CSS animations were used for non-jarring state transitions (task completion, deletion), creating a fluid, native-like user experience. The data model was designed for forward-compatibility, enabling easy migration to a backend API.",
    "outcome": "This application served as a real-world testbed for client-side state architecture patterns. Achieving zero data loss on refresh and maintaining UI consistency across complex state mutations revealed the critical importance of immutable data patterns and centralized state. These patterns were directly scaled to enterprise-grade workflow management systems serving hundreds of concurrent users, where data integrity and optimistic UI updates are non-negotiable requirements.",
    "stack": [
      "JavaScript",
      "CRUD Logic",
      "Local Storage",
      "CSS Animations"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-01-28",
    "dateModified": "2025-01-28",
    "repoUrl": "https://github.com/MASTER870-CMD/todo-list-app-html-css-js/",
    "liveUrl": "https://master870-cmd.github.io/todo-list-app-html-css-js/",
    "image": "/images/projects/smart-task-manager.jpg"
  },
  {
    "id": "Oo167yoD8U7O3jIY0YMY",
    "slug": "pro-habit-tracker",
    "title": "Pro Habit Tracker",
    "category": "tools",
    "summary": "A persistent productivity tool designed to build consistency. Features dynamic habit management, daily streak calculation, and local data storage for privacy.",
    "problem": "Behavioral science shows that habit formation requires consistent tracking, immediate positive reinforcement, and a clear view of long-term progress. Most habit tracking apps are either buried in complex mobile ecosystems or lack the psychological engagement features that make tracking sticky. The challenge was to engineer a pure web habit tracker with the behavioral reinforcement mechanics of premium apps — streaks, milestones, and progress visualization — without requiring any account creation or server infrastructure.",
    "solution": "Designed a habit management engine with a full lifecycle: habit creation with custom frequency settings (daily, weekly, specific days), one-tap completion logging, and an automatic streak calculation algorithm that resets on missed days. The visual progress system uses animated progress rings (built with SVG) and a GitHub-style contribution calendar heatmap to visualize consistency over time. The data persistence layer was architected as a versioned Local Storage schema, designed for backward compatibility with future server sync capabilities.",
    "outcome": "Pro Habit Tracker demonstrated the power of behavioral design patterns in software. The streak mechanic alone — a deceptively simple feature — drove user retention in testing by creating a \"loss aversion\" psychological trigger. This understanding of the intersection of software engineering and behavioral psychology became a core skill applied to user retention feature design in SaaS products, directly influencing churn reduction strategies for startup clients.",
    "stack": [
      "JavaScript",
      "Local Storage",
      "DOM API",
      "CSS3"
    ],
    "role": "Sole Developer & Systems Architect",
    "year": "2025",
    "datePublished": "2025-01-20",
    "dateModified": "2025-01-20",
    "repoUrl": "https://github.com/MASTER870-CMD/HabitTracker-HTML-CSS-JS",
    "liveUrl": "https://master870-cmd.github.io/HabitTracker-HTML-CSS-JS/",
    "image": "/images/projects/pro-habit-tracker.jpg"
  }
] satisfies ProjectItem[],
};

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return siteConfig.projects.find((p) => p.slug === slug || p.id === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): ProjectItem[] {
  const current = getProjectBySlug(currentSlug);
  const others = siteConfig.projects.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const currentTokens = new Set(
    [...current.category.toLowerCase().split(/[,/&\s]+/), ...current.stack.map((s) => s.toLowerCase())].filter(Boolean)
  );
  return others
    .map((p) => {
      const tokens = [...p.category.toLowerCase().split(/[,/&\s]+/), ...p.stack.map((s) => s.toLowerCase())];
      const score = tokens.reduce((acc, t) => acc + (currentTokens.has(t) ? 1 : 0), 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
