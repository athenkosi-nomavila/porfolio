import Image from "next/image";
import { projects, earlierProjects } from "../data/profile";

function ProjectCard({ project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-[20px] bg-forest-card p-[18px] transition-colors hover:bg-[#2A5548]"
    >
      {project.image ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#2F5C50]">
          <Image src={project.image} alt={`${project.name} screenshot`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
        </div>
      ) : null}
      <div className={`flex flex-1 flex-col ${project.image ? "pt-4" : "px-2 pt-2"}`}>
        <h3 className="font-serif text-2xl font-bold">{project.name}</h3>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 text-sm text-[#9FB3A9]">{project.stack.join(" · ")}</p>
        <span className="mt-auto inline-block pt-3 text-sm font-semibold text-warm group-hover:underline">
          View on GitHub ↗
        </span>
      </div>
    </a>
  );
}

export default function SideProjects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <h2 className="mb-8 font-serif text-[clamp(2rem,4vw,2.75rem)] font-bold">Side projects</h2>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      <details className="group mt-8 text-[0.9375rem] text-muted">
        <summary className="cursor-pointer list-none">
          Earlier: {earlierProjects.map((p) => p.name).join(", ")}.{" "}
          <span className="text-ink underline underline-offset-4">
            <span className="group-open:hidden">Watch the demos</span>
            <span className="hidden group-open:inline">Hide the demos</span>
          </span>
        </summary>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {earlierProjects.map((project) => (
            <div key={project.name}>
              <h3 className="font-serif text-xl font-bold text-ink">{project.name}</h3>
              <p className="mb-3 mt-1">{project.description}</p>
              <div className="loom">
                <iframe
                  src={project.loom}
                  title={`${project.name} walkthrough`}
                  loading="lazy"
                  allowFullScreen
                  className="loom-frame"
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}
