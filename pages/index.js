import Head from "next/head";
import Image from "next/image";
import { AiFillLinkedin, AiFillGithub, AiOutlineMail } from "react-icons/ai";
import athi from "../public/avatar.png";
import { profile, about, experience, skills, projects } from "../data/profile";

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
        <meta name="description" content={`${profile.name}, ${profile.title}. ${profile.tagline}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="p-4 sm:p-10 bg-sky-100 min-h-screen">
        <div className="mx-auto max-w-5xl bg-gradient-to-b from-blue-300 to-purple-300 rounded-3xl overflow-hidden">
          {/* Hero */}
          <section className="shadow-2xl px-6 py-10 text-center">
            <nav className="flex justify-center sm:justify-start gap-8 text-4xl text-gray-800 pb-10">
              <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
                <AiFillGithub />
              </a>
              <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <AiFillLinkedin />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <AiOutlineMail />
              </a>
            </nav>
            <h1 className="text-5xl md:text-7xl font-medium text-blue-600">{profile.name}</h1>
            <p className="text-2xl md:text-4xl py-4 text-gray-900">{profile.title}</p>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-800 leading-8">
              {profile.tagline}
            </p>
            <div className="relative mx-auto mt-10 bg-orange-200 rounded-full w-64 h-64 md:w-80 md:h-80 overflow-hidden">
              <Image src={athi} alt={profile.name} fill className="object-cover" priority />
            </div>
          </section>

          {/* About */}
          <section className="shadow-2xl px-6 py-16">
            <SectionHeading>About</SectionHeading>
            <div className="max-w-3xl mx-auto space-y-5 text-lg md:text-xl leading-8 text-gray-800">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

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
            <div className="loom">
              <iframe
                src="https://www.loom.com/embed/9766a9278ac24dacbbd21cbf1a113f87?sid=9de22041-2f95-405d-b6fb-81056039b9e8"
                allowFullScreen
                className="loom-frame"
              ></iframe>
            </div>
            <div className="loom">
              <iframe
                src="https://www.loom.com/embed/19d66eb756724041b496459f667802ca?sid=ba357b58-3a65-4c66-bcdf-8660b2bbbfaf"
                allowFullScreen
                className="loom-frame"
              ></iframe>
            </div>
            <div className="loom">
              <iframe
                src="https://www.loom.com/embed/3c2f2ca01b4c40bbae6922d616a3895d?sid=8846f3bd-96fb-453e-9738-f663eda3cc04"
                allowFullScreen
                className="loom-frame"
              ></iframe>
            </div>
            <div className="loom">
              <iframe
                src="https://www.loom.com/embed/21fdda05d04643ce86dc354c4f344e91"
                allowFullScreen
                className="loom-frame"
              ></iframe>
            </div>
          </section>

          <footer className="px-6 py-10 text-center text-gray-800">
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
