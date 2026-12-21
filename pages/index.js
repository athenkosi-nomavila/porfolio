import Head from "next/head";
import Hero from "../components/Hero";
import SelectedWork from "../components/SelectedWork";
import SideProjects from "../components/SideProjects";
import { profile, skills } from "../data/profile";

function SectionHeading({ children }) {
  return (
    <h2 className="text-4xl md:text-5xl font-medium text-center text-gray-900 pb-10">
      {children}
    </h2>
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
        <SelectedWork />
        <SideProjects />

        <div className="bg-sand p-4 sm:p-10">
        <div className="mx-auto max-w-5xl">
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
