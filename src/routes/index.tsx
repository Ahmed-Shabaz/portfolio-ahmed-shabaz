import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import resumeAsset from "@/assets/Shabaz_Ahmed_Automation_Engineer.pdf.asset.json";
import photoAsset from "@/assets/shabaz-ahmed.png.asset.json";
import certTapPdf from "@/assets/shabaz-cert-tap.asset.json";
import certTapThumb from "@/assets/shabaz-cert-tap-thumb.asset.json";
import certIsoftPdf from "@/assets/shabaz-cert-isoft.asset.json";
import certIsoftThumb from "@/assets/shabaz-cert-isoft-thumb.asset.json";
import certPowerbiPdf from "@/assets/shabaz-cert-powerbi.asset.json";
import certPowerbiThumb from "@/assets/shabaz-cert-powerbi-thumb.asset.json";
import certSqlPdf from "@/assets/shabaz-cert-sql.asset.json";
import certSqlThumb from "@/assets/shabaz-cert-sql-thumb.asset.json";
import certPythonWsPdf from "@/assets/shabaz-cert-python-ws.asset.json";
import certPythonWsThumb from "@/assets/shabaz-cert-python-ws-thumb.asset.json";
import certEazyPdf from "@/assets/shabaz-cert-eazy.asset.json";
import certEazyThumb from "@/assets/shabaz-cert-eazy-thumb.asset.json";
import certEtgImg from "@/assets/shabaz-cert-etg.asset.json";
import certEtgPdf from "@/assets/shabaz-cert-etg-pdf.asset.json";
import certGuviImg from "@/assets/shabaz-cert-guvi.asset.json";
import certCatiaImg from "@/assets/shabaz-cert-catia.asset.json";
import certFormulaImg from "@/assets/shabaz-cert-formula.asset.json";
import certSpringImg from "@/assets/shabaz-cert-spring.asset.json";
import certGdtImg from "@/assets/shabaz-cert-gdt.asset.json";
import certMechismosImg from "@/assets/shabaz-cert-mechismos.asset.json";
import certStartupImg from "@/assets/shabaz-cert-startup.asset.json";
import certEng1Pdf from "@/assets/shabaz-cert-eng1.asset.json";
import certEng1Thumb from "@/assets/shabaz-cert-eng1-thumb.asset.json";
import certEng2Pdf from "@/assets/shabaz-cert-eng2.asset.json";
import certEng2Thumb from "@/assets/shabaz-cert-eng2-thumb.asset.json";
import certBiteImg from "@/assets/shabaz-cert-bite.asset.json";
import certClgeImg from "@/assets/shabaz-cert-clge.asset.json";
import cert40Pdf from "@/assets/shabaz-cert-40tech.asset.json";
import cert40Thumb from "@/assets/shabaz-cert-40tech-thumb.asset.json";
import certAiPdf from "@/assets/shabaz-cert-ai.asset.json";
import certAiThumb from "@/assets/shabaz-cert-ai-thumb.asset.json";
import awardStarImg from "@/assets/shabaz-award-star.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shabaz Ahmed | Automation Engineer Portfolio" },
      { name: "description", content: "Explore Shabaz Ahmed's automation engineering work across Python, Selenium, Flask, data pipelines, and computer vision." },
      { property: "og:title", content: "Shabaz Ahmed | Automation Engineer" },
      { property: "og:description", content: "Automation systems that reduce manual work, improve data accuracy, and keep operations moving." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projects = [
  {
    number: "01",
    title: "Web Scraping & Data Extraction Platform",
    description: "Scalable scraping framework for 100+ websites using Selenium, BeautifulSoup, and headless browsers with CAPTCHA handling, rate limiting, and anti-bot protection.",
    tools: ["Python", "Selenium", "BeautifulSoup", "Pandas", "Headless Browsers"],
    impact: "70% manual effort reduction",
  },
  {
    number: "02",
    title: "Bulk File Download Automation",
    description: "Automated batch download system that handles authentication, retries, resume logic, and directory organization for large-scale file acquisition workflows.",
    tools: ["Python", "Requests", "Multithreading", "File I/O", "Logging"],
    impact: "80% faster file retrieval",
  },
  {
    number: "03",
    title: "AI Image Quality Classification",
    description: "A multithreaded desktop pipeline that detects blur, watermarks, shadows, low quality, and non-white backgrounds while logging results to Excel.",
    tools: ["Python", "YOLOv8", "OpenCV", "EasyOCR", "Tesseract"],
    impact: "Faster image validation",
  },
  {
    number: "04",
    title: "Daily Production Report System",
    description: "Role-based reporting across desktop and web, combining dynamic forms, attendance tracking, SQL processing, and automated Excel workflows.",
    tools: ["Flask", "SQLite", "Tkinter", "OpenPyXL"],
    impact: "85% reporting efficiency gain",
  },
  {
    number: "05",
    title: "Work Distribution System",
    description: "A synchronized production and QC workflow with dynamic database creation from Excel schemas and live file monitoring for data consistency.",
    tools: ["Python", "PostgreSQL", "Tkinter", "Excel"],
    impact: "Real-time team synchronization",
  },
  {
    number: "06",
    title: "Employee Management System",
    description: "A centralized platform for payroll, attendance, performance, salary slips, and employee records across a 150+ person organization.",
    tools: ["Python", "SQL", "OpenPyXL", "ReportLab"],
    impact: "60% HR efficiency gain",
  },
];

const skillGroups = [
  { label: "Core", items: ["Python", "JavaScript", "SQL", "HTML / CSS", "OOP"] },
  { label: "Automation", items: ["Selenium", "BeautifulSoup", "Pandas", "ETL", "Multithreading", "OpenPyXL"] },
  { label: "Web & Data", items: ["Flask", "Jinja2", "PostgreSQL", "MySQL", "SQLite", "SQLAlchemy"] },
  { label: "Vision & Tools", items: ["OpenCV", "YOLOv8", "EasyOCR", "Git", "GitHub", "Tkinter"] },
];

const workPrinciples = [
  {
    number: "01",
    title: "Begin with the workflow",
    description: "Understand the steps and the people behind them before deciding what should change.",
  },
  {
    number: "02",
    title: "Design for the unexpected",
    description: "Think ahead about interruptions and exceptions, so the next step stays clear when things do not go to plan.",
  },
  {
    number: "03",
    title: "Keep the path clear",
    description: "Make it easy to follow how work moves from its starting point to a useful outcome.",
  },
  {
    number: "04",
    title: "Build for the people using it",
    description: "Shape the experience around the team's day-to-day needs, not just what is easiest to code.",
  },
  {
    number: "05",
    title: "Choose simplicity with purpose",
    description: "Solve the real problem with a thoughtful approach, without adding complexity for its own sake.",
  },
];

const certificates = [
  { title: "Full Stack Web Development", issuer: "TAP Academy", date: "Jan 2024", thumb: certTapThumb.url, file: certTapPdf.url },
  { title: "Python with Django", issuer: "iSoft", date: "Feb 2023", thumb: certIsoftThumb.url, file: certIsoftPdf.url },
  { title: "Power BI Workshop", issuer: "Certificate of Participation", date: "Oct 2021", thumb: certPowerbiThumb.url, file: certPowerbiPdf.url },
  { title: "SQL Workshop", issuer: "Certificate of Participation", date: "Nov 2021", thumb: certSqlThumb.url, file: certSqlPdf.url },
  { title: "Python Workshop", issuer: "Certificate of Participation", date: "Oct 2021", thumb: certPythonWsThumb.url, file: certPythonWsPdf.url },
  { title: "Guinness World Record Event — Online Programming Lesson", issuer: "GUVI", date: "Apr 2021", thumb: certGuviImg.url, file: certGuviImg.url },
  { title: "Demand for Skilled Engineers in EV Industry — Webinar", issuer: "MIT Mysore × Elite Techno Groups", date: "Aug 2020", thumb: certEtgImg.url, file: certEtgPdf.url },
  { title: "Career Guidance Program for Engineering Graduates — Webinar", issuer: "Eazy BTech", date: "Webinar", thumb: certEazyThumb.url, file: certEazyPdf.url },
  { title: "CATIA V5 Professional Training", issuer: "MIT Mysore × Sri Manjunatha Design Solutions", date: "Feb 2020", thumb: certCatiaImg.url, file: certCatiaImg.url },
  { title: "Formula Race Car Design & Development Internship", issuer: "Elite Techno Groups", date: "Feb 2020", thumb: certFormulaImg.url, file: certFormulaImg.url },
  { title: "Spring Process Internship", issuer: "Hindustan Spring Mfg. Co.", date: "Apr 2022", thumb: certSpringImg.url, file: certSpringImg.url },
  { title: "Geometric Dimensioning & Tolerance Training", issuer: "MIT Mysore × Visionurgy Technologies", date: "Apr 2022", thumb: certGdtImg.url, file: certGdtImg.url },
  { title: "MECHISMOS TECH-2022 Project Exhibition", issuer: "MIT Mysore · State-Level Inter-Collegiate", date: "Jul 2022", thumb: certMechismosImg.url, file: certMechismosImg.url },
  { title: "Start-Up Ideas, Schemes & Opportunities — Webinar", issuer: "MIT Mysore, Dept. of Mechanical Engineering", date: "Aug 2020", thumb: certStartupImg.url, file: certStartupImg.url },
  { title: "4.0 Tech Online Bootcamp (AI & ML, Cyber Security, IoT, Data Science, AR & VR, Blockchain, Full Stack)", issuer: "NxtWave CCBP 4.0", date: "Jul 2021", thumb: cert40Thumb.url, file: cert40Pdf.url },
  { title: "Digital Skills: Artificial Intelligence", issuer: "FutureLearn × Accenture", date: "Aug 2021", thumb: certAiThumb.url, file: certAiPdf.url },
  { title: "Basic English 1: Elementary", issuer: "FutureLearn × King's College London", date: "Jul 2021", thumb: certEng1Thumb.url, file: certEng1Pdf.url },
  { title: "Basic English 2: Pre-Intermediate", issuer: "FutureLearn × King's College London", date: "Jul 2021", thumb: certEng2Thumb.url, file: certEng2Pdf.url },
  { title: "BITE '21 — Design F1 Mercedes Race Car's Steering System", issuer: "Elite Techno Groups", date: "Jul 2021", thumb: certBiteImg.url, file: certBiteImg.url },
  { title: "Pre-Requisites to be a Design Engineer — Webinar", issuer: "MIT Mysore, Dept. of Mechanical Engineering", date: "May 2021", thumb: certClgeImg.url, file: certClgeImg.url },
];

const NetworkBackground = lazy(() => import("@/components/NetworkBackground"));

function Index() {
  const [activeApproach, setActiveApproach] = useState("01");
  const activePrinciple = workPrinciples.find((principle) => principle.number === activeApproach);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background/60 text-foreground">
      <ClientOnly>
        <Suspense fallback={null}>
          <NetworkBackground />
        </Suspense>
      </ClientOnly>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-end gap-7 px-5 lg:px-8">
          <nav className="hidden items-center gap-7 font-mono text-xs text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="transition-colors hover:text-primary" href="#work">Work</a>
            <a className="transition-colors hover:text-primary" href="#experience">Experience</a>
            <a className="transition-colors hover:text-primary" href="#approach">Approach</a>
            <a className="transition-colors hover:text-primary" href="#skills">Skills</a>
            <a className="transition-colors hover:text-primary" href="#certificates">Certificates</a>
            <a className="transition-colors hover:text-primary" href="#contact">Contact</a>
          </nav>
          <Button asChild variant="outline" size="sm" className="border-primary/50 bg-background/50 text-primary hover:bg-primary hover:text-primary-foreground">
            <a href={resumeAsset.url} download="Shabaz_Ahmed_Automation_Engineer.pdf"><Download /> Resume</a>
          </Button>
        </div>
      </header>

      <section id="top" className="relative mx-auto flex min-h-[94vh] max-w-7xl flex-col items-center justify-end px-5 pb-16 pt-32 text-center lg:px-8 lg:pb-24">
        <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase text-primary">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_18px_var(--color-primary)]" /> Available for opportunities
        </div>
        <h1 className="whitespace-nowrap font-display text-5xl font-semibold leading-[0.9] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem]">
          Shabaz <span className="text-muted-foreground">Ahmed</span><span className="text-primary">.</span>
        </h1>
        <div className="mt-10 grid w-full gap-8 border-t border-border pt-8 text-left lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="mb-6 size-44 overflow-hidden rounded-full border-2 border-primary/50 bg-card p-1 sm:size-52 lg:size-72">
              <img src={photoAsset.url} alt="Shabaz Ahmed" className="size-full rounded-full object-cover" />
            </div>
            <p className="font-mono text-sm uppercase text-accent">Automation Engineer</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4" /> Mysore, Bangalore India • Remote • Open to Relocation</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-primary"><BriefcaseBusiness className="size-4" /> 4+ years of experience</p>
            <a href="mailto:shabazmys7@gmail.com" className="mt-2 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              <Mail className="size-4" /> shabazmys7@gmail.com
            </a>
          </div>
          <div>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              I build reliable Python automation, data extraction systems, and computer vision workflows that turn repetitive operations into measurable results.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#work">Explore my work <ArrowDown /></a></Button>
              <Button asChild size="lg" variant="outline"><a href="mailto:shabazmys7@gmail.com">Start a conversation <ArrowUpRight /></a></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/80">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {[["4+", "Years experience"], ["100+", "Websites automated"], ["70%", "Manual effort reduced"], ["99%", "Pipeline uptime"]].map(([value, label]) => (
            <div key={label} className="border-b border-r border-border p-6 last:border-r-0 sm:p-8 lg:border-b-0">
              <p className="font-display text-4xl font-semibold text-primary sm:text-5xl">{value}</p>
              <p className="mt-2 font-mono text-[11px] uppercase text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading title="Featured Projects" text="Practical engineering built around speed, accuracy, and operational continuity." />
        <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.number} className="group min-h-80 bg-card p-7 transition-colors hover:bg-secondary/80 sm:p-9">
              <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>PROJECT / {project.number}</span><ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
              </div>
              <h2 className="mt-10 max-w-lg font-display text-2xl font-semibold sm:text-3xl">{project.title}</h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {project.tools.map((tool) => <span key={tool} className="border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase text-muted-foreground">{tool}</span>)}
              </div>
              <p className="mt-6 border-l-2 border-primary pl-3 font-mono text-xs text-primary">{project.impact}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="border-y border-border bg-card/85 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading title="Experience" text="Building production automation at the intersection of Python, data, and operations." />
          <div className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="section-kicker">Aug 2022 — Present</p>
              <h2 className="mt-4 font-display text-3xl font-semibold">Bluemind Solutions</h2>
              <p className="mt-2 text-muted-foreground">Automation Engineer</p>
            </div>
            <ul className="space-y-7 text-base leading-7 text-muted-foreground">
              <ExperienceItem text="Developed scalable Python automation pipelines for 100+ websites using Selenium, BeautifulSoup, Pandas, and headless browsers—cutting manual effort by 70%." />
              <ExperienceItem text="Engineered resilient extraction workflows with CAPTCHA handling, rate limiting, and anti-bot strategies, sustaining 99% uptime for critical pipelines." />
              <ExperienceItem text="Deployed Flask and SQL reporting workflows that cut report generation time by 45% and accelerated daily reporting by 75%." />
              <ExperienceItem text="Optimized large-scale file processing with multithreading, reducing processing time by 80%." />
            </ul>
          </div>
        </div>
      </section>

      <section id="approach" className="border-y border-border bg-card/70 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading title="What I Bring" text="A few principles that shape how I approach every problem." />
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
            <div className="approach-rail-wrap">
              <div aria-hidden="true" className="approach-rail" />
              <div className="approach-cards">
                {workPrinciples.map((principle) => {
                  const isActive = principle.number === activeApproach;

                  return (
                    <div className="approach-card-wrap" key={principle.number}>
                      <span aria-hidden="true" className="approach-string" />
                      <span aria-hidden="true" className="approach-hook" />
                      <button
                        type="button"
                        aria-label={`${principle.number}: ${principle.title}`}
                        aria-pressed={isActive}
                        aria-controls="approach-detail"
                        onMouseEnter={() => setActiveApproach(principle.number)}
                        onFocus={() => setActiveApproach(principle.number)}
                        onClick={() => setActiveApproach(principle.number)}
                        className={`approach-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${isActive ? "is-active" : ""}`}
                      >
                        <span className="font-mono text-xs text-primary">{principle.number}</span>
                        <span className="font-display text-sm font-semibold leading-snug sm:text-base">{principle.title}</span>
                        <span aria-hidden="true" className="approach-card-mark" />
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Hover or tap a card to explore</p>
            </div>
            {activePrinciple && (
              <article id="approach-detail" aria-live="polite" className="flex min-h-64 flex-col justify-between border-t-2 border-t-primary border-x border-b border-border bg-background p-7 sm:p-9">
                <div>
                  <p className="section-kicker">Working principle / {activePrinciple.number}</p>
                  <h3 className="mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl">{activePrinciple.title}<span className="text-primary">.</span></h3>
                  <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{activePrinciple.description}</p>
                </div>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Select a card to explore my approach</p>
              </article>
            )}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading title="Technical toolkit" text="A practical stack for automating browsers, data, documents, internal tools, and visual inspection." />
        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <div key={group.label} className="bg-background p-7">
              <div className="flex items-center gap-3"><span className="font-mono text-xs text-primary">0{index + 1}</span><h3 className="font-display text-xl font-semibold">{group.label}</h3></div>
              <ul className="mt-7 space-y-3 text-sm text-muted-foreground">{group.items.map((skill) => <li key={skill} className="flex items-center gap-2"><span className="h-px w-3 bg-primary" />{skill}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="certificates" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading title="Certificates" text="Trainings, workshops, and programs completed along the way — click any card to view the original." />
        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert) => (
            <a key={cert.title} href={cert.file} target="_blank" rel="noreferrer" className="group flex flex-col bg-card p-6 transition-colors hover:bg-secondary/80">
              <div className="overflow-hidden border border-border bg-background">
                <img src={cert.thumb} alt={`${cert.title} certificate`} loading="lazy" className="aspect-[4/3] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase text-muted-foreground">
                <span>{cert.date}</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/70 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="border-l border-border pl-6">
            <GraduationCap className="size-7 text-primary" /><p className="mt-7 section-kicker">Education</p>
            <h2 className="mt-3 font-display text-2xl font-semibold">Bachelor of Engineering</h2>
            <p className="mt-2 text-muted-foreground">Mechanical Engineering · Maharaja Institute of Technology Mysore</p>
            <p className="mt-2 font-mono text-xs text-primary">2018—2022 / CGPA 8.07</p>
          </div>
          <div className="border-l border-border pl-6">
            <Award className="size-7 text-accent" /><p className="mt-7 section-kicker">Recognition</p>
            <h2 className="mt-3 font-display text-2xl font-semibold">Star of the Month</h2>
            <p className="mt-2 text-muted-foreground">Bluemind Solutions · November 2024</p>
            <a href={awardStarImg.url} target="_blank" rel="noreferrer" className="group mt-7 block overflow-hidden border border-border bg-background">
              <img src={awardStarImg.url} alt="Star of the Month award certificate from Bluemind Solutions" loading="lazy" className="w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
            </a>
            <p className="mt-2 font-mono text-[11px] uppercase text-muted-foreground">Click to view the award</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <h2 className="max-w-4xl font-display text-5xl font-semibold leading-tight sm:text-7xl">Have a repetitive process? Let&apos;s automate it<span className="text-primary">.</span></h2>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild size="lg"><a href="mailto:shabazmys7@gmail.com"><Mail /> Email me</a></Button>
          <Button asChild variant="outline" size="lg"><a href="https://www.linkedin.com/in/shabaz-ahmed-1163a021a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></Button>
          <Button asChild variant="outline" size="lg"><a href="https://github.com/Ahmed-Shabaz" target="_blank" rel="noreferrer"><Github /> Follow on GitHub</a></Button>
        </div>
      </section>

      <footer className="border-t border-border bg-card/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 font-mono text-[11px] uppercase text-muted-foreground lg:px-8">
          <span>© 2026 Shabaz Ahmed</span>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({ title, text }: { title: string; text: string }) {
  return <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end"><div><h2 className="font-display text-4xl font-semibold sm:text-6xl">{title}<span className="text-primary">.</span></h2></div><p className="max-w-xl text-lg leading-8 text-muted-foreground">{text}</p></div>;
}

function ExperienceItem({ text }: { text: string }) {
  return <li className="grid grid-cols-[24px_1fr] gap-3"><Code2 className="mt-1 size-4 text-primary" /><span>{text}</span></li>;
}
