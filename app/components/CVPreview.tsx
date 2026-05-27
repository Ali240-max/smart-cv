"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
  pdf,
  Link,
} from "@react-pdf/renderer";
import {
  Document as PdfViewerDoc,
  Page as PdfViewerPage,
  pdfjs,
} from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export interface CvData {
  name: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl?: string;
  portfolioLabel?: string;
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
  portfolioUrl: "https://alifarooqi.netlify.app",
  portfolioLabel: " Portfolio",
  education: [
    {
      institution: "University of Chenab",
      degree: "Bachelor of Science in Software Engineering",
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
      url: "https://worldwise.vercel.app",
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
    { name: "Meta Front-End Developer", url: "https://coursera.org/cert/xyz" },
    { name: "Meta Back-End Developer", url: "https://coursera.org/cert/xyz" },
    { name: "Google Project Management", url: "https://coursera.org/cert/xyz" },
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

const C = { black: "#000000", link: "#1a0dab" };

const styles = StyleSheet.create({
  page: {
    fontFamily: "Times-Roman",
    fontSize: 10,
    color: C.black,
    paddingTop: 32,
    paddingBottom: 32,
    paddingLeft: 44,
    paddingRight: 44,
    lineHeight: 1.3,
  },
  // Fix 1: name style - add marginBottom
  name: {
    fontFamily: "Times-Bold",
    fontSize: 22,
    marginBottom: 15, // increase from 4
  },

  // Fix 2: contactRow - add marginBottom
  contactRow: {
    fontSize: 9.5,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6, // increase from 4
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: C.black,
    borderBottomStyle: "solid",
    marginBottom: 2,
  },
  sectionHeader: {
    fontFamily: "Times-Bold",
    fontSize: 10,
    textTransform: "uppercase",
    borderBottomWidth: 1,
    borderBottomColor: C.black,
    borderBottomStyle: "solid",
    paddingBottom: 1,
    marginTop: 10,
    marginBottom: 5,
    letterSpacing: 0.8,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  bold: { fontFamily: "Times-Bold", fontSize: 10 },
  italic: { fontFamily: "Times-Italic", fontSize: 9.5 },
  period: { fontSize: 9.5, textAlign: "right" },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
    paddingLeft: 8,
  },
  subBulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
    paddingLeft: 22,
  },
  bulletDot: { fontSize: 10, marginRight: 5, lineHeight: 1.3 },
  bulletText: { fontSize: 9.5, flex: 1, lineHeight: 1.3 },
  projectName: {
    fontFamily: "Times-Bold",
    fontSize: 10,
    color: C.link,
    textDecoration: "underline",
    marginBottom: 1,
  },
  certRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    paddingLeft: 4,
    marginTop: 2,
  },
  certLink: { fontSize: 9.5, color: C.link, textDecoration: "underline" },
  skillRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
    paddingLeft: 8,
  },
});

