import { useNavigate } from "react-router-dom";

export const PosterImage = ({ poster, to }) => {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-full max-w-xs aspect-[9/16] cursor-pointer overflow-hidden"
      onClick={() => navigate(to)}
    >
      {/* Poster Image */}
      <img
        src={poster}
        alt="Poster"
        className="w-full h-full object-cover"
      />

      {/* Play Icon Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="32" fill="rgba(0,0,0,0.4)" />
          <polygon points="26,20 48,32 26,44" fill="#fff" />
        </svg>
      </div>
    </div>
  );
};
