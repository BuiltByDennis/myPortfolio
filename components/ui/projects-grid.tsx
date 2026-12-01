import Link from "next/link";
import { ArrowUpRight, ArrowRight, Cpu, Layers, CheckCircle2, Lock } from "lucide-react";
import { projectsData } from "@/data/projects";

export type ProjectFilter = "all" | "live" | "fintech" | "ai-offline";

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All (6)" },
  { id: "live", label: "Live Apps" },
  { id: "fintech", label: "Fintech" },
  { id: "ai-offline", label: "AI & Offline" },
];

const badgeToneClasses: Record<string, string> = {
  purple: "text-purple-300 bg-purple-500/10 border-purple-500/30",
  pink: "text-pink-300 bg-pink-500/10 border-pink-500/30",
  teal: "text-teal-300 bg-teal-500/10 border-teal-500/30",
};

function filterProjects(filter: ProjectFilter) {
  if (filter === "all") return projectsData;
  return projectsData.filter((p) => p.filterGroups?.includes(filter));
}

/** Compact card from the mobile design: title, badge, short copy, two tags, case-study link. */
function MobileProjectCard({ project }: { project: (typeof projectsData)[number] }) {
  const badgeTone = badgeToneClasses[project.badgeTone ?? "purple"];
  return (
    <article className="relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[15px] font-bold leading-snug tracking-tight text-white">
          <Link href={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-white/5 p-1.5 text-foreground/70 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={`View ${project.title} on GitHub`}
        >
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {project.badge && (
        <p
          className={`mt-2.5 inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeTone}`}
        >
          {project.badge}
        </p>
      )}

      <p className="mt-3 line-clamp-3 text-[13px] leading-snug text-foreground/70">
        {project.cardDescription ?? project.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {(project.cardTags ?? project.techTags.slice(0, 2)).map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/5 bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <Link
        href={`/projects/${project.id}`}
        className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:text-accent"
      >
        Case study
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </article>
  );
}

export function ProjectsGrid({ filter = "all" }: { filter?: ProjectFilter }) {
  const filteredProjects = filterProjects(filter);

  if (filteredProjects.length === 0) {
    return (
      <div className="py-20 text-center text-foreground/50">
        No projects found for this filter.
      </div>
    );
  }

  return (
    <>
      {/* Mobile: 2-column compact cards, as designed */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {filteredProjects.map((project) => (
          <MobileProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Desktop: rich cards with architecture + outcomes (unchanged) */}
      <div className="hidden grid-cols-2 gap-6 md:grid xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group relative overflow-hidden rounded-3xl bg-white/5 p-[1px] transition-colors duration-500 hover:bg-gradient-to-br hover:from-primary hover:to-accent"
          >
            {/* Hover Glow Effect */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"></div>

            <div className="relative z-10 flex h-full flex-col justify-between rounded-3xl border border-white/5 bg-background/90 p-6 backdrop-blur-xl transition-colors group-hover:border-transparent sm:p-8">
              <div>
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent">
                    <Link href={`/projects/${project.id}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white/5 p-2 text-foreground transition-colors hover:bg-white/10 hover:text-white"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>

                {project.isPrivate && (
                  <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-foreground/60">
                    <Lock className="h-3 w-3" />
                    Private repo — showcased as a case study
                  </p>
                )}

                <p className="mb-6 text-sm leading-relaxed text-foreground/70">
                  {project.description}
                </p>

                {/* System Architecture */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Cpu className="h-4 w-4" />
                    <span>Architecture</span>
                  </div>
                  <p className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-sm font-medium text-slate-300 transition-colors group-hover:border-primary/20">
                    {project.systemArchitecture}
                  </p>
                </div>

                {/* Outcomes */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    <Layers className="h-4 w-4" />
                    <span>Key Outcomes</span>
                  </div>
                  <ul className="space-y-1">
                    {project.projectOutcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Case Study Link */}
              <div className="mb-6 mt-2">
                <Link
                  href={`/projects/${project.id}`}
                  className="text-sm font-medium text-primary transition-colors hover:text-accent"
                >
                  Read the case study →
                </Link>
              </div>

              {/* Tech Tags */}
              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/5 pt-6">
                {project.techTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-white/5 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
