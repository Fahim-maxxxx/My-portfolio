import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Journey } from "@/components/Journey";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getGitHubRepos } from "@/lib/github";

export const revalidate = 86400;

export default async function HomePage() {
  const { repos, totalPublicRepos } = await getGitHubRepos();

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main id="main-content">
        <Hero />
        <Ticker />
        <About totalPublicRepos={totalPublicRepos} />
        <Skills />
        <Work repos={repos} />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
