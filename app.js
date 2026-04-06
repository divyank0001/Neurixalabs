// ===== PAGE NAVIGATION =====
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
  const page = document.getElementById(id);
  if (page) page.classList.add('active');
  if (btn) btn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ===== FORM HANDLER =====
function handleSubmit(e) {
  e.preventDefault();
  document.querySelector('.contact-form').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
}

// ===== MODAL DATA =====
const modalData = {
  course: {
    ds: {
      eyebrow: 'Data Science & Machine Learning · 12 Weeks',
      title: 'The course that has placed 6,000+ students',
      desc: 'Our most enrolled program. Designed for complete beginners and working professionals alike — you will go from zero to deploying real ML models that companies actually use. No fluff, no shortcuts.',
      topics: [
        'Python for Data Science — NumPy, Pandas, Matplotlib, Seaborn',
        'SQL for analysts — queries, joins, window functions',
        'Exploratory Data Analysis (EDA) with real datasets',
        'Supervised Learning — Regression, Classification, SVMs',
        'Unsupervised Learning — Clustering, PCA, Anomaly Detection',
        'Ensemble Methods — Random Forest, XGBoost, LightGBM',
        'Deep Learning basics — Neural Nets, CNNs with TensorFlow',
        'Model evaluation, feature engineering, hyperparameter tuning',
        'Deployment with FastAPI and Docker',
        'Capstone: End-to-end project deployed on cloud'
      ],
      meta: ['Duration: 12 Weeks', 'Batch: Weekday + Weekend', 'Format: Online + Offline', 'Certificate: Yes', 'Placement Support: Included'],
      cta: 'Enroll Now — Talk to Us'
    },
    blockchain: {
      eyebrow: 'Blockchain Development · 10 Weeks',
      title: 'Build the decentralized web — from scratch',
      desc: 'Blockchain isn\'t a buzzword here — it\'s a technical skill. You\'ll write smart contracts, build DeFi protocols, create NFT platforms, and understand exactly how Web3 applications work under the hood.',
      topics: [
        'Blockchain fundamentals — consensus, distributed ledgers, cryptography',
        'Solidity — smart contract development from basics to advanced',
        'Hardhat development environment — testing and deployment',
        'ERC-20, ERC-721 and ERC-1155 token standards',
        'DeFi protocols — AMMs, lending, staking mechanics',
        'Web3.js and Ethers.js — connecting contracts to frontends',
        'IPFS for decentralized storage',
        'Security — common vulnerabilities and auditing techniques',
        'Layer 2 solutions — Polygon, Arbitrum, Optimism',
        'Capstone: Deploy a complete dApp on testnet'
      ],
      meta: ['Duration: 10 Weeks', 'Batch: Weekend', 'Format: Online', 'Certificate: Yes', 'Industry Mentors: Included'],
      cta: 'Enroll Now — Talk to Us'
    },
    cloud: {
      eyebrow: 'Cloud Computing & DevOps · 10 Weeks',
      title: 'The skills companies can\'t hire fast enough',
      desc: 'Cloud engineers are among the most in-demand professionals in tech right now. This course prepares you for AWS certifications while teaching you the real DevOps culture and tooling used at production companies.',
      topics: [
        'Linux fundamentals and shell scripting',
        'AWS Core Services — EC2, S3, RDS, Lambda, VPC',
        'Infrastructure as Code with Terraform',
        'Docker — containerization from basics to compose',
        'Kubernetes — pods, deployments, services, helm charts',
        'CI/CD pipelines with GitHub Actions and Jenkins',
        'Monitoring and alerting — Prometheus, Grafana, CloudWatch',
        'Security — IAM, VPC security groups, secrets management',
        'Azure fundamentals (bonus module)',
        'AWS Solutions Architect exam prep included'
      ],
      meta: ['Duration: 10 Weeks', 'Batch: Weekday + Weekend', 'Format: Online + Offline', 'Exam Prep: AWS SAA', 'Certificate: Yes'],
      cta: 'Enroll Now — Talk to Us'
    },
    webdev: {
      eyebrow: 'Full Stack Web Development · 14 Weeks',
      title: 'From your first HTML tag to a live product',
      desc: 'The most comprehensive web development course in our lineup. You will build real applications — not toy projects — and deploy them live by the end of Week 2. By Week 14, your portfolio will speak for itself.',
      topics: [
        'HTML5, CSS3, Flexbox and Grid layouts',
        'JavaScript — ES6+, async/await, DOM manipulation',
        'React — hooks, context, state management with Zustand',
        'Next.js — App Router, SSR, SSG, API routes',
        'Node.js and Express — REST API development',
        'PostgreSQL with Prisma ORM',
        'Authentication — JWT, OAuth, session management',
        'Tailwind CSS for rapid UI development',
        'Payments integration with Razorpay / Stripe',
        'Deployment — Vercel, Railway, VPS with Nginx',
        'Integrating AI APIs into web apps (bonus module)'
      ],
      meta: ['Duration: 14 Weeks', 'Batch: Weekend', 'Format: Offline (Noida)', 'Projects: 3 live deployments', 'Certificate: Yes'],
      cta: 'Enroll Now — Talk to Us'
    }
  },

  project: {
    resume: {
      eyebrow: 'Data Science Project',
      title: 'AI Resume Analyzer',
      desc: 'Students build a full-stack application that parses resumes, compares them against job descriptions using NLP, scores compatibility, and generates specific improvement suggestions. Fully deployed and shareable.',
      topics: [
        'PDF parsing with pdfplumber and docx extraction',
        'Named Entity Recognition with spaCy',
        'TF-IDF and cosine similarity for job matching',
        'OpenAI API for natural language feedback generation',
        'FastAPI backend with async endpoints',
        'React frontend with file upload and progress UX',
        'PostgreSQL for storing analyses and history',
        'Deployed on Railway (backend) + Vercel (frontend)'
      ],
      meta: ['Domain: Data Science + NLP', 'Stack: Python, React, FastAPI', 'DB: PostgreSQL', 'Deployed: Yes'],
      cta: 'Join the Course to Build This'
    },
    defi: {
      eyebrow: 'Blockchain Project',
      title: 'DeFi Lending Protocol',
      desc: 'A decentralized lending and borrowing protocol on Ethereum — users can deposit collateral, borrow tokens, and earn yield. Smart contracts are audited and the React frontend connects via Metamask.',
      topics: [
        'ERC-20 custom token with lending mechanics',
        'Collateral-backed borrowing with liquidation logic',
        'Interest rate model (variable APY)',
        'Reentrancy guards and security patterns',
        'Hardhat deployment to Sepolia testnet',
        'React + Ethers.js frontend with wallet connect',
        'Real-time price feeds via Chainlink oracles',
        'Contract verified on Etherscan'
      ],
      meta: ['Domain: Blockchain / DeFi', 'Stack: Solidity, React, Ethers.js', 'Network: Ethereum Sepolia', 'Deployed: Testnet'],
      cta: 'Join the Course to Build This'
    },
    cloudinfra: {
      eyebrow: 'Cloud & DevOps Project',
      title: 'Auto-Scaling Cloud Infrastructure',
      desc: 'Students provision a fully automated, production-grade cloud environment from scratch using Terraform. Includes CI/CD, monitoring, alerting and auto-scaling policies.',
      topics: [
        'Terraform modules for VPC, EC2, RDS, S3',
        'Auto Scaling Groups with custom metrics',
        'Application Load Balancer with health checks',
        'GitHub Actions CI/CD pipeline to AWS',
        'Docker containerisation and ECR registry',
        'Prometheus + Grafana monitoring stack',
        'CloudWatch alarms and SNS notifications',
        'Cost estimation and tagging strategy'
      ],
      meta: ['Domain: Cloud / DevOps', 'Stack: Terraform, Docker, GitHub Actions', 'Cloud: AWS', 'Deployed: Yes'],
      cta: 'Join the Course to Build This'
    },
    saas: {
      eyebrow: 'Web Development Project',
      title: 'SaaS Analytics Dashboard',
      desc: 'A complete multi-tenant SaaS product with authentication, billing, real-time analytics and an admin panel. Looks and works like a product you\'d pay for.',
      topics: [
        'Next.js App Router with TypeScript',
        'Supabase for auth and real-time database',
        'Stripe integration for subscriptions and billing',
        'Recharts + D3.js for data visualizations',
        'Role-based access control (admin, viewer, owner)',
        'Email notifications with Resend',
        'Deployed on Vercel with custom domain',
        'SEO optimization and Core Web Vitals'
      ],
      meta: ['Domain: Full Stack / SaaS', 'Stack: Next.js, Supabase, Stripe', 'Deployed: Vercel', 'Revenue-ready: Yes'],
      cta: 'Join the Course to Build This'
    },
    churn: {
      eyebrow: 'Data Science Project',
      title: 'Customer Churn Predictor',
      desc: 'An end-to-end production ML system — from raw data ingestion to a served API with automated retraining when the model drifts. The kind of project that gets interviews.',
      topics: [
        'Data pipeline with Pandas and feature store',
        'Feature engineering for customer behavior data',
        'Model selection — XGBoost vs LightGBM comparison',
        'MLflow for experiment tracking and model registry',
        'FastAPI model serving with input validation',
        'Drift detection using Evidently AI',
        'Automated retraining trigger with GitHub Actions',
        'Docker deployment with Prometheus metrics'
      ],
      meta: ['Domain: MLOps / Data Science', 'Stack: Python, FastAPI, MLflow, Docker', 'Deployed: Yes', 'Monitoring: Included'],
      cta: 'Join the Course to Build This'
    },
    nft: {
      eyebrow: 'Blockchain Project',
      title: 'NFT Marketplace',
      desc: 'A fully functional NFT marketplace where users can mint, list, buy and sell NFTs. Media stored on IPFS, transactions on-chain, and a clean React UI — ready for testnet launch.',
      topics: [
        'ERC-721 contract with royalties (EIP-2981)',
        'Marketplace contract — listing, buying, cancel mechanics',
        'IPFS pinning with Pinata for metadata + images',
        'Metamask wallet integration with Ethers.js',
        'Next.js frontend with lazy loading of NFTs',
        'Transaction history and activity feed',
        'Gas estimation and optimization',
        'Deployed and verified on Polygon Mumbai'
      ],
      meta: ['Domain: Blockchain / NFT', 'Stack: Solidity, Next.js, IPFS', 'Network: Polygon', 'Deployed: Testnet'],
      cta: 'Join the Course to Build This'
    }
  },

  team: {
    founder: {
      eyebrow: 'Founder & CEO',
      title: 'Divyank Chauhan',
      desc: 'Divyank started Neurixa Labs because he kept seeing the same problem — talented people from cities like Meerut, Noida and Lucknow who couldn\'t access the kind of education that would get them into the companies they deserved. He decided to fix that.',
      topics: [
        'Built Neurixa Labs from 0 to 20,000+ students trained',
        'Years of hands-on industry experience in tech and data',
        'Passionate about making quality education accessible across NCR',
        'Actively mentors students personally — not just a figurehead',
        'Speaks at colleges and corporate events on AI & career building',
        'Based in Noida, Gaur City — runs on-ground workshops regularly'
      ],
      meta: ['Location: Noida, Gaur City, UP', 'Contact: +91 94578 42721', 'WhatsApp: Same number'],
      cta: 'WhatsApp Divyank Directly'
    },
    cto: {
      eyebrow: 'Head of Curriculum',
      title: 'Priya Sharma',
      desc: 'Priya designs every course with one question front of mind: will this actually help someone get hired? She has deep connections with hiring teams across tech companies and keeps curriculum updated every quarter.',
      topics: [
        'Industry experience at multiple product companies',
        'Redesigned curriculum 3 times based on employer feedback',
        'Manages partnerships with 40+ hiring companies',
        'Expert in React, Next.js, and full-stack architecture',
        'Guest lectures at engineering colleges across UP',
        'Believes every student has the potential — just needs the right path'
      ],
      meta: ['Domain: Full Stack + Curriculum', 'Experience: 8+ years industry'],
      cta: 'Explore Courses She Designed'
    },
    trainer: {
      eyebrow: 'Lead Trainer — Data Science',
      title: 'Rahul Verma',
      desc: 'Rahul has a rare gift — the ability to make you feel like complex machine learning is obvious. He\'s a Kaggle Grandmaster and former data scientist who chose to come back and teach because he loves it.',
      topics: [
        'Kaggle Grandmaster — top 1% globally',
        'Former Data Scientist at a leading Indian e-commerce company',
        'Trained 8,000+ students in Data Science and ML',
        'Known for his "no jargon, just intuition" teaching style',
        'Weekly office hours — students can ask literally anything',
        'Keeps all examples real: actual datasets, actual business problems'
      ],
      meta: ['Domain: Data Science, ML, Python', 'Experience: 6+ years industry + teaching'],
      cta: 'Enroll in Data Science'
    }
  }
};

// ===== OPEN MODAL =====
function openModal(type, key) {
  const d = modalData[type] && modalData[type][key];
  if (!d) return;

  const isFounder = (type === 'team' && key === 'founder');
  const ctaAction = isFounder
    ? `onclick="window.open('https://wa.me/919457842721','_blank')"`
    : `onclick="showPage('contact', document.querySelectorAll('.nav-link')[4]);closeModal()"`;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-eyebrow">${d.eyebrow}</div>
    <h2>${d.title}</h2>
    <p class="modal-desc">${d.desc}</p>
    <div class="modal-section-label">What's included</div>
    <ul class="modal-list">
      ${d.topics.map(t => `<li>${t}</li>`).join('')}
    </ul>
    <div class="modal-section-label">Details</div>
    <div class="modal-pills">
      ${d.meta.map(m => `<span class="modal-pill">${m}</span>`).join('')}
    </div>
    <button class="modal-cta-btn" ${ctaAction}>${d.cta} →</button>
  `;

  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target.id === 'modalBackdrop') closeModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
