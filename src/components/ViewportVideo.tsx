import { useEffect, useRef, useState } from 'react';

interface ViewportVideoProps {
  src: string;
  className?: string;
  id?: string;
}

export default function ViewportVideo({ src, className = '', id }: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
const [isLoaded, setIsLoaded] = useState(false);
const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Reset loaded state when src changes
    setIsLoaded(false);

    // Failsafe timeout to force visibility if browser events are delayed or blocked
    const failsafe = setTimeout(() => {
      setIsLoaded(true);
    }, 400);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (userInteracted) return;
          if (entry.isIntersecting) {
            // Play video if it is intersecting the viewport
            video.play().catch((err) => {
              // Ignore autoplay blocking errors gracefully
              console.log('Autoplay deferred or blocked:', err);
            });
          } else {
            // Pause video when out of viewport to preserve resources
            video.pause();
          }
        });
      },
      {
        threshold: 0.1, // trigger when 10% of the video is visible
      }
    );

    observer.observe(video);

    return () => {
      clearTimeout(failsafe);
      observer.unobserve(video);
      observer.disconnect();
    };
  }, [src]);

  return (
  <video
    id={id}
    ref={videoRef}
    src={src}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
     controls={userInteracted}
    className={`w-full h-full object-cover transition-opacity duration-[800ms] ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    } ${className}`}
    onLoadedData={() => setIsLoaded(true)}
    onLoadedMetadata={() => setIsLoaded(true)}
    onCanPlay={() => setIsLoaded(true)}
  onClick={(e) => {
  e.stopPropagation();

  setUserInteracted(true);

  const video = videoRef.current;
  if (!video) return;

  video.muted = false;

  video.play().catch((err) => {
    console.log(err);
  });
}}
/>
);
}