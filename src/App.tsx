import { useEffect } from 'react';
import { LivingSystemsCanvas } from './components/LivingSystemsCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutMethodologySection } from './components/AboutMethodologySection';
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { TeamCollaborationsSection } from './components/TeamCollaborationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { PerspectivesProvider } from './context/PerspectivesContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InitialLoadingSplash } from './components/InitialLoadingSplash';

const PAGES = {
  '/': { title: 'Home', heading: '', description: '' },
  '/projects': { title: 'Projects', heading: 'Selected work & product systems', description: 'A closer look at products, experiments and technical systems—from live applications to initiatives in development.' },
  '/about': { title: 'About', heading: 'How I think, design and build', description: 'The principles, architecture methods and engineering decisions behind my work.' },
  '/network': { title: 'Network', heading: 'People behind the work', description: 'Leadership, collaborators, technical advisors and professional connections.' },
  '/perspectives': { title: 'Perspectives', heading: 'Perspectives from the community', description: 'Thoughts and feedback shared directly by visitors and peers.' },
  '/contact': { title: 'Contact', heading: 'Start a conversation', description: 'For product collaboration, technical discussions and professional opportunities.' },
} as const;

function PageIntro({ heading, description }: { heading: string; description: string }) {
  if (!heading) return null;
  return (
    <section className="relative z-10 pt-16 sm:pt-24 pb-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#35D6E8] mb-4">Chinaza Joseph / Portfolio</p>
        <h1 className="max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[#F1F5F9]">{heading}</h1>
        <p className="max-w-2xl mt-5 text-sm sm:text-base leading-relaxed text-[#B8C5D6]">{description}</p>
        <div className="mt-8 h-px w-24 bg-gradient-to-r from-[#35D6E8] to-transparent" />
      </div>
    </section>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\\/+$/, '') || '/';
  const page = PAGES[currentPath as keyof typeof PAGES] ?? PAGES['/'];
  useEffect(() => {
    document.title = page.title === 'Home' ? 'Chinaza Joseph | Founder & AI Systems Architect' : page.title + ' | Chinaza Joseph';
  }, [page.title]);

  return (
    <PerspectivesProvider>
      <div className="relative min-h-screen bg-[#090D14] text-[#F1F5F9] overflow-x-clip">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#35D6E8] focus:text-[#090D14] focus:font-semibold">Skip to main content</a>
        <ErrorBoundary sectionName="Loading animation"><InitialLoadingSplash /></ErrorBoundary>
        <ErrorBoundary sectionName="3D systems background"><LivingSystemsCanvas /></ErrorBoundary>
        <ErrorBoundary sectionName="Navigation"><Navbar currentPath={currentPath} /></ErrorBoundary>
        <main id="main-content" className="relative z-10">
          <PageIntro heading={page.heading} description={page.description} />
          {currentPath === '/' && <ErrorBoundary sectionName="Introduction"><HeroSection /></ErrorBoundary>}
          {currentPath === '/projects' && <><ErrorBoundary sectionName="Projects showcase"><ProjectsShowcaseSection /></ErrorBoundary><ErrorBoundary sectionName="Capabilities"><CapabilitiesSection /></ErrorBoundary></>}
          {currentPath === '/about' && <ErrorBoundary sectionName="About and methodology"><AboutMethodologySection /></ErrorBoundary>}
          {currentPath === '/network' && <ErrorBoundary sectionName="Team and collaborations"><TeamCollaborationsSection /></ErrorBoundary>}
          {currentPath === '/perspectives' && <ErrorBoundary sectionName="Shared perspectives"><TestimonialsSection /></ErrorBoundary>}
          {currentPath === '/contact' && <><ErrorBoundary sectionName="Frequently asked questions"><FAQSection /></ErrorBoundary><ErrorBoundary sectionName="Contact and professional opportunities"><ContactFooterSection /></ErrorBoundary></>}
        </main>
      </div>
    </PerspectivesProvider>
  );
}
