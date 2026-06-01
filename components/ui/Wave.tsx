interface WaveProps {
  className?: string;
  fill?: string;
}

/** Soft double-wave divider that echoes the Gulf shoreline in the mockup. */
export default function Wave({ className = "", fill = "#ffffff" }: WaveProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0 60C180 20 360 20 540 50s360 70 540 40 300-70 360-70v100H0Z"
        fill={fill}
      />
    </svg>
  );
}
