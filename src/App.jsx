import { motion } from "framer-motion";
import { useState } from "react";

import {
  House,
  Sun,
  Moon,
  Mail,
  ArrowUpRight,
  Download,
  Menu,
  X,
  Code2,
  Briefcase,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  ExternalLink,
  Home,
  UserRound,
  FolderOpen,
  Award,
  FileText,
  Phone
} from "lucide-react";

import "./App.css";

const skills = {
  "Programming": ["Java", "Python", "JavaScript", "C++"],
  "Frontend": ["HTML5", "CSS3", "React.js"],
  "Backend": ["Spring Boot", "Node.js", "Express.js", "FastAPI", "REST APIs"],
  "Database": ["MySQL", "SQL", "MongoDB"],
  "Core CS": ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  "Tools": ["Git", "GitHub", "VS Code", "Eclipse"]
};

const projects = [
  {
    number: "01",
    name: "XCare",
    subtitle: "AI-Powered Health Risk Triage Platform",
    description:
      "An AI-powered conversational health assistant for symptom-based disease prediction, BMI and health risk assessment, with PDF report generation.",
    tech: ["Python", "FastAPI", "Scikit-learn", "JavaScript"],
    category: "AI / Full Stack"
  },
  {
    number: "02",
    name: "Student Management System",
    subtitle: "Full Stack Web Application",
    description:
      "A web-based student management platform with attendance, marks, results, fees, placements, analytics, Excel export, email notifications and PDF ID card generation.",
    tech: ["Python", "Flask", "MySQL", "Bootstrap"],
    category: "Full Stack"
  },
  {
    number: "03",
    name: "Quick Aid",
    subtitle: "Smart Health Monitoring & Teleconsultation",
    description:
      "A wearable smart glove concept using ESP32 and sensors for real-time vital monitoring, QR-based patient identification and mobile connectivity for teleconsultation.",
    tech: ["ESP32", "React.js", "Node.js", "MySQL"],
    category: "IoT / Healthcare"
  }
];

const experience = [
  {
    role: "GET Intern",
    company: "Avalon Technologies Limited",
    place: "Chennai",
    date: "Mar 2026 – Apr 2026",
    description:
      "Selected through campus placement for the Graduate Engineer Trainee role. Gained exposure to the LAM Research Engineering team, engineering processes and industry project workflows."
  },
  {
    role: "Full Stack Development Trainee",
    company: "TNS India Foundation × Capgemini",
    place: "Training",
    date: "Sep 2025 – Nov 2025",
    description:
      "Hands-on training in Java, Spring Boot, REST APIs, SQL, HTML, CSS, JavaScript and Git, including industry-oriented mini projects."
  },
  {
    role: "Industrial Automation Intern",
    company: "NLC India Limited",
    place: "Neyveli",
    date: "Jan 2025",
    description:
      "Worked with PLC-based automation and control logic, web dashboards and real-time data visualization."
  },
  {
    role: "Front-End Trainee",
    company: "LeMEniz Technologies",
    place: "Puducherry",
    date: "Jun 2024",
    description:
      "Built responsive interfaces using HTML, CSS, JavaScript and React.js, and collaborated using Git and GitHub."
  }
];


