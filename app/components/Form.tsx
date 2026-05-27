"use client";
import React, { use, useEffect, useRef, useState } from "react";
import {
  Briefcase,
  GraduationCap,
  User,
  FolderGit2,
  Award,
  Sparkles,
} from "lucide-react";
import { CvData } from "./CVPreview";
import { Document, Page as PdfPage, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { useImproveBullet } from "../hooks/useImproveBullet";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type ExperienceEntry = CvData["experience"][number];
type EducationEntry = CvData["education"][number];
type ProjectEntry = CvData["projects"][number];
type CertEntry = CvData["certifications"][number];
type SkillEntry = CvData["skills"][number];

const defaultCvData: CvData = {
  name: "",
  email: "",
  phone: "",
  location: "",
  portfolioUrl: "",
  portfolioLabel: "Portfolio",
  education: [{ institution: "", degree: "", period: "", bullets: [""] }],
  experience: [
    { company: "", role: "", period: "", location: "", bullets: [""] },
  ],
  projects: [{ name: "", url: "", bullets: [""] }],
  certifications: [{ name: "", url: "" }],
  skills: [{ label: "", value: "" }],
};

// ── BulletInput ───────────────────────────────────────────────────────────────
function BulletInput({
  bullets,
  onChange,
  placeholder,
  context,
}: {
  bullets: string[];
  onChange: (bullets: string[]) => void;
  placeholder?: string;
  context?: { role?: string; company?: string };
}) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { improve, loadingIndex } = useImproveBullet();
  const [prevBullets, setPrevBullets] = useState<string[] | null>(null);

  const updateBullet = (index: number, value: string) => {
    const updated = [...bullets];
    updated[index] = value;
    onChange(updated);
  };

  const addBullet = (afterIndex: number) => {
    const updated = [...bullets];
    updated.splice(afterIndex + 1, 0, "");
    onChange(updated);
    setTimeout(() => inputRefs.current[afterIndex + 1]?.focus(), 0);
  };

  const removeBullet = (index: number) => {
    if (bullets.length === 1) return;
    const updated = bullets.filter((_, i) => i !== index);
    onChange(updated);
    setTimeout(() => inputRefs.current[Math.max(0, index - 1)]?.focus(), 0);
  };

  const handleImprove = async (index: number) => {
    const improved = await improve(bullets[index], index, context);
    if (improved) {
      setPrevBullets([...bullets]);
      const updated = [...bullets];
      updated[index] = improved;
      onChange(updated);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-xs text-gray-700 font-medium">
          Bullet Points
        </label>
        {prevBullets && (
          <button
            type="button"
            onClick={() => {
              onChange(prevBullets);
              setPrevBullets(null);
            }}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            ↩ Undo AI changes
          </button>
        )}
      </div>
      {bullets.map((bullet, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="text-gray-400 text-sm shrink-0 pl-1">•</span>
          <input
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            value={bullet}
            placeholder={placeholder ?? "Write a bullet point..."}
            onChange={(e) => updateBullet(i, e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter") {
                e.preventDefault();
                addBullet(i);
              }
              if (
                e.key === "Backspace" &&
                bullet === "" &&
                bullets.length > 1
              ) {
                e.preventDefault();
                removeBullet(i);
              }
            }}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:border-smartcv-primary focus:ring-2 focus:ring-smartcv-primary/20 transition-all duration-200 bg-white"
          />

          {/* AI Button */}
          <button
            type="button"
            onClick={() => handleImprove(i)}
            disabled={loadingIndex === i || !bullet.trim()}
            title="Improve with AI"
            className="shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-smartcv-primary to-smartcv-secondary flex items-center justify-center text-white hover:opacity-90 transition-opacity disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            {loadingIndex === i ? (
              <svg
                className="animate-spin"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
              </svg>
            )}
          </button>

          {bullets.length > 1 && (
            <button
              type="button"
              onClick={() => removeBullet(i)}
              className="text-red-400 hover:text-red-600 transition-colors text-xs shrink-0 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() => addBullet(bullets.length - 1)}
        className="text-xs text-smartcv-primary-dark border border-smartcv-primary/40 px-3 py-1.5 rounded-xl hover:bg-smartcv-primary/10 transition-colors cursor-pointer w-fit"
      >
        + Add bullet
      </button>
    </div>
  );
}

// ── InputField ────────────────────────────────────────────────────────────────
function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs text-gray-700 font-medium px-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.preventDefault();
        }}
        className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:border-smartcv-primary focus:ring-2 focus:ring-smartcv-primary/20 transition-all duration-200 bg-white w-full"
      />
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
function Section({
  icon,
  title,
  children,
  onAdd,
  addLabel,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  onAdd?: () => void;
  addLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row gap-2 items-center justify-between">
        <div className="flex flex-row gap-2 items-center">
          {icon}
          <h1 className="font-main text-lg text-smartcv-primary-dark font-semibold">
            {title}
          </h1>
        </div>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="text-xs font-semibold text-smartcv-primary-dark border border-smartcv-primary/40 px-3 py-1.5 rounded-xl hover:bg-smartcv-primary/10 transition-colors cursor-pointer"
          >
            {addLabel}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

// ── EntryCard ─────────────────────────────────────────────────────────────────
function EntryCard({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove?: () => void;
}) {
  return (
    <div className="bg-smartcv-primary/10 w-full rounded-2xl flex flex-col gap-3 px-5 py-5 relative">
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-3 right-4 text-xs text-red-400 hover:text-red-600 transition-colors cursor-pointer"
        >
          Remove
        </button>
      )}
      {children}
    </div>
  );
}

// ── Form ──────────────────────────────────────────────────────────────────────
export default function Form({
  onChange,
}: {
  onChange: (data: CvData) => void;
}) {
  const [data, setData] = useState<CvData>(defaultCvData);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const pendingRef = useRef<CvData | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const update = (updated: Partial<CvData>) => {
    const next = { ...data, ...updated };
    setData(next);
    pendingRef.current = next;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (pendingRef.current) onChange(pendingRef.current);
    }, 500);
  };

  const handleFirstName = (v: string) => {
    setFirstName(v);
    update({ name: `${v} ${lastName}`.trim() });
  };
  const handleLastName = (v: string) => {
    setLastName(v);
    update({ name: `${firstName} ${v}`.trim() });
  };

  const updateExperience = (
    index: number,
    field: keyof ExperienceEntry,
    value: string | string[]
  ) => {
    update({
      experience: data.experience.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp
      ),
    });
  };
  const addExperience = () =>
    update({
      experience: [
        ...data.experience,
        { company: "", role: "", period: "", location: "", bullets: [""] },
      ],
    });
  const removeExperience = (index: number) =>
    update({ experience: data.experience.filter((_, i) => i !== index) });

  const updateEducation = (
    index: number,
    field: keyof EducationEntry,
    value: string | string[]
  ) => {
    update({
      education: data.education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      ),
    });
  };
  const addEducation = () =>
    update({
      education: [
        ...data.education,
        { institution: "", degree: "", period: "", bullets: [""] },
      ],
    });
  const removeEducation = (index: number) =>
    update({ education: data.education.filter((_, i) => i !== index) });

  const updateProject = (
    index: number,
    field: keyof ProjectEntry,
    value: string | string[]
  ) => {
    update({
      projects: data.projects.map((proj, i) =>
        i === index ? { ...proj, [field]: value } : proj
      ),
    });
  };
  const addProject = () =>
    update({
      projects: [...data.projects, { name: "", url: "", bullets: [""] }],
    });
  const removeProject = (index: number) =>
    update({ projects: data.projects.filter((_, i) => i !== index) });

  const updateCert = (index: number, field: keyof CertEntry, value: string) => {
    update({
      certifications: data.certifications.map((cert, i) =>
        i === index ? { ...cert, [field]: value } : cert
      ),
    });
  };
  const addCert = () =>
    update({ certifications: [...data.certifications, { name: "", url: "" }] });
  const removeCert = (index: number) =>
    update({
      certifications: data.certifications.filter((_, i) => i !== index),
    });

  const updateSkill = (
    index: number,
    field: keyof SkillEntry,
    value: string
  ) => {
    update({
      skills: data.skills.map((skill, i) =>
        i === index ? { ...skill, [field]: value } : skill
      ),
    });
  };
  const addSkill = () =>
    update({ skills: [...data.skills, { label: "", value: "" }] });
  const removeSkill = (index: number) =>
    update({ skills: data.skills.filter((_, i) => i !== index) });

  return (
    <div className="min-h-screen bg-white rounded-3xl w-3xl max-w-lg mt-5 flex flex-col gap-6 px-5 py-5">
      <Section
        icon={<User size={20} color="#13666e" />}
        title="Personal Details"
      >
        <div className="flex flex-row gap-2">
          <InputField
            label="First Name"
            placeholder="John"
            value={firstName}
            onChange={handleFirstName}
          />
          <InputField
            label="Last Name"
            placeholder="Doe"
            value={lastName}
            onChange={handleLastName}
          />
        </div>
        <InputField
          label="Email Address"
          placeholder="john@example.com"
          type="email"
          value={data.email}
          onChange={(v) => update({ email: v })}
        />
        <InputField
          label="Phone"
          placeholder="0300-1234567"
          value={data.phone}
          onChange={(v) => update({ phone: v })}
        />
        <InputField
          label="Location"
          placeholder="Lahore, Pakistan"
          value={data.location}
          onChange={(v) => update({ location: v })}
        />
        <InputField
          label="Portfolio URL"
          placeholder="https://yourportfolio.com"
          value={data.portfolioUrl ?? ""}
          onChange={(v) => update({ portfolioUrl: v })}
        />
      </Section>

      <Section
        icon={<GraduationCap size={20} color="#13666e" />}
        title="Education"
        onAdd={addEducation}
        addLabel="+ Add School"
      >
        {data.education.map((edu, i) => (
          <EntryCard
            key={i}
            onRemove={
              data.education.length > 1 ? () => removeEducation(i) : undefined
            }
          >
            <InputField
              label="Institution"
              placeholder="University of Punjab"
              value={edu.institution}
              onChange={(v) => updateEducation(i, "institution", v)}
            />
            <InputField
              label="Degree"
              placeholder="BSc Computer Science"
              value={edu.degree}
              onChange={(v) => updateEducation(i, "degree", v)}
            />
            <InputField
              label="Period"
              placeholder="2020 — 2024"
              value={edu.period}
              onChange={(v) => updateEducation(i, "period", v)}
            />
            <BulletInput
              bullets={
                edu.bullets && edu.bullets.length > 0 ? edu.bullets : [""]
              }
              onChange={(b) => updateEducation(i, "bullets", b)}
              placeholder="CGPA: 3.8/4.0"
            />
          </EntryCard>
        ))}
      </Section>

      <Section
        icon={<Briefcase size={20} color="#13666e" />}
        title="Work Experience"
        onAdd={addExperience}
        addLabel="+ Add Job"
      >
        {data.experience.map((exp, i) => (
          <EntryCard
            key={i}
            onRemove={
              data.experience.length > 1 ? () => removeExperience(i) : undefined
            }
          >
            <InputField
              label="Job Title"
              placeholder="Software Engineer"
              value={exp.role}
              onChange={(v) => updateExperience(i, "role", v)}
            />
            <InputField
              label="Company"
              placeholder="TechNova Solutions"
              value={exp.company}
              onChange={(v) => updateExperience(i, "company", v)}
            />
            <InputField
              label="Period"
              placeholder="2022 — Present"
              value={exp.period}
              onChange={(v) => updateExperience(i, "period", v)}
            />
            <InputField
              label="Location"
              placeholder="Remote"
              value={exp.location ?? ""}
              onChange={(v) => updateExperience(i, "location", v)}
            />
            <BulletInput
              bullets={
                exp.bullets && exp.bullets.length > 0 ? exp.bullets : [""]
              }
              onChange={(b) => updateExperience(i, "bullets", b)}
              placeholder="Built X using Y..."
              context={{ role: exp.role, company: exp.company }}
            />
          </EntryCard>
        ))}
      </Section>

      <Section
        icon={<FolderGit2 size={20} color="#13666e" />}
        title="Projects"
        onAdd={addProject}
        addLabel="+ Add Project"
      >
        {data.projects.map((proj, i) => (
          <EntryCard
            key={i}
            onRemove={
              data.projects.length > 1 ? () => removeProject(i) : undefined
            }
          >
            <InputField
              label="Project Name"
              placeholder="ShopEase"
              value={proj.name}
              onChange={(v) => updateProject(i, "name", v)}
            />
            <InputField
              label="URL (optional)"
              placeholder="https://github.com/you/project"
              value={proj.url ?? ""}
              onChange={(v) => updateProject(i, "url", v)}
            />
            <BulletInput
              bullets={
                proj.bullets && proj.bullets.length > 0 ? proj.bullets : [""]
              }
              onChange={(b) => updateProject(i, "bullets", b)}
              placeholder="Built with NextJS and Stripe..."
            />
          </EntryCard>
        ))}
      </Section>

      <Section
        icon={<Award size={20} color="#13666e" />}
        title="Certifications"
        onAdd={addCert}
        addLabel="+ Add Certification"
      >
        {data.certifications.map((cert, i) => (
          <EntryCard
            key={i}
            onRemove={
              data.certifications.length > 1 ? () => removeCert(i) : undefined
            }
          >
            <InputField
              label="Certification Name"
              placeholder="AWS Certified Developer"
              value={cert.name}
              onChange={(v) => updateCert(i, "name", v)}
            />
            <InputField
              label="URL (optional)"
              placeholder="https://coursera.org/cert/xyz"
              value={cert.url ?? ""}
              onChange={(v) => updateCert(i, "url", v)}
            />
          </EntryCard>
        ))}
      </Section>

      <Section
        icon={<Sparkles size={20} color="#13666e" />}
        title="Skills & Interests"
        onAdd={addSkill}
        addLabel="+ Add Row"
      >
        {data.skills.map((skill, i) => (
          <EntryCard
            key={i}
            onRemove={data.skills.length > 1 ? () => removeSkill(i) : undefined}
          >
            <InputField
              label="Category"
              placeholder="Technologies"
              value={skill.label}
              onChange={(v) => updateSkill(i, "label", v)}
            />
            <InputField
              label="Values"
              placeholder="ReactJS; NextJS; TailwindCSS"
              value={skill.value}
              onChange={(v) => updateSkill(i, "value", v)}
            />
          </EntryCard>
        ))}
      </Section>
    </div>
  );
}
