import React from "react";

type ButtonProps = {
  name: string;
  bgColor?: string;
  color?: string;
  border?: string;
  margin?: string;
};
const Button = ({
  name,
  color = "text-white",
  bgColor = "bg-blue-600",
  border = "",
  margin = "",
}: ButtonProps) => {
  return (
    <>
      <button
        className={`${bgColor} ${color} ${border} ${margin} rounded py-2 px-6 hover:font-bold`}
      >
        {name}
      </button>
    </>
  );
};

export default Button;