function SectionHeader({ title }: { title: string }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

function Bullet({ text, sub = false }: { text: string; sub?: boolean }) {
  const isStack = text.startsWith("Stack:");
  return (
    <View style={sub ? styles.subBulletRow : styles.bulletRow}>
      <Text style={styles.bulletDot}>{sub ? "o" : "\u2022"}</Text>
      <Text style={styles.bulletText}>
        {isStack ? (
          <>
            <Text style={{ fontFamily: "Times-Bold" }}>Stack:</Text>
            <Text>{text.replace("Stack:", "")}</Text>
          </>
        ) : (
          text
        )}
      </Text>
    </View>
  );
}

function CvDocument({ data }: { data: CvData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page} wrap={false}>
        {/* Name */}
        <Text style={styles.name}>{data.name}</Text>

        {/* Contact row */}
        <View style={styles.contactRow}>
          <Text style={{ fontSize: 9.5 }}>
            {data.email} | {data.phone} | {data.location} |
            {data.portfolioUrl && (
              <Link
                src={data.portfolioUrl}
                style={{
                  fontSize: 9.5,
                  color: C.link,
                  textDecoration: "underline",
                }}
              >
                {data.portfolioLabel ?? "Portfolio"}
              </Link>
            )}
          </Text>
        </View>

        {/* Divider separate from contact row so no overlap */}
        <View style={styles.divider} />

        {/* EDUCATION */}
        <SectionHeader title="Education" />
        {data.education.map((edu, i) => (
          <View key={i} style={{ marginBottom: 5 }}>
            <View style={styles.entryRow}>
              <Text style={styles.bold}>{edu.institution}</Text>
              <Text style={styles.period}>{edu.period}</Text>
            </View>
            <Text style={styles.italic}>{edu.degree}</Text>
            {edu.bullets?.map((b, j) => (
              <Bullet key={j} text={b} />
            ))}
          </View>
        ))}

        {/* WORK EXPERIENCE */}
        <SectionHeader title="Work Experience" />
        {data.experience.map((exp, i) => (
          <View key={i} style={{ marginBottom: 5 }}>
            <View style={styles.entryRow}>
              <Text style={styles.bold}>{exp.company}</Text>
              <Text style={styles.period}>{exp.period}</Text>
            </View>
            <View style={styles.entryRow}>
              <Text style={styles.italic}>{exp.role}</Text>
              {exp.location && (
                <Text style={[styles.italic, { textAlign: "right" }]}>
                  {exp.location}
                </Text>
              )}
            </View>
            {exp.bullets.map((b, j) =>
              b.startsWith("Stack:") ? (
                <Bullet key={j} text={b} sub />
              ) : (
                <Bullet key={j} text={b} />
              )
            )}
          </View>
        ))}

        {/* PROJECTS */}
        <SectionHeader title="Projects" />
        {data.projects.map((proj, i) => (
          <View key={i} style={{ marginBottom: 3 }}>
            {proj.url ? (
              <Link src={proj.url} style={styles.projectName}>
                {proj.name}
              </Link>
            ) : (
              <Text style={styles.projectName}>{proj.name}</Text>
            )}
            {proj.bullets.map((b, j) => (
              <Bullet key={j} text={b} />
            ))}
          </View>
        ))}

        {/* CERTIFICATIONS */}
        <SectionHeader title="Certifications" />
        <View style={styles.certRow}>
          {data.certifications.map((cert, i) =>
            cert.url ? (
              <Link key={i} src={cert.url} style={styles.certLink}>
                {cert.name}
              </Link>
            ) : (
              <Text key={i} style={styles.certLink}>
                {cert.name}
              </Text>
            )
          )}
        </View>

        {/* SKILLS & INTERESTS */}
        <SectionHeader title="Skills & Interests" />
        {data.skills.map((skill, i) => (
          <View key={i} style={styles.skillRow}>
            <Text style={styles.bulletDot}>{"\u2022"}</Text>
            <Text style={styles.bulletText}>
              <Text style={{ fontFamily: "Times-Bold" }}>{skill.label}: </Text>
              <Text>{skill.value}</Text>
            </Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

interface Props {
  data?: CvData;
}

export default function CvCanvas({ data = dummyData }: Props) {
  const [numPages, setNumPages] = useState(0);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState(900);

  useEffect(() => {
    const updateHeight = () => {
      if (iframeRef.current) {
        const width = iframeRef.current.offsetWidth;
        // A4 ratio: 842/595 = 1.4151
        setIframeHeight(Math.round(width * 1.4151));
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [pdfUrl]);

  useEffect(() => {
    let objectUrl: string;
    const generate = async () => {
      const blob = await pdf(<CvDocument data={data} />).toBlob();
      objectUrl = URL.createObjectURL(blob);
      setPdfUrl(objectUrl);
    };
    generate();
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [data]);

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
        <PDFDownloadLink
          document={<CvDocument data={data} />}
          fileName={`${data.name.replace(/\s+/g, "_")}_CV.pdf`}
          className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          style={{ backgroundColor: "#205779", textDecoration: "none" }}
        >
          {({ loading }) => (
            <>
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
              {loading ? "Preparing..." : "Download PDF"}
            </>
          )}
        </PDFDownloadLink>
      </div>

      {/* Preview */}
      {pdfUrl ? (
        <iframe
          ref={iframeRef}
          src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          style={{
            width: "100%",
            height: `${iframeHeight}px`, // dynamic A4 height
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
          }}
        />
      ) : (
        <div className="flex items-center justify-center h-96 rounded-2xl border border-gray-100 bg-gray-50">
          <span className="text-sm text-gray-400">Generating preview...</span>
        </div>
      )}

      {/* {pdfUrl ? (
        <div
          style={{
            backgroundColor: "#525659",
            borderRadius: "16px",
            padding: "24px 16px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            overflowY: "auto",
            maxHeight: "900px",
          }}
        >
          <PdfViewerDoc
            file={pdfUrl}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          >
            {Array.from({ length: numPages }, (_, i) => (
              <PdfViewerPage
                key={i}
                pageNumber={i + 1}
                width={600}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            ))}
          </PdfViewerDoc>
        </div>
      ) : (
        <div className="flex items-center justify-center h-96 rounded-2xl border border-gray-100 bg-gray-50">
          <span className="text-sm text-gray-400">Generating preview...</span>
        </div>
      )} */}
    </div>
  );
}
