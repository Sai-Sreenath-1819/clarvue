import { Aperture } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

export default function Logo({ size = "md" }: LogoProps) {
  const iconSizes = {
    sm: 16,
    md: 22,
    lg: 32,
  };
  
  const textSizes = {
    sm: "text-lg font-bold",
    md: "text-2xl font-bold",
    lg: "text-4xl font-extrabold",
  };

  return (
    <div className="flex items-center gap-2 font-sans select-none">
      <div className="relative flex items-center justify-center">
        <Aperture 
          className="text-teal" 
          size={iconSizes[size]} 
          style={{ animation: "spin 12s linear infinite" }}
        />
        <div className="absolute w-1.5 h-1.5 rounded-full bg-teal-hover blur-[2px]" />
      </div>
      <span className={`${textSizes[size]} tracking-tight text-offwhite font-sans`}>
        Clar<span className="text-teal">vue</span>
      </span>
    </div>
  );
}
