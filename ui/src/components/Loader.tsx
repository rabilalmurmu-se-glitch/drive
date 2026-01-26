import React from "react";

type StretchLoaderProps = {
  className?: string;
};

const StretchLoader: React.FC<StretchLoaderProps> = ({ className = "" }) => {
  return (
    <div className={`flex gap-1 ${className}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="
            h-5 w-1
            bg-[rgb(var(--color-accent))]
            rounded-full
            animate-[stretch_1s_ease-in-out_infinite]
          "
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
};

export default StretchLoader;
