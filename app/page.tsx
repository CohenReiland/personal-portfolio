import Navbar from "@/components/navbar/Navbar";
import HomeSection from "@/components/home/HomeSection";
import AboutSection from "@/components/about/AboutSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import { getRunningStats } from "@/services/garmin";
import { getPinnedRepos } from "@/services/github";

// Rebuild the page at most once an hour
export const revalidate = 3600;

export default async function Home() {
  // If Garmin stats fail then show the missing data message
  const runningStats = await getRunningStats().catch((error) => {
    console.error(error);
    return null;
  });

  // If GitHub fails show the link to my profile
  const pinnedRepos = await getPinnedRepos().catch((error) => {
    console.error(error);
    return [];
  });

  return (
    <div className="min-h-screen bg-background transition-colors pt-16 md:pt-0 md:pl-19">
      <Navbar />
      <HomeSection runningStats={runningStats} />
      <AboutSection runningStats={runningStats} />
      <SkillsSection />
      <ProjectsSection repos={pinnedRepos} />
      <ContactSection />
      <Footer />
    </div>
  );
}
