import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { Footer } from '@/components/ui/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <ProjectsSection />
      <Footer />
    </main>
  );
}
