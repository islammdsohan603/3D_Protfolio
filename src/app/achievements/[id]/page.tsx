
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Terminal,
  Layers,
  FileBadge,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AchievementDetailCanvas from "./AchievementDetailCanvas";
import AchievementImageTilt from "./AchievementImageTilt";

export interface AchievementDetailData {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  batch: string;
  credentialId?: string;
  issueDate: string;
  validity: string;
  badgeLabel: string;
  gradient: string;
  image: string;
  description: string;
  verificationUrl: string;
  variant: "cyan-violet" | "indigo-emerald" | "amber-cyan";
  scope: string[];
  milestones: string[];
  metrics: { label: string; value: string }[];
}
export interface AchievementDetailData {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  batch: string;
  credentialId?: string;
  issueDate: string;
  validity: string;
  badgeLabel: string;
  gradient: string;
  image: string;
  description: string;
  verificationUrl: string;
  variant: "cyan-violet" | "indigo-emerald" | "amber-cyan";
  scope: string[];
  milestones: string[];
  metrics: { label: string; value: string }[];
}

const ACHIEVEMENTS_MAP: Record<string, AchievementDetailData> = {
  blackbelt: {
    id: "blackbelt",
    title: "Programming Hero BLACKBELT Developer",
    subtitle:
      "Top-Tier Honor for Technical Mastery, Architectural Excellence & Rapid Execution",
    organization: "Programming Hero",
    batch: "Batch 13",
    credentialId: "PH-B13-BLACKBELT-SOHAN",
    issueDate: "October 2024",
    validity: "Valid Till Oct 2026 (Lifetime Status)",
    badgeLabel: "Blackbelt Developer",
    gradient:
      "bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300",
    image: "/blackbelt.png",
    verificationUrl: "https://web.programming-hero.com",
    variant: "amber-cyan",
    description:
      "Awarded the prestigious BLACKBELT title by Programming Hero for achieving top-tier scores, exceptional code quality, rapid problem solving, and building complex end-to-end full-stack applications.",
    scope: [
      "React.js Architecture",
      "Next.js App Router",
      "TypeScript",
      "Node.js & Express.js",
      "MongoDB",
      "System Architecture",
      "AI Integration",
      "Tailwind CSS",
      "JWT & OAuth",
      "CI/CD Deployment",
    ],
    milestones: [
      "Achieved top-tier performance in Batch 13",
      "Consistent high scores in full-stack milestones",
      "Built complex full-stack applications",
      "Demonstrated strong problem-solving skills",
    ],
    metrics: [
      { label: "Recognition", value: "BLACKBELT" },
      { label: "Graduation Cohort", value: "Batch 13" },
      { label: "Curriculum Score", value: "Top Tier" },
      { label: "Status", value: "Verified Active" },
    ],
  },

  certificate: {
    id: "certificate",
    title: "Certificate of Completion with Excellence",
    subtitle: "Complete Web Development Course (Batch 13, WEB13-0641)",
    organization: "Programming Hero",
    batch: "Batch 13",
    credentialId: "WEB13-0641",
    issueDate: "September 2024",
    validity: "Official Verified Certificate",
    badgeLabel: "Top Graduate / Excellence",
    gradient:
      "bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400",
    image: "/cartificat.png",
    verificationUrl: "https://web.programming-hero.com",
    variant: "cyan-violet",
    description:
      "Completed the comprehensive web development program covering frontend and backend development, authentication, database management, and production deployment.",
    scope: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "Vercel Deployment",
    ],
    milestones: [
      "Completed the Programming Hero Web Development Course",
      "Delivered multiple milestone projects",
      "Learned full-stack development",
      "Successfully earned the completion certificate",
    ],
    metrics: [
      { label: "Credential ID", value: "WEB13-0641" },
      { label: "Graduation Cohort", value: "Batch 13" },
      { label: "Distinction", value: "Excellence" },
      { label: "Status", value: "Verified Official" },
    ],
  },

  "programming-hero-level-2": {
    id: "programming-hero-level-2",
    title: "Programming Hero Level 2",
    subtitle:
      "Advancing Software Engineering Skills Through Structured Learning & Practical Development",
    organization: "Programming Hero",
    batch: "Level 2",
    issueDate: "November 2026",
    validity: "Currently Enrolled",
    badgeLabel: "Level 2 Student",
    gradient:
      "bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500",
    image: "https://i.ibb.co.com/p6248HX9/Software-Engnear.png",
    verificationUrl: "https://next.programming-hero.com/",
    variant: "indigo-emerald",
    description:
      "I am excited to announce that I have enrolled in Programming Hero Level 2. This marks another important step in my journey toward becoming a skilled Software Engineer. I am committed to strengthening my programming knowledge, improving my problem-solving abilities, and growing through continuous learning and practical development.",
    scope: [
      "Advanced Software Engineering",
      "Problem Solving",
      "Practical Development",
      "Technical Skill Development",
      "Continuous Learning",
    ],
    milestones: [
      "Successfully enrolled in Programming Hero Level 2",
      "Continuing my journey toward becoming a Software Engineer",
      "Committed to improving technical and problem-solving skills",
    ],
    metrics: [
      { label: "Organization", value: "Programming Hero" },
      { label: "Program", value: "Level 2" },
      { label: "Learning Status", value: "Enrolled" },
      { label: "Journey", value: "In Progress" },
    ],
  },
};

// Backward-compatible route aliases
ACHIEVEMENTS_MAP["blackbelt-dev"] = ACHIEVEMENTS_MAP.blackbelt;
ACHIEVEMENTS_MAP["completion-excellence"] =
  ACHIEVEMENTS_MAP.certificate;

export async function generateStaticParams() {
  return Object.keys(ACHIEVEMENTS_MAP).map((id) => ({
    id,
  }));
}

export default async function AchievementDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const achievement = ACHIEVEMENTS_MAP[id];

  if (!achievement) {
    notFound();
  }

  const isEnrollment = id === "programming-hero-level-2";

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-[#08090a] dark:text-zinc-100">
      <AchievementDetailCanvas variant={achievement.variant} />

      {/* Background Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)]" />

      <Navbar />

      <div className="relative z-10 mx-auto w-11/12 max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 md:px-8 md:pt-36 md:pb-24">

        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/#achievements"
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-xs font-mono text-slate-700 shadow-sm transition-all hover:border-cyan-400 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300 dark:hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-cyan-500 transition-transform group-hover:-translate-x-1" />
            Back to Achievements Showcase
          </Link>
        </div>

        {/* Header */}
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 bg-gradient-to-br from-amber-500/10 via-cyan-500/10 to-transparent blur-3xl" />

          <div className="relative z-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono text-cyan-400">
                <Terminal className="h-3.5 w-3.5" />
                {isEnrollment
                  ? "CURRENT LEARNING JOURNEY"
                  : "OFFICIAL CREDENTIAL SHOWCASE"}
              </div>

              <a
                href={achievement.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-mono font-semibold text-zinc-200 transition-all hover:border-cyan-400 hover:bg-zinc-800"
              >
                <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                Visit Programming Hero
              </a>
            </div>

            <h1 className="mb-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {achievement.title}
            </h1>

            <p className="mb-6 max-w-4xl text-base font-light leading-relaxed text-zinc-300 sm:text-lg">
              {achievement.subtitle}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-4">
              {achievement.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    {metric.label}
                  </p>
                  <p className="text-base font-bold font-mono text-cyan-400 sm:text-lg">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

          {/* Left Column */}
          <div className="space-y-6 lg:col-span-6">
            <AchievementImageTilt
              src={achievement.image}
              alt={achievement.title}
              badgeLabel={achievement.badgeLabel}
              gradient={achievement.gradient}
            />

            {/* Credential Information */}
            <section className="space-y-4 rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
                <FileBadge className="h-4 w-4" />
                {isEnrollment
                  ? "Enrollment Information"
                  : "Credential Information"}
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs font-mono sm:grid-cols-2">

                <div className="space-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3.5">
                  <p className="uppercase text-zinc-500">
                    Organization
                  </p>
                  <p className="text-sm font-semibold text-zinc-200">
                    {achievement.organization}
                  </p>
                </div>

                <div className="space-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3.5">
                  <p className="uppercase text-zinc-500">
                    {isEnrollment ? "Enrollment Date" : "Issue Date"}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-zinc-200">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {achievement.issueDate}
                  </p>
                </div>

                {achievement.credentialId && (
                  <div className="space-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3.5 sm:col-span-2">
                    <p className="uppercase text-zinc-500">
                      Credential ID
                    </p>
                    <p className="break-all text-sm font-bold text-amber-400">
                      {achievement.credentialId}
                    </p>
                  </div>
                )}

                <div className="space-y-1 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3.5 sm:col-span-2">
                  <p className="uppercase text-zinc-500">
                    Status
                  </p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {achievement.validity}
                  </p>
                </div>
              </div>

              <a
                href={achievement.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-indigo-500"
              >
                <ExternalLink className="h-4 w-4" />
                Visit Official Programming Hero Portal
              </a>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-8 lg:col-span-6">

            {/* Overview */}
            <section className="space-y-4 rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 shadow-xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <Award className="h-4 w-4" />
                {isEnrollment
                  ? "Learning Journey"
                  : "Achievement Background"}
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white">
                {isEnrollment
                  ? "About This Learning Journey"
                  : "About This Credential"}
              </h2>

              <p className="text-sm font-light leading-relaxed text-zinc-300 sm:text-base">
                {achievement.description}
              </p>
            </section>

            {/* Milestones */}
            <section className="space-y-5 rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 shadow-xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                {isEnrollment ? "Learning Milestones" : "Key Milestones"}
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white">
                {isEnrollment
                  ? "My Learning Goals"
                  : "Demonstrated Competencies"}
              </h2>

              <div className="space-y-3">
                {achievement.milestones.map((milestone) => (
                  <div
                    key={milestone}
                    className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="text-xs font-light leading-relaxed text-zinc-300 sm:text-sm">
                      {milestone}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Scope */}
            <section className="space-y-5 rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 shadow-xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
                <Layers className="h-4 w-4" />
                {isEnrollment
                  ? "Learning Focus"
                  : `Technical Scope (${achievement.scope.length} Domains)`}
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white">
                {isEnrollment
                  ? "Areas of Development"
                  : "Curriculum Scope & Tech Stack"}
              </h2>

              <div className="flex flex-wrap gap-2.5">
                {achievement.scope.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-mono text-cyan-300 shadow-xs transition-colors hover:border-cyan-500/40"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-400" />
                    {item}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
