import Head from "next/head";
import Hero from "../components/Hero";
import SelectedWork from "../components/SelectedWork";
import SideProjects from "../components/SideProjects";
import Contact from "../components/Contact";
import { profile } from "../data/profile";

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
        <Contact />
      </main>
    </div>
  );
}
