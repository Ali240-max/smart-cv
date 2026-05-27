"use client";
import React, { useRef } from "react";

export interface CvData {
  name: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl?: string;
  education: {
    institution: string;
    degree: string;
    period: string;
    bullets?: string[];
  }[];
  experience: {
    company: string;
    role: string;
    period: string;
    location?: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    url?: string;
    bullets: string[];
  }[];
  certifications: {
    name: string;
    url?: string;
  }[];
  skills: {
    label: string;
    value: string;
  }[];
}

const dummyData: CvData = {
  name: "Muhammad Ali Farooqi",
  email: "alifarooqipnb@gmail.com",
  phone: "0332-4471592",
  location: "Gujrat, Pakistan",
  portfolioUrl: "Portfolio",
  education: [
    {
      institution: "University of Chenab",
      degree: "Bachelor of Science in **Software Engineering**",
      period: "Expected: May 2027",
      bullets: [
        "CGPA: 3.7/4.0",
        "Finance Secretary of Adeeb Rizvi Serving Humanity Society since March 2024",
      ],
    },
    {
      institution: "Lahore Grammar School",
      degree: "FSc Pre-Engineering",
      period: "Sep 2021 – May 2023",
      bullets: ["Percentage: 85%"],
    },
    {
      institution: "Lahore Grammar School",
      degree: "Matriculation",
      period: "Sep 2019 – May 2021",
      bullets: ["Percentage: 99%"],
    },
  ],
  experience: [
    {
      company: "Elevvo Pathways",
      role: "Frontend Developer Intern",
      period: "Summer 2025",
      location: "Egypt, Remote",
      bullets: [
        "Built responsive, component-driven UIs using React.js, Tailwind CSS, and modern JavaScript (ES6+).",
        "Integrated APIs with Axios/Fetch, implemented state management using Context API/Redux, and optimized data handling with React Query.",
        "Stack: ReactJS, Tailwind CSS, React Router, Context API/Redux, React Query, Recharts, Framer Motion.",
        "Enhanced user experience by adding data visualization and smooth animations using Framer Motion.",
      ],
    },
  ],
  projects: [
    {
      name: "WorldWise",
      url: "#",
      bullets: [
        "Personal tracking application to keep log of cities and countries you have visited | Github",
      ],
    },
    {
      name: "Job Application Tracker",
      url: "#",
      bullets: [
        "An app to track your job applications created using ReactJS, Tailwind CSS and Redux | Github",
      ],
    },
    {
      name: "Freelance Dashboard",
      url: "#",
      bullets: [
        "A dashboard made for freelancers to track projects built with ReactJS, Tailwind CSS and ReCharts | Github",
      ],
    },
    {
      name: "Taskflow",
      url: "#",
      bullets: [
        "A fictional landing page for a software made with ReactJS and Tailwind CSS | Github",
      ],
    },
  ],
  certifications: [
    { name: "Meta Front-End Developer", url: "#" },
    { name: "Meta Back-End Developer", url: "#" },
    { name: "Google Project Management", url: "#" },
  ],
  skills: [
    {
      label: "Technologies",
      value:
        "JavaScript; ReactJS; NextJS; NodeJS; Express; MongoDB; ElectronJS; Tailwind CSS; Docker; Git; C++",
    },
    {
      label: "Soft Skills",
      value:
        "Problem Solving, Technical Documentation, Cross-Functional Communication, Time Management",
    },
    { label: "Languages", value: "English; Urdu; Japanese" },
    {
      label: "Interests",
      value: "Home Lab; Movies and TV Shows; Greek Philosophy",
    },
  ],
};

const FONT = '"Times New Roman", Times, serif';
const BLACK = "#000";
const LINK = "#1a0dab";

function SectionHeader({ title }: { title: string }) {
  return (
    <div
      style={{
        fontSize: "13px",
        fontWeight: "bold",
        textTransform: "uppercase",
        fontFamily: FONT,
        color: BLACK,
        borderBottom: "1.5px solid #000",
        marginTop: "16px",
        marginBottom: "8px",
        paddingBottom: "3px",
        letterSpacing: "0.04em",
        lineHeight: "1.4",
      }}
    >
      {title}
    </div>
  );
}

function Bullet({ text, sub = false }: { text: string; sub?: boolean }) {
  const isStack = text.startsWith("Stack:");
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "6px",
        marginTop: "3px",
        marginLeft: sub ? "16px" : "0px",
      }}
    >
      <span style={{ fontSize: "13px", lineHeight: "1.5", flexShrink: 0 }}>
        {sub ? "○" : "•"}
      </span>
      <span style={{ fontSize: "12.5px", lineHeight: "1.5", fontFamily: FONT }}>
        {isStack ? (
          <>
            <strong>Stack:</strong>
            {text.replace("Stack:", "")}
          </>
        ) : (
          text
        )}
      </span>
    </div>
  );
}

function DegreeLine({ degree }: { degree: string }) {
  if (degree.includes("**")) {
    const parts = degree.split("**");
    return (
      <div
        style={{
          fontStyle: "italic",
          fontSize: "13px",
          fontFamily: FONT,
          marginTop: "1px",
        }}
      >
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i}>{part}</strong>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </div>
    );
  }
  return (
    <div
      style={{
        fontStyle: "italic",
        fontSize: "13px",
        fontFamily: FONT,
        marginTop: "1px",
      }}
    >
      {degree}
    </div>
  );
}