<section id="achievements" className="section">
  <div className="section-heading">
    <p className="eyebrow">RECOGNITION & MILESTONES</p>
    <h2>Achievements & <span>Awards</span></h2>
    <p className="section-subtitle">
      A collection of achievements celebrating innovation,
      technical excellence, research, leadership and
      extracurricular accomplishments.
    </p>
  </div>

  <div className="achievement-grid">

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">FIRST PRIZE</span>
        <h3>Automatic Waste Segregation</h3>
        <p>Basic Science Project – Latest Technology, SCIFARI'23 Project Expo. Cash Prize.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">THREE CONSECUTIVE YEARS</span>
        <h3>Smart India Hackathon</h3>
        <p>Selected in the internal round for innovative project proposals in 2023, 2024 and 2025.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">THIRD & SECOND PRIZE</span>
        <h3>ISRO World Space Week 2023</h3>
        <p>Recognized in Elocution and Quiz competitions conducted by ISRO.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">FIRST, SECOND & THIRD PRIZES</span>
        <h3>Elocution, Quiz & Speech Competitions</h3>
        <p>Won prizes in competitions on Digital Literacy, Peace, Unity and Women Empowerment.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">FIRST PRIZE</span>
        <h3>Chess – 27th Annual Sports Day 2025</h3>
        <p>IFET College of Engineering.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">SECOND PRIZE</span>
        <h3>Research Talk – Quick Aid</h3>
        <p>Research Talk competition at Adhiparasakthi Engineering College. Cash Prize.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">SECOND PRIZE</span>
        <h3>E-Gadget Poster Presentation</h3>
        <p>"E-Gadget Chronicle: Space Communication and ECE's Role in Space Technology."</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">SECOND PRIZE</span>
        <h3>Key Crack – NCEAIQCN'25</h3>
        <p>National Level Conference, S.K.P. Engineering College. Cash Prize.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">SECOND PRIZE</span>
        <h3>Circuit Debugging Competition</h3>
        <p>Organized by IETE Student Forum, Engineers' Day 2025, IFET College of Engineering.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">FIRST PRIZE</span>
        <h3>Health Idea Contest – World Health Day 2025</h3>
        <p>IFET College of Engineering, organized by NSS, YRC and Anti-Drug Club.</p>
      </div>
    </div>

    <div className="achievement-card">
      <Trophy size={25}/>
      <div>
        <span className="achievement-rank">SECOND PRIZE</span>
        <h3>Paper Presentation</h3>
        <p>PERI Institute of Technology. Cash Prize.</p>
      </div>
    </div>

    <div className="achievement-card featured-achievement">
      <Trophy size={28}/>
      <div>
        <span className="achievement-rank">SPECIAL RECOGNITION · 2026</span>
        <h3>IFET Pride Icon Award</h3>
        <p>Received the IFET Pride Icon Award at Vibez 2026 for outstanding achievements during the annual day.</p>
      </div>
    </div>

  </div>
</section>


function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  
const achievements = [
  "First Prize in Basic Science Project – Latest Technology for Automatic Waste Segregation at SCIFARI’23 Project Expo (Cash Prize).",

  "Selected in the internal round of Smart India Hackathon for three consecutive years (2023, 2024 & 2025).",

  "Third and Second Prize in Elocution and Quiz Competition during World Space Week 2023, conducted by ISRO.",

  "Secured First, Second and Third Prizes in Elocution, Quiz and Speech Competitions on Digital Literacy, Peace, Unity and Women Empowerment.",

  "First Prize in Chess at the 27th Annual Sports Day 2025, IFET College of Engineering.",

  "Second Prize in Research Talk competition at Adhiparasakthi Engineering College for the project Quick Aid (Cash Prize).",

  "Second Prize in E-Gadget Poster Presentation for E-Gadget Chronicle: Space Communication and ECE’s Role in Space Technology.",

  "Second Prize in Key Crack event at NCEAIQCN’25 National Level Conference, S.K.P. Engineering College (Cash Prize).",

  "Second Prize in Circuit Debugging Competition, organized by IETE Student Forum, Engineers’ Day 2025, IFET College of Engineering.",

  "First Prize in Health Idea Contest, World Health Day 2025, IFET College of Engineering (organized by NSS, YRC & Anti-Drug Club).",

  "Second Prize in Paper Presentation, PERI Institute of Technology (Cash Prize).",

  "Received IFET Pride Icon Award (Vibez 2026) for outstanding achievements during annual day."
];

const certifications = [
  {
    title: "Java Full Stack Development",
    issuer: "Capgemini & TNS India Foundation",
    category: "Full Stack Development",
  },
  {
    title: "Alpha – DSA with Java",
    issuer: "Apna College",
    category: "Data Structures & Algorithms",
  },
  {
    title: "Full Stack Development",
    issuer: "Apna College",
    category: "Web Development",
  },
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    category: "Computer Networks",
  },
  {
    title: "Electric Vehicles – Two Days Workshop",
    issuer: "IIT Madras",
    category: "Workshop",
  },
];
const navItems = [
  { name: "Home", icon: House },
  { name: "About", icon: UserRound },
  { name: "Experience", icon: BriefcaseBusiness },
  { name: "Skills", icon: Code2 },
  { name: "Projects", icon: FolderOpen },
  { name: "Achievements", icon: Award },
  { name: "Certifications", icon: FileText },
  { name: "Contact", icon: Mail }
];


  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          D<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>

