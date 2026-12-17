import Navbar from "@/components/navbar/Navbar";
import HomeSection from "@/components/home/HomeSection";
import { getStatPages } from "@/components/home/stats/statPages";
import AboutSection from "@/components/about/AboutSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import { getRunningStats } from "@/services/garmin";
import { getGitHubStats, getPinnedRepos } from "@/services/github";
import { getNeetCodeStats } from "@/services/neetcode";

// Rebuild the page at most once an hour
export const revalidate = 3600;

// The page still loads when a service is down, just without its data
function logError(error: unknown) {
  console.error(error);
  return null;
}

export default async function Home() {
  const [runningStats, gitHubStats, neetCodeStats, pinnedRepos] =
    await Promise.all([
      getRunningStats().catch(logError),
      getGitHubStats().catch(logError),
      getNeetCodeStats().catch(logError),
      getPinnedRepos().catch(logError),
    ]);

  const statPages = getStatPages(gitHubStats, neetCodeStats, runningStats);

  return (
    <div className="min-h-screen bg-background pt-16 md:pt-0 md:pl-19">
      <Navbar />
      <main>
        <HomeSection runningStats={runningStats} statPages={statPages} />
        <AboutSection runningStats={runningStats} />
        <SkillsSection />
        <ProjectsSection repos={pinnedRepos ?? []} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