interface Props {
  data?: CvData;
}

export default function CvCanvas({ data = dummyData }: Props) {
  const cvRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    const html2canvas = (await import("html2canvas")).default;
    const jsPDF = (await import("jspdf")).default;
    if (!cvRef.current) return;
    const canvas = await html2canvas(cvRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.name.replace(/\s+/g, "_")}_CV.pdf`);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        width: "100%",
      }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white rounded-2xl border border-gray-100 shadow-sm">
        <span className="text-sm text-gray-400 font-medium">CV Preview</span>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          style={{ backgroundColor: "#205779" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </button>
      </div>

      {/* CV Canvas */}
      <div
        style={{
          overflowX: "auto",
          borderRadius: "16px",
          border: "1px solid #e5e7eb",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          backgroundColor: "#f9fafb",
          padding: "16px",
        }}
      >
        <div
          ref={cvRef}
          style={{
            backgroundColor: "#fff",
            fontFamily: FONT,
            fontSize: "13px",
            color: BLACK,
            padding: "48px 52px",
            minWidth: "680px",
            lineHeight: "1.4",
          }}
        >
          {/* Name */}
          <div
            style={{
              fontSize: "28px",
              fontWeight: "bold",
              color: BLACK,
              marginBottom: "4px",
              fontFamily: FONT,
            }}
          >
            {data.name}
          </div>

          {/* Contact row */}
          <div
            style={{
              fontSize: "12px",
              color: BLACK,
              borderBottom: "1px solid #000",
              paddingBottom: "6px",
              marginBottom: "4px",
              fontFamily: FONT,
            }}
          >
            {data.email} | {data.phone} | {data.location}
            {data.portfolioUrl && (
              <>
                {" "}
                |{" "}
                <span style={{ color: LINK, textDecoration: "underline" }}>
                  {data.portfolioUrl}
                </span>
              </>
            )}
          </div>

          {/* EDUCATION */}
          <SectionHeader title="Education" />
          {data.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "8px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "13px",
                    fontFamily: FONT,
                  }}
                >
                  {edu.institution}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    whiteSpace: "nowrap",
                    marginLeft: "16px",
                    fontFamily: FONT,
                  }}
                >
                  {edu.period}
                </span>
              </div>
              <DegreeLine degree={edu.degree} />
              {edu.bullets?.map((b, j) => (
                <Bullet key={j} text={b} />
              ))}
            </div>
          ))}

          {/* WORK EXPERIENCE */}
          <SectionHeader title="Work Experience" />
          {data.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "8px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "13px",
                    fontFamily: FONT,
                  }}
                >
                  {exp.company}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    whiteSpace: "nowrap",
                    marginLeft: "16px",
                    fontFamily: FONT,
                  }}
                >
                  {exp.period}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontStyle: "italic",
                    fontSize: "12.5px",
                    fontFamily: FONT,
                  }}
                >
                  {exp.role}
                </span>
                {exp.location && (
                  <span
                    style={{
                      fontSize: "12px",
                      fontStyle: "italic",
                      whiteSpace: "nowrap",
                      marginLeft: "16px",
                      fontFamily: FONT,
                    }}
                  >
                    {exp.location}
                  </span>
                )}
              </div>
              {exp.bullets.map((b, j) =>
                b.startsWith("Stack:") ? (
                  <Bullet key={j} text={b} sub />
                ) : (
                  <Bullet key={j} text={b} />
                )
              )}
            </div>
          ))}

          {/* PROJECTS */}
          <SectionHeader title="Projects" />
          {data.projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: "4px" }}>
              <span
                style={{
                  color: LINK,
                  textDecoration: "underline",
                  fontWeight: "bold",
                  fontSize: "13px",
                  fontFamily: FONT,
                }}
              >
                {proj.name}
              </span>
              {proj.bullets.map((b, j) => (
                <Bullet key={j} text={b} />
              ))}
            </div>
          ))}

          {/* CERTIFICATIONS */}
          <SectionHeader title="Certifications" />
          <div
            style={{
              display: "flex",
              gap: "24px",
              flexWrap: "wrap",
              paddingLeft: "8px",
              marginTop: "2px",
            }}
          >
            {data.certifications.map((cert, i) => (
              <span
                key={i}
                style={{
                  color: LINK,
                  textDecoration: "underline",
                  fontSize: "12.5px",
                  fontFamily: FONT,
                }}
              >
                {cert.name}
              </span>
            ))}
          </div>

          {/* SKILLS & INTERESTS */}
          <SectionHeader title="Skills & Interests" />
          {data.skills.map((skill, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "6px",
                marginTop: "3px",
              }}
            >
              <span
                style={{ fontSize: "13px", lineHeight: "1.5", flexShrink: 0 }}
              >
                •
              </span>
              <span
                style={{
                  fontSize: "12.5px",
                  lineHeight: "1.5",
                  fontFamily: FONT,
                }}
              >
                <strong>{skill.label}:</strong> {skill.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