{navItems.map((item) => {
  const Icon = item.icon;

  return (
    <a
      key={item.name}
      href={`#${item.name.toLowerCase()}`}
      onClick={closeMenu}
      className="nav-link"
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{item.name}</span>
    </a>
  );
})}
</nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle color theme"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="#contact" className="nav-contact">
            Let's Talk <ArrowUpRight size={15} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="availability">
              <span className="status-dot" />
              Open to Software Developer Opportunities
            </div>

            <p className="eyebrow">HELLO, I'M</p>
            <h1>Dhanvanthene <span>S.</span></h1>

            <h2>Software Developer <br />
              <span>Java Backend & Full Stack Developer</span>
            </h2>

            <p className="hero-description">
              I build practical software solutions, full-stack applications
              and intelligent systems using Java, Spring Boot, React and AI technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={17} />
              </a>
              <a href="/resume.pdf" className="secondary-btn" target="_blank" rel="noreferrer">
                Resume <Download size={17} />
              </a>
            </div>

            <div className="social-links">
  <a
    href="https://github.com/Dhanvanthene18"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <Code2 />
  </a>

  <a
    href="https://linkedin.com/in/dhanvanthene18"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
    className="linkedin-icon"
  >
    in
  </a>

  <a
    href="mailto:dhanasaravanan150603@gmail.com"
    aria-label="Email"
  >
    <Mail />
  </a>
</div>
          </motion.div>

          <motion.div
            className="hero-photo-area"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="photo-glow" />
            <div className="photo-frame">
              <img
                src="/images/profile.webp"
               
                alt="Dhanvanthene S. - Software Developer"
              />
            </div>
            <div className="floating-card">
              <Code2 size={20} />
              <div>
                <strong>Developer</strong>
                <small>Building & Learning</small>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <h3>Turning ideas into practical solutions.</h3>
              <p>
                I'm an Electronics and Communication Engineering graduate
                from IFET College of Engineering, with Honors in Artificial
                Intelligence and Machine Learning.
              </p>
              <p>
                My interests include Java backend development, full-stack
                engineering and building AI-powered applications. I enjoy
                solving problems, learning technologies and developing
                applications that address real-world needs.
              </p>
              <p>
                I'm looking forward to contributing to engineering teams
                where I can grow as a software developer and build reliable applications.
              </p>
            </div>

            <div className="education-card">
              <GraduationCap size={30} />
              <p className="eyebrow">EDUCATION</p>
              <h3>B.E. Electronics & Communication Engineering</h3>
              <p>IFET College of Engineering, Villupuram</p>
              <div className="education-meta">
                <span>2022 – 2026</span>
                <strong>CGPA: 8.4</strong>
              </div>
              <span className="honors">Honors in Artificial Intelligence & Machine Learning</span>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>Technical <span>Skills</span></h2>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skill-card" key={category}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map(skill => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
            <h2>Experience & <span>Training</span></h2>
          </div>

          <div className="timeline">
            {experience.map((item, index) => (
              <motion.article
                className="timeline-card"
                key={item.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="timeline-icon"><Briefcase size={19} /></div>
                <div>
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.company} · {item.place}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="eyebrow">WHAT I'VE BUILT</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-subtitle">
              A selection of projects showcasing my development and problem-solving skills.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="skill-tags">
                  {project.tech.map(tech => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-footer">
                  <span>Project Overview</span>
                  <ExternalLink size={17} />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="section-heading">
            <p className="eyebrow">MILESTONES</p>
            <h2>Achievements & <span>Recognition</span></h2>
          </div>
          <div className="achievement-grid">
            {achievements.map((achievement, index) => (
              <div className="achievement-card" key={index}>
                <Trophy size={22} />
                <p>{achievement}</p>
              </div>
            ))}
          </div>
        </section>

<section id="certifications" className="section">
  <div className="section-heading">
    <p className="eyebrow">LEARNING & DEVELOPMENT</p>
    <h2>
      Certifications & <span>Training</span>
    </h2>
  </div>

  <div className="certification-grid">
    {certifications.map((cert, index) => (
      <div className="certification-card" key={index}>
        <div className="certification-icon">
          <span>✦</span>
        </div>

        <p className="certification-category">
          {cert.category}
        </p>

        <h3>{cert.title}</h3>

        <p className="certification-issuer">
          {cert.issuer}
        </p>

        <div className="certification-footer">
          <span>Verified Learning</span>
          <span>↗</span>
        </div>
      </div>
    ))}
  </div>
</section>


        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>Let's Build Something <span>Great.</span></h2>
            <p className="section-subtitle">
              Interested in working together or discussing an opportunity?
              I'd be happy to connect.
            </p>
          </div>
          <a href="mailto:dhanasaravanan150603@gmail.com" className="primary-btn">
            Get in Touch <Mail size={17} />
          </a>
          <div className="contact-links">
            <a href="mailto:dhanasaravanan150603@gmail.com">dhanasaravanan150603@gmail.com</a>
            <a href="https://linkedin.com/in/dhanvanthene18" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
            <a href="https://github.com/Dhanvanthene18" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">D<span>.</span></a>
        <p>Designed & built by Dhanvanthene S. © {new Date().getFullYear()}</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
