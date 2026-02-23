import { useRef, useState, useEffect } from "react";

export const VideoPlayer = ({ src, poster }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPoster, setShowPoster] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Pause other videos when this one starts
  useEffect(() => {
    const handleGlobalPlay = (e) => {
      if (videoRef.current && e.detail !== videoRef.current) {
        videoRef.current.pause();
      }
    };
    window.addEventListener("custom-video-play", handleGlobalPlay);
    return () => {
      window.removeEventListener("custom-video-play", handleGlobalPlay);
    };
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
    setShowPoster(false);
    videoRef.current.play();
    window.dispatchEvent(new CustomEvent("custom-video-play", { detail: videoRef.current }));
  };

  const handlePause = () => {
    setIsPlaying(false);
    videoRef.current.pause();
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleSliderChange = (e) => {
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = Math.floor(secs % 60);
    return h > 0
      ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
      : `${m}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(
        !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement)
      );
    };
    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  const handleFullscreen = () => {
    const container = videoRef.current.parentElement;
    if (!isFullscreen) {
      window.dispatchEvent(new CustomEvent("custom-video-play", { detail: videoRef.current }));
      if (container.requestFullscreen) container.requestFullscreen();
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  // 🎨 Styling
  const accent = "#facc15";

  return (
    <div className="relative w-full max-w-sm mx-auto aspect-[9/14] rounded-lg overflow-hidden shadow-lg bg-black">
      {showPoster && poster && (
        <div
          className="absolute inset-0 w-full h-full flex items-center justify-center z-10 cursor-pointer"
          onClick={handlePlay}
        >
          <img src={poster} alt="Video poster" className="w-full h-full object-cover rounded-lg" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="drop-shadow-lg">
              <circle cx="32" cy="32" r="32" fill="rgba(0,0,0,0.5)" />
              <polygon points="26,20 48,32 26,44" fill="#fff" />
            </svg>
          </div>
        </div>
      )}

      <video
        ref={videoRef}
        src={src}
        className={`w-full h-full ${showPoster ? "invisible" : "visible"} rounded-lg`}
        controls={false}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onPlay={handlePlay}
        onPause={handlePause}
        onTimeUpdate={handleTimeUpdate}
        poster={poster}
        style={{ objectFit: "cover", zIndex: showPoster ? 1 : 20 }}
      />

      {!showPoster && (
        <div className="absolute bottom-0 left-0 w-full px-2 pb-2 flex items-center gap-2 z-30">
          {/* Play / Pause */}
          <button className="p-1" onClick={isPlaying ? handlePause : handlePlay}>
            {isPlaying ? (
              <svg width="18" height="18" fill="none" stroke={accent} strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="6" y="6" width="4" height="12" />
                <rect x="14" y="6" width="4" height="12" />
              </svg>
            ) : (
              <svg width="18" height="18" fill="none" stroke={accent} strokeWidth="1.5" viewBox="0 0 24 24">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            )}
          </button>

          {/* Progress */}
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={handleSliderChange}
            style={{ accentColor: accent }}
            className="w-full h-1 rounded-lg"
          />

          {/* Time */}
          <span className="text-xs text-white w-14 text-right">{formatTime(currentTime)}</span>
          <span className="text-xs text-white w-14 text-right">-{formatTime(duration - currentTime)}</span>

          {/* Passport Copy Download */}
          {window.location.pathname.includes('/client/') && (
            <button
              className="p-1"
              onClick={() => {
                // This is a bit hacky but we don't want to pass too many props
                // We'll find the download link in the parent if needed or just use a generic way
                const downloadLink = document.querySelector('a[href*="passports"]');
                if (downloadLink) downloadLink.click();
              }}
              title="Download Passport Copy"
            >
              <svg width="20" height="20" fill="none" stroke={accent} strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M12 15l-3-3m0 0l3-3m-3 3h8M4 17a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10z" />
              </svg>
            </button>
          )}

          {/* Fullscreen */}
          <button className="p-1" onClick={handleFullscreen}>
            {isFullscreen ? (
              <svg width="20" height="20" fill="none" stroke={accent} strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M9 9L4 4M15 9l5-5M9 15l-5 5M15 15l5 5" />
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke={accent} strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 4h6V2H2v8h2V4zm16 0h-6V2h8v8h-2V4zm0 16h-6v2h8v-8h-2v6zm-16 0h6v2H2v-8h2v6z" />
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
