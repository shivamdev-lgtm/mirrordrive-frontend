import * as Progress from "@radix-ui/react-progress";

interface CircularSpinnerProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  duration?: number; // rotation duration in seconds
}

export const CircularSpinner = ({
  size = 100,
  strokeWidth = 10,
  duration = 1.5,
}: CircularSpinnerProps) => {
  const radius = (size - strokeWidth) / 2;

  return (
    <Progress.Root
      className="relative"
      value={100}
      style={{ width: size, height: size }}
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Animated Spinner */}
        <Progress.Indicator asChild>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="color-primary"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * radius * 0.75}
            strokeDashoffset={2 * Math.PI * radius * 0.25}
            style={{
              transformOrigin: "50% 50%",
              animation: `spin ${duration}s linear infinite`,
            }}
          />
        </Progress.Indicator>
      </svg>
    </Progress.Root>
  );
};
