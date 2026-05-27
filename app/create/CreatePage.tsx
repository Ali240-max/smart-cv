"use client";

import React, { useState } from "react";
import InputField from "../components/InputField";
import dynamic from "next/dynamic";
import { CvData } from "../components/CVPreview";
import CVPreviewHTML from "../components/CVPreviewHTML";

export const revalidate = 0;

const Form = dynamic(() => import("../components/Form"), { ssr: false });
const CvPreview = dynamic(() => import("../components/CVPreview"), {
  ssr: false,
});

const defaultCvData: CvData = {
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  phone: "0300-1234567",
  location: "Lahore, Pakistan",
  portfolioUrl: "https://alexjohnson.dev",
  portfolioLabel: "Portfolio",
  education: [
    {
      institution: "University of the Punjab",
      degree: "Bachelor of Science in Computer Science",
      period: "Sep 2020 – May 2024",
      bullets: [
        "CGPA: 3.8/4.0",
        "Vice President of the Computer Science Society",
      ],
    },
    {
      institution: "City Grammar School",
      degree: "FSc Pre-Engineering",
      period: "Sep 2018 – May 2020",
      bullets: ["Percentage: 88%"],
    },
  ],
  experience: [
    {
      company: "TechNova Solutions",
      role: "Full Stack Developer Intern",
      period: "Summer 2023",
      location: "Karachi, Pakistan",
      bullets: [
        "Developed and maintained client-facing web apps using NextJS and Node.js.",
        "Collaborated with design team to implement pixel-perfect UI components.",
        "Stack: NextJS, TypeScript, Tailwind CSS, PostgreSQL, Prisma, REST APIs.",
        "Reduced page load time by 35% through code splitting and lazy loading.",
      ],
    },
  ],
  projects: [
    {
      name: "ShopEase",
      url: "https://github.com/alexj/shopease",
      bullets: [
        "A full-stack e-commerce platform built with NextJS and Stripe payments.",
      ],
    },
    {
      name: "TaskFlow",
      url: "https://github.com/alexj/taskflow",
      bullets: [
        "A Kanban-style project management tool built with ReactJS and Firebase.",
      ],
    },
  ],
  certifications: [
    { name: "AWS Certified Developer", url: "https://aws.amazon.com/cert/xyz" },
    { name: "Meta Front-End Developer", url: "https://coursera.org/cert/xyz" },
  ],
  skills: [
    {
      label: "Technologies",
      value:
        "JavaScript; TypeScript; ReactJS; NextJS; NodeJS; PostgreSQL; Tailwind CSS; Git",
    },
    {
      label: "Soft Skills",
      value:
        "Problem Solving, Team Collaboration, Technical Writing, Time Management",
    },
    { label: "Languages", value: "English; Urdu" },
    {
      label: "Interests",
      value: "Open Source; Hackathons; Chess; Science Fiction",
    },
  ],
};

const page = () => {
  const [cvData, setCvData] = useState<CvData>(defaultCvData);
  return (
    <div className="bg-gradient-to-b from-smartcv-primary/10 to-white min-h-screen w-full flex flex-row gap-10 mx-auto px-10 py-15">
      <div className=" flex flex-col gap-2">
        <h1 className="font-main text-3xl text-smartcv-primary-dark font-semibold max-sm:text-center max-sm:text-3xl ">
          Build your future
        </h1>
        <p className="text-slate-700 max-w-130 ">
          Every succesfull career starts with a professional story.
        </p>
        <Form onChange={setCvData} />
      </div>

      <CvPreview data={cvData} />
      {/* <CVPreviewHTML /> */}
    </div>
  );
};

export default page;
