import Head from "next/head";
import Hero from "../components/Hero";
import { profile, experience, skills, projects, earlierProjects } from "../data/profile";

function SectionHeading({ children }) {
  return (
    <h2 className="text-4xl md:text-5xl font-medium text-center text-gray-900 pb-10">
      {children}
    </h2>
  );
}

function Points({ points }) {
  return (
    <ul className="list-disc pl-5 space-y-2 text-gray-800 leading-7">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

function Tag({ children }) {
  return (
    <span className="inline-block rounded-full bg-white/70 px-3 py-1 text-sm text-gray-800">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div>
      <Head>
        <title>{`${profile.name} | ${profile.title}`}</title>
        <meta name="description" content={`${profile.name}, ${profile.title}. ${profile.intro}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="bg-forest text-ink">
        <Hero />

        <div className="bg-sand p-4 sm:p-10">
        <div className="mx-auto max-w-5xl">
          {/* Experience */}
          <section className="shadow-2xl px-6 py-16">
            <SectionHeading>Experience</SectionHeading>
            <div className="max-w-3xl mx-auto space-y-12">
              {experience.map((job) => (
                <article key={job.role + job.company}>
                  <h3 className="text-2xl font-medium text-gray-900">{job.role}</h3>
                  <p className="text-lg text-gray-800">{job.company}</p>
                  <p className="text-sm text-gray-700 pb-4">
                    {job.dates}
                    {job.stack ? ` · ${job.stack}` : ""}
                    {job.link ? (
                      <>
                        {" · "}
                        <a href={job.link.href} target="_blank" rel="noreferrer" className="underline">
                          {job.link.label}
                        </a>
                      </>
                    ) : null}
                  </p>
                  {job.points ? <Points points={job.points} /> : null}
                  {job.projects
                    ? job.projects.map((project) => (
                        <div key={project.name} className="pt-4">
                          <h4 className="text-lg font-medium text-gray-900">{project.name}</h4>
                          <p className="text-sm text-gray-700 pb-3">{project.stack}</p>
                          <Points points={project.points} />
                        </div>
                      ))
                    : null}
                </article>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="shadow-2xl px-6 py-16">
            <SectionHeading>Skills</SectionHeading>
            <div className="max-w-3xl mx-auto space-y-6">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <h3 className="font-medium text-gray-900 pb-2">{skill.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="shadow-2xl px-6 py-16">
            <SectionHeading>Projects</SectionHeading>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col rounded-2xl bg-white/60 p-6 shadow-lg hover:bg-white/80 transition"
                >
                  <h3 className="text-xl font-medium text-gray-900">{project.name}</h3>
                  <p className="py-3 text-gray-800 leading-7 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                  <span className="pt-4 text-sm text-blue-700 underline">View on GitHub</span>
                </a>
              ))}
            </div>
          </section>

          {/* Earlier projects */}
          <section className="shadow-2xl px-6 py-16">
            <SectionHeading>Earlier projects</SectionHeading>
            <div className="grid gap-10 md:grid-cols-2">
              {earlierProjects.map((project) => (
                <div key={project.name}>
                  <h3 className="text-xl font-medium text-gray-900">{project.name}</h3>
                  <p className="pb-4 text-gray-800">{project.description}</p>
                  <div className="loom">
                    <iframe
                      src={project.loom}
                      title={`${project.name} walkthrough`}
                      allowFullScreen
                      className="loom-frame"
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="px-6 py-10 text-center text-gray-800">
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
          </footer>
        </div>
        </div>
      </main>
    </div>
  );
}
