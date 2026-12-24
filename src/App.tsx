import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import AmbientBackdrop from './components/AmbientBackdrop';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ResumeSection from './components/ResumeSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CertificateModal from './components/CertificateModal';
import CvModal from './components/CvModal';
import PhotoFolderModal from './components/PhotoFolderModal';
import { Project, Certificate, PROJECTS } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isPhotoFolderOpen, setIsPhotoFolderOpen] = useState(false);

  const handleSelectProject = (project: Project) => {
    if (project.isFolder) {
      setIsPhotoFolderOpen(true);
    } else {
      setSelectedProject(project);
    }
  };

  const handleWatchFilm = () => {
    const filmProject = PROJECTS.find((p) => p.id === 'film-karya') || PROJECTS[0];
    setSelectedProject(filmProject);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0A0A] text-[#FFFFFF] selection:bg-white selection:text-[#0A0A0A] font-sans">
        {/* Global Ambient Parallax Grid, Beams & Card Spotlight Controller */}
        <AmbientBackdrop />

        {/* Top Fixed Header */}
        <Navbar onOpenCvModal={() => setIsCvModalOpen(true)} />

        {/* Main Content Sections */}
        <main className="relative z-10">
          {/* Hero Section */}
          <Hero onWatchFilm={handleWatchFilm} />

          {/* Marquee Banner 1 */}
          <MarqueeTicker />

          {/* About Section & Philosophy */}
          <AboutSection />

          {/* Services & Capabilities Matrix */}
          <ServicesSection />

          {/* Marquee Banner 2 (Reverse kinetic motion) */}
          <MarqueeTicker reverse />

          {/* Experience & Education Timelines */}
          <ResumeSection onOpenCvModal={() => setIsCvModalOpen(true)} />

          {/* Certificates & Accreditations Showcase */}
          <CertificatesSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />

          {/* Portofolio Karya & Dokumentasi Resmi */}
          <PortfolioSection
            onSelectProject={handleSelectProject}
            onOpenPhotoFolder={() => setIsPhotoFolderOpen(true)}
          />

          {/* Contact & Inquiry Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <div className="relative z-10">
          <Footer />
        </div>

        {/* Interactive Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <PhotoFolderModal
          isOpen={isPhotoFolderOpen}
          onClose={() => setIsPhotoFolderOpen(false)}
        />

        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />

        <CvModal
          isOpen={isCvModalOpen}
          onClose={() => setIsCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
