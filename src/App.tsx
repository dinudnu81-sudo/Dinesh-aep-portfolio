import { useState, useRef, RefObject, useEffect } from 'react';
import Hero from './components/Hero';
import Creator from './components/Creator';
import TheCraft from './components/TheCraft';
import SelectedWorks from './components/SelectedWorks';
import FrameByFrame from './components/FrameByFrame';
import Showreel from './components/Showreel';
import Experience from './components/Experience';
import FinalCredits from './components/FinalCredits';
import CaseStudyModal from './components/CaseStudyModal';
import Particles from './components/Particles';
import { Project } from './types';
import { saveVideoBlob, getVideoBlob, deleteVideoBlob, getAllVideoKeys } from './lib/videoDb';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectVideos, setProjectVideos] = useState<Record<string, string>>({});
  const [showreelVideoSrc, setShowreelVideoSrc] = useState<string>('/videos/apple-product-animation.mp4');

  // Load persisted videos from LocalStorage and IndexedDB on startup
  useEffect(() => {
    async function loadPersistedVideos() {
      try {
        // 1. Load from LocalStorage (pasted links/paths)
        const storedProjectLinks = localStorage.getItem('local_project_videos');
        const storedShowreelLink = localStorage.getItem('local_showreel_video');
        
 const loadedVideos: Record<string, string> = {
  "lyrical-edits": "/videos/lover.mp4",
  "wedding-films": "/videos/arere-manasa-parallax-edit.mp4",
  "motion-graphics": "/videos/apple-product-animation.mp4",
  "motion-graphics-2": "/videos/iphone-mograph.mp4",
  "movie-trailers": "/videos/majili-edit.mp4",
  "talking-heads": "/videos/hi-nanna.mp4",
};
      let latestShowreelUrl = storedShowreelLink || '/videos/bhagyashri-chikiri-cut.mp4';

        // 2. Load from IndexedDB (uploaded local file Blobs)
        const keys = await getAllVideoKeys();
        for (const key of keys) {
          const blob = await getVideoBlob(key);
          if (blob) {
            const url = URL.createObjectURL(blob);
            if (key === 'showreel') {
              if (!storedShowreelLink) {
                latestShowreelUrl = url;
              }
            } else {
              if (!loadedVideos[key]) {
                loadedVideos[key] = url;
              }
            }
          }
        }

        setProjectVideos(loadedVideos);

        // Fallback: If we don't have a custom showreel link, use the last loaded project video.
        if (latestShowreelUrl === 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4') {
          const projectKeys = Object.keys(loadedVideos);
          if (projectKeys.length > 0) {
            latestShowreelUrl = loadedVideos[projectKeys[projectKeys.length - 1]];
          }
        }

        setShowreelVideoSrc(latestShowreelUrl);
      } catch (err) {
        console.error('Failed to load persisted videos on startup:', err);
      }
    }

    loadPersistedVideos();
  }, []);

  const handleVideoUpload = async (projectId: string, file: File) => {
    const url = URL.createObjectURL(file);
    setProjectVideos(prev => ({ ...prev, [projectId]: url }));
    setShowreelVideoSrc(url);
    await saveVideoBlob(projectId, file);

    // Remove text URL from local storage because file upload takes precedence
    const storedProjectLinks = localStorage.getItem('local_project_videos');
    if (storedProjectLinks) {
      const parsed = JSON.parse(storedProjectLinks);
      delete parsed[projectId];
      localStorage.setItem('local_project_videos', JSON.stringify(parsed));
    }
  };

  const handleVideoUrlChange = async (projectId: string, url: string) => {
    setProjectVideos(prev => {
      const updated = { ...prev, [projectId]: url };
      // Save text-based URLs/paths to localStorage for multi-device/refresh stability
      const storedProjectLinks = localStorage.getItem('local_project_videos');
      const parsed = storedProjectLinks ? JSON.parse(storedProjectLinks) : {};
      if (url) {
        parsed[projectId] = url;
      } else {
        delete parsed[projectId];
      }
      localStorage.setItem('local_project_videos', JSON.stringify(parsed));
      return updated;
    });

    if (url) {
      setShowreelVideoSrc(url);
      await deleteVideoBlob(projectId);
    }
  };

  const handleVideoRemove = async (projectId: string) => {
    const videoToRevoke = projectVideos[projectId];
    if (videoToRevoke && videoToRevoke.startsWith('blob:')) {
      URL.revokeObjectURL(videoToRevoke);
    }
    
    setProjectVideos(prev => {
      const updated = { ...prev };
      delete updated[projectId];
      return updated;
    });
    await deleteVideoBlob(projectId);

    // Also remove from local storage
    const storedProjectLinks = localStorage.getItem('local_project_videos');
    if (storedProjectLinks) {
      const parsed = JSON.parse(storedProjectLinks);
      delete parsed[projectId];
      localStorage.setItem('local_project_videos', JSON.stringify(parsed));
    }
    
    setShowreelVideoSrc(current => {
      if (current === videoToRevoke) {
        const remaining = Object.entries(projectVideos)
          .filter(([id]) => id !== projectId)
          .map(([, url]) => url);
        return remaining.length > 0 ? remaining[remaining.length - 1] : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4';
      }
      return current;
    });
  };

  const handleShowreelVideoSrcChange = async (src: string, file?: File) => {
    setShowreelVideoSrc(src);
    if (file) {
      await saveVideoBlob('showreel', file);
      localStorage.removeItem('local_showreel_video');
    } else {
      if (src && src !== 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4') {
        localStorage.setItem('local_showreel_video', src);
        await deleteVideoBlob('showreel');
      } else {
        localStorage.removeItem('local_showreel_video');
        await deleteVideoBlob('showreel');
      }
    }
  };

  // Smooth scroll refs
  const creatorSectionRef = useRef<HTMLDivElement>(null);
  const worksSectionRef = useRef<HTMLDivElement>(null);
  const showreelSectionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (elementRef: RefObject<HTMLDivElement | null>) => {
    if (elementRef.current) {
      elementRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-luxury-black text-ivory selection:bg-gold-light selection:text-luxury-black overflow-hidden font-sans">
      {/* 1. Global Analog Film Grain overlay */}
      <div className="film-grain" />

      {/* 2. Delicate ambient light leaks and floating dust particles */}
      <Particles />

      {/* 3. Opening Titles (Hero) */}
      <Hero 
        onExploreClick={() => scrollToSection(worksSectionRef)} 
        onShowreelClick={() => scrollToSection(showreelSectionRef)} 
      />

      {/* 4. The Creator Introduction */}
      <div ref={creatorSectionRef} className="relative border-t border-gold-light/5">
        <Creator />
      </div>

      {/* 5. The Craft (Skills & Services Cards) */}
      <div className="relative border-t border-gold-light/5 bg-luxury-gray/10">
        <TheCraft />
      </div>

      {/* 6. Selected Works Showcase */}
      <div ref={worksSectionRef} className="relative border-t border-gold-light/5">
        <SelectedWorks 
          onProjectSelect={(proj) => setSelectedProject(proj)} 
          projectVideos={projectVideos}
          onVideoUpload={handleVideoUpload}
          onVideoRemove={handleVideoRemove}
          onVideoUrlChange={handleVideoUrlChange}
        />
      </div>

      {/* 7. Frame by Frame (The Creative Process & interactive comparison sliders) */}
      <div className="relative border-t border-gold-light/5 bg-luxury-gray/15">
        <FrameByFrame />
      </div>

      {/* 8. Showreel (Large cinematic widescreen embedded reel) */}
      <div ref={showreelSectionRef} className="relative border-t border-gold-light/5">
        <Showreel 
          videoSrc={showreelVideoSrc}
          onVideoSrcChange={handleShowreelVideoSrcChange}
        />
      </div>

      {/* 9. Experience & Education Timeline */}
      <div className="relative border-t border-gold-light/5 bg-luxury-gray/10">
        <Experience />
      </div>

      {/* 10. Final Credits Footer, quote & start project inquiry drawer */}
      <FinalCredits />

      {/* 11. Fullscreen Cinematic Case Study Modal */}
      <CaseStudyModal 
        project={selectedProject} 
        projectVideos={projectVideos}
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}

