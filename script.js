const CASE_STUDIES = {
  "automotive-platform": {
    tag: "AUTOMOTIVE DOMAIN · GREENFIELD AZURE PLATFORM",
    title: "Greenfield Azure Platform (Enterprise Automotive)",
    summary:
      "Architected and delivered a production Azure cloud platform from scratch using AKS, Terraform, GitHub Actions, and private Azure networking.",
    bullets: [
      "Configured production AKS clusters with Helm, Ingress Controllers, Network Policies, HPA, RBAC, and OIDC Workload Identity Federation.",
      "Implemented service mesh observability using Istio, Jaeger, and Kiali alongside Prometheus, Grafana, and Azure Monitor.",
      "Secured secrets and network boundaries via Azure Key Vault, Managed Identity, Private Endpoints, and Private DNS."
    ],
    stack: ["AKS", "Terraform", "GitHub Actions", "Istio", "Azure Key Vault", "Private Endpoints"]
  },
  migration: {
    tag: "AUTOMOTIVE DOMAIN · ZERO-DOWNTIME MIGRATION",
    title: "Bicep-to-Terraform & CI/CD Modernization",
    summary:
      "Led dual infrastructure and pipeline migrations without disrupting active production workloads or developer velocity.",
    bullets: [
      "Migrated Azure SQL Database, Redis Cache, and Event Hub from Bicep to reusable enterprise Terraform modules using resource import and remote state.",
      "Migrated enterprise CI/CD from Azure DevOps to GitHub Actions, delivering 3 production pipelines in 2 days with zero deployment downtime.",
      "Engineered cross-repository deployment automation using GitHub Apps and reusable workflow architecture."
    ],
    stack: ["Terraform Import", "Bicep", "GitHub Apps", "GitHub Actions", "Azure SQL", "Event Hub"]
  },
  security: {
    tag: "AUTOMOTIVE DOMAIN · SUPPLY CHAIN SECURITY",
    title: "Shift-Left Security & SDElements Remediation",
    summary:
      "Hardened software supply chains and led enterprise vulnerability remediation across containerized and cloud-native workloads.",
    bullets: [
      "Resolved 85+ High/Critical findings from a backlog of 102 vulnerabilities, raising SDElements compliance from 4% to 84%+.",
      "Integrated Trivy, SonarQube, Black Duck, immutable SHA pinning, and Notation image signing into CI/CD release gates.",
      "Enforced Docker multi-stage builds, rollback automation, and post-deployment smoke testing."
    ],
    stack: ["Trivy", "SonarQube", "Black Duck", "Notation", "SDElements", "SHA Pinning"]
  },
  jobscraper: {
    tag: "OPEN SOURCE · PYTHON + PLAYWRIGHT",
    title: "JobScraper & Automated ATS Apply Pipeline",
    summary:
      "End-to-end Python automation system that aggregates postings from 20+ ATS & job sources, scores CV fit, and assists with multi-step browser applications.",
    bullets: [
      "Ingests from Greenhouse, Lever, Ashby, Workday, SmartRecruiters, LinkedIn, Indeed, Naukri, and remote boards via unified adapters.",
      "Implements 2-stage deduplication, weighted CV/AI-role scoring, and bidirectional Google Sheets + Excel state reconciliation.",
      "Drives a Playwright/Scrapling browser assistant with iframe traversal, cookie/modal recovery, and YAML-backed answer learning."
    ],
    stack: ["Python", "Playwright", "Google Sheets API", "YAML", "Task Scheduler"],
    repo: "https://github.com/sandeep-logs/job-hunter"
  },
  "telegram-deals": {
    tag: "PERSONAL PROJECT · TELEGRAM BOT + SCRAPER",
    title: "Telegram E-Commerce Deals Bot & Scraper",
    summary:
      "Automated scraping and Telegram publishing pipeline that continuously monitors e-commerce websites for price drops and posts curated deals in real time.",
    bullets: [
      "Continuously scrapes product listings and discount feeds across e-commerce storefronts.",
      "Deduplicates and filters deals to avoid noisy repeat alerts before formatting rich deal messages.",
      "Publishes real-time deal notifications to Telegram channels via the Telegram Bot API."
    ],
    stack: ["Python", "Telegram Bot API", "Web Scraping", "Deduplication", "Automation"]
  },
  "ai-agents": {
    tag: "AUTOMOTIVE DOMAIN · AI PLATFORM ENGINEERING",
    title: "Governed Internal AI Engineering Agents",
    summary:
      "Architected and deployed three governed AI engineering agents to accelerate infrastructure delivery and security review safely.",
    bullets: [
      "Designed role-specific agent capabilities for infrastructure planning, deployment execution, and DevSecOps advisory.",
      "Built explicit governance boundaries and operational guardrails for safe enterprise adoption.",
      "Conducted engineering workshops and enablement sessions to drive team-wide adoption."
    ],
    stack: ["AI Agent Architecture", "Skill Engineering", "Guardrails", "DevSecOps"]
  },
  accenture: {
    tag: "ACCENTURE · MULTI-CLOUD AWS & AZURE",
    title: "Multi-Cloud EKS & GitOps Automation",
    summary:
      "Automated AWS and Azure infrastructure provisioning and standardized GitOps delivery across enterprise client teams.",
    bullets: [
      "Provisioned EC2, IAM, Route53, CloudWatch, S3, VPC, ALB, and EKS using reusable Terraform modules, Python, and Bash.",
      "Built CI/CD pipelines across Jenkins, GitHub, GitLab, and Azure DevOps with SonarQube, Fortify, and JFrog Artifactory gates.",
      "Implemented centralized observability with Prometheus, Grafana, ELK, Splunk, Istio, Jaeger, and Kiali."
    ],
    stack: ["AWS EKS", "Terraform", "Jenkins", "Fortify", "ELK & Splunk", "Istio"]
  }
};

// Explore more toggle
const exploreBtn = document.getElementById("explore-btn");
const extraProjects = document.querySelectorAll(".extra-project");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    const showing = exploreBtn.classList.toggle("expanded");
    extraProjects.forEach((el) => el.classList.toggle("is-hidden", !showing));
    exploreBtn.querySelector(".pill-label").textContent = showing
      ? "Hide Accenture case study"
      : "Show Accenture case study";
  });
}

// Case study modal
const modal = document.getElementById("case-modal");
const modalClose = document.getElementById("modal-close");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalBullets = document.getElementById("modal-bullets");
const modalStack = document.getElementById("modal-stack");
const modalRepo = document.getElementById("modal-repo");

function openCaseStudy(key) {
  const data = CASE_STUDIES[key];
  if (!data || !modal) return;
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;
  modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  modalStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join("");
  if (modalRepo) {
    if (data.repo) {
      modalRepo.href = data.repo;
      modalRepo.hidden = false;
    } else {
      modalRepo.hidden = true;
    }
  }
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCaseStudy() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-item").forEach((item) => {
  item.addEventListener("click", () => openCaseStudy(item.dataset.project));
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openCaseStudy(item.dataset.project);
    }
  });
});

if (modalClose) modalClose.addEventListener("click", closeCaseStudy);
if (modal) {
  modal.querySelector(".modal-backdrop").addEventListener("click", closeCaseStudy);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeCaseStudy();
  });
}

// Floating dock active state on scroll
const dockLinks = document.querySelectorAll(".dock-btn[href^='#']");
const sections = ["home", "work", "skills", "experience", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = "home";
  for (const sec of sections) {
    if (sec.offsetTop <= y) current = sec.id;
  }
  dockLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });
