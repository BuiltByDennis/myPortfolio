import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, Layers, Lock } from "lucide-react";
import { getProjectById, projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: "Project not found — Dennis Nyaaba" };
  return {
    title: `${project.title} — Dennis Nyaaba`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Dennis Nyaaba`,
      description: project.description,
      url: `https://www.dennisme.xyz/projects/${project.id}`,
      type: "website",
    },
  };
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  const otherProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto py-12 md:py-20 space-y-12">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to projects
      </Link>

      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary/10 border border-primary/20 text-primary">
            {project.category}
          </span>
          {project.isPrivate && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-foreground/60">
              <Lock className="w-3 h-3" />
              Private repo — showcased as a case study
            </span>
          )}
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          {project.title}
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-3xl">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl transition-colors"
          >
            View on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl border border-white/10 transition-colors"
          >
            Work with me
          </Link>
        </div>
        {project.isPrivate && (
          <p className="text-sm text-foreground/50 max-w-2xl">
            This repository is private, so the code isn&apos;t public. This page is the
            showcase — what the project does, how it is built, and what it has shipped.
          </p>
        )}
      </header>

      {project.longDescription && (
        <section className="glass-panel p-8 md:p-10 rounded-3xl border-t border-l border-white/10">
          <h2 className="text-2xl font-semibold text-white mb-4">About this project</h2>
          <p className="text-foreground/75 leading-relaxed">{project.longDescription}</p>
        </section>
      )}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-3xl border-t border-l border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
            <Cpu className="w-4 h-4" />
            <span>Architecture</span>
          </div>
          <p className="text-foreground/80 leading-relaxed">{project.systemArchitecture}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 text-slate-300 border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl border-t border-l border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
            <Layers className="w-4 h-4" />
            <span>Key outcomes</span>
          </div>
          <ul className="space-y-2">
            {project.projectOutcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2 text-sm text-foreground/80">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent/70" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
          {project.highlights && (
            <ul className="space-y-2 mt-4 pt-4 border-t border-white/5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-foreground/70">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary/70" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white mb-6">More projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherProjects.map((other) => (
            <Link
              key={other.id}
              href={`/projects/${other.id}`}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group"
            >
              <h3 className="font-semibold text-white group-hover:text-primary transition-colors">
                {other.title}
              </h3>
              <p className="text-sm text-foreground/60 mt-2 line-clamp-2">{other.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
