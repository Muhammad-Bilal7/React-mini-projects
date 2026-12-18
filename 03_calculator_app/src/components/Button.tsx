
import type { ReactNode } from "react";

type ButtonProps = {
  name: ReactNode;
  bgColor?: string;
  color?: string;
  hover?: string;
  value: string;
  onButtonClick: (value: string) => void;
};

const Button = ({
  name,
  bgColor = "bg-[#323232]",
  color = "text-white",
  hover = "bg-[#454545]",
  value,
  onButtonClick,
}: ButtonProps) => {
  return (
    <button
      type="button"
      aria-label={value}
      onClick={() => onButtonClick(value)}
      className={`
        ${bgColor}
        ${color}
        rounded-xl
        flex items-center justify-center
        min-h-14 sm:min-h-16
        w-full
        text-xl sm:text-2xl md:text-3xl
        font-semibold
        transition-all duration-150
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-orange-400
        ${hover}
      `}
    >
      {name}
    </button>
  );
};

export default Button;
