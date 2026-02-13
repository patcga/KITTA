import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(className)}
    aria-label="Kita Diary Logo"
  >
    <g transform="translate(5, 5)">
      {/* Cat body */}
      <path
        d="M 50,30 C 25,30 10,50 10,75 C 10,95 25,95 50,95 C 75,95 90,95 90,75 C 90,50 75,30 50,30 Z"
        className="fill-primary"
      />
      {/* Ears */}
      <path d="M 15,40 L 30,15 L 40,30 Z" className="fill-primary" />
      <path d="M 85,40 L 70,15 L 60,30 Z" className="fill-primary" />
      
      {/* Eyes */}
      <circle cx="35" cy="55" r="5" className="fill-background" />
      <circle cx="65" cy="55" r="5" className="fill-background" />
      
      {/* Nose and mouth */}
      <path d="M 47,65 L 53,65 L 50,70 Z" className="fill-background" />
      <path d="M 40,75 Q 50,85 60,75" stroke="hsl(var(--background))" fill="none" strokeWidth="2" strokeLinecap="round" />

      {/* Pen */}
      <g transform="rotate(30 70 80)">
         <rect x="65" y="40" width="10" height="50" rx="3" className="fill-accent" />
         <path d="M 65,40 L 75,40 L 70,30 Z" className="fill-accent" />
         <rect x="68" y="45" width="4" height="10" className="fill-primary/50" />
      </g>
    </g>
  </svg>
);

export default Logo;
