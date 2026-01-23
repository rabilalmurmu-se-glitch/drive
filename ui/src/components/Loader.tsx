import React from "react";

type WaveLoaderProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const WaveLoader: React.FC<WaveLoaderProps> = ({
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "h-3 w-1",
    md: "h-4 w-1.5",
    lg: "h-6 w-2",
  };

  return (
    <div className={`flex items-end gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`
            ${sizes[size]}
            rounded-full
            bg-[rgb(var(--color-accent))]
            animate-wave
          `}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );
};

export default WaveLoader;
