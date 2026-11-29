import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";

const outputPath = path.resolve("public/resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 28, bottom: 28, left: 34, right: 34 }
});

const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

// Helper for horizontal rule
function drawLine() {
  doc.strokeColor("#222222").lineWidth(0.75).moveTo(doc.page.margins.left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).stroke();
  doc.moveDown(0.2);
}

// Section Title
function sectionTitle(title) {
  doc.moveDown(0.3);
  doc.font("Helvetica-Bold").fontSize(9).fillColor("#111111").text(title.toUpperCase(), { characterSpacing: 0.5 });
  doc.moveDown(0.1);
  drawLine();
}

// Header
doc.font("Helvetica-Bold").fontSize(15).fillColor("#111111").text("SHOEB KHAN", { align: "center", characterSpacing: 1 });
doc.moveDown(0.15);
doc.font("Helvetica").fontSize(8).fillColor("#333333").text("+91 9536969183  |  shoebkhanjmi076@gmail.com  |  LinkedIn  |  GitHub  |  LeetCode (520+ Solved)", { align: "center" });

// Summary
sectionTitle("Summary");
doc.font("Helvetica").fontSize(8).fillColor("#222222").text(
  "Software Developer with professional experience in backend development, full-stack applications, and API design using Python, FastAPI, React, Node.js, and TypeScript. Experienced in AI-powered information discovery, web scraping workflows (Firecrawl, yt-dlp), REST API architecture, and database engineering. Strong in DSA (520+ LeetCode problems solved).",
  { lineGap: 1.2 }
);

// Technical Skills
sectionTitle("Technical Skills");
const skills = [
  { label: "Backend:", text: "Python, FastAPI, Node.js, Express.js, REST APIs, JWT Authentication, RBAC, Middleware" },
  { label: "Frontend:", text: "React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3" },
  { label: "Databases:", text: "MongoDB, PostgreSQL, Redis, Prisma ORM" },
  { label: "Scraping & Tools:", text: "Firecrawl, yt-dlp, Web Scraping, Git, GitHub, Bitbucket, Docker, Postman, Vite" },
  { label: "Engineering Practices:", text: "RESTful API Integration, Asynchronous Processing, DSA, Clean Architecture" }
];

skills.forEach(s => {
  doc.font("Helvetica-Bold").fontSize(8).fillColor("#111111").text(s.label + " ", { continued: true })
     .font("Helvetica").fillColor("#222222").text(s.text, { lineGap: 1 });
});

// Work Experience
sectionTitle("Work Experience");

function addJob(role, company, period, bullets) {
  doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text(`${role} - ${company}`, { continued: true });
  doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text(period, { align: "right" });
  doc.moveDown(0.1);
  bullets.forEach(b => {
    doc.font("Helvetica").fontSize(7.8).fillColor("#222222").text("•  " + b, { indent: 8, lineGap: 1 });
  });
  doc.moveDown(0.2);
}

addJob(
  "Software Development Engineer (SDE-1)",
  "Leaden.ai (Remote)",
  "Nov 2026 – Present",
  [
    "Developing and maintaining FastAPI-based backend services for AI-powered information discovery and web scraping.",
    "Building scraping and data extraction workflows to collect information from LinkedIn, YouTube, news sites, articles, and blogs.",
    "Integrating Firecrawl for automated web crawling and yt-dlp for YouTube video and metadata extraction.",
    "Developing API endpoints to process, retrieve, and structure extracted information with robust error handling and data processing."
  ]
);

addJob(
  "Software Developer Intern",
  "Jetquins (Remote)",
  "Jul 2026 – Oct 2026",
  [
    "Engineered core modules for BrillSign decentralized e-signature SaaS platform using React, Node.js, and PostgreSQL.",
    "Architected REST endpoints with JWT role-based access control (RBAC) for document signing and verification.",
    "Designed relational PostgreSQL models with Prisma ORM for high-concurrency document operations and automated workflows.",
    "Optimized query throughput and component rendering to deliver responsive dashboards and user management."
  ]
);

addJob(
  "Software Developer Intern",
  "onNextWeb (Remote)",
  "Dec 2025 – Apr 2026",
  [
    "Engineered scalable MERN backend services, handling authentication, user roles, and core business workflows.",
    "Implemented JWT-based authentication and security middleware, eliminating unauthorized access across protected endpoints.",
    "Optimized MongoDB queries and aggregation pipelines, reducing average API response latency by ~25%."
  ]
);

addJob(
  "Frontend Engineer Intern",
  "CodeFast Platform",
  "Mar 2025 – Jun 2025",
  [
    "Constructed an atomic React + TypeScript UI component library cutting feature development cycles by ~30%.",
    "Integrated React frontend with REST APIs, ensuring type safety, smooth error handling, and responsive state management."
  ]
);

// Projects
sectionTitle("Projects");
doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("Fast-AI - AI Mock Interview Platform | React, Node.js, MongoDB, JWT, Recharts", { continued: true });
doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("Jan 2026 – Mar 2026", { align: "right" });
doc.moveDown(0.1);
const projectBullets = [
  "Full-stack AI mock interview platform featuring role-based simulation panels, automated scoring, and performance analytics.",
  "Designed secure JWT authentication, modular REST APIs with Express.js, and interactive progress visualization with Recharts."
];
projectBullets.forEach(b => {
  doc.font("Helvetica").fontSize(7.8).fillColor("#222222").text("•  " + b, { indent: 8, lineGap: 1 });
});
doc.moveDown(0.2);

doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("FastTutors - Tutor-Parent Matching Platform | React, Node.js, Express, MongoDB, JWT", { continued: true });
doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("Oct 2025 – Dec 2025", { align: "right" });
doc.moveDown(0.1);
const tutorBullets = [
  "Full-stack matching platform with role-based dynamic dashboards for tutors and parents, enquiry management, and search filters.",
  "Built RESTful APIs with Express and MongoDB for profiles, requests, and secure cookie/JWT session handling."
];
tutorBullets.forEach(b => {
  doc.font("Helvetica").fontSize(7.8).fillColor("#222222").text("•  " + b, { indent: 8, lineGap: 1 });
});
doc.moveDown(0.2);

// Education
sectionTitle("Education");
doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("B.Tech in Computer Engineering - Jamia Millia Islamia, New Delhi", { continued: true });
doc.font("Helvetica-Bold").fontSize(8.2).fillColor("#111111").text("2022 – 2026", { align: "right" });
doc.moveDown(0.2);

doc.end();

writeStream.on("finish", () => {
  console.log("Resume generated successfully at " + outputPath);
});
