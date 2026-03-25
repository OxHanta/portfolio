import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { cn } from "@/lib/utils";

export function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const progress = (video.currentTime / video.duration) * 100;
      setProgress(progress);
    };

    const handleEnded = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);
    
    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const percent = x / bounds.width;
    videoRef.current.currentTime = percent * videoRef.current.duration;
  };

  return (
    <section id="reel" className="py-32 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display uppercase mb-4">Director's Reel</h2>
          <p className="text-muted-foreground font-sans tracking-wide">A compilation of visual experiments and commissioned works.</p>
        </motion.div>

        <motion.div 
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-video md:aspect-[21/9] bg-card rounded-xl overflow-hidden shadow-2xl shadow-black group"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            poster={`${import.meta.env.BASE_URL}images/project-6.png`}
            onClick={togglePlay}
          />

          {/* Big Center Play Button (Visible when paused) */}
          <div 
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-500 cursor-pointer",
              isPlaying ? "opacity-0" : "opacity-100"
            )}
            onClick={togglePlay}
          >
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-transform">
              <Play className="ml-1" size={32} />
            </div>
          </div>

          {/* Controls overlay */}
          <div className={cn(
            "absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-300",
            (isHovering || !isPlaying) ? "opacity-100" : "opacity-0"
          )}>
            
            {/* Progress Bar */}
            <div 
              className="w-full h-1.5 bg-white/20 rounded-full mb-6 cursor-pointer overflow-hidden group/bar"
              onClick={handleSeek}
            >
              <div 
                className="h-full bg-white relative transition-all duration-100"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full scale-0 group-hover/bar:scale-100 transition-transform" />
              </div>
            </div>

            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-6">
                <button onClick={togglePlay} className="hover:text-white/70 transition-colors">
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button onClick={toggleMute} className="hover:text-white/70 transition-colors">
                  {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-widest font-sans opacity-70">Showcase 2024</span>
                <button onClick={toggleFullscreen} className="hover:text-white/70 transition-colors ml-4">
                  <Maximize size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
