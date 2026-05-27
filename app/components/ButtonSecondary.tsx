import React from "react";

export default function ButtonSecondary({
  content,
  variant = "filled",
  onClick,
}: {
  content: string;
  variant?: "filled" | "outline";
  onClick?: () => void;
}) {
  if (variant === "outline") {
    return (
      <button
        type="button"
        onClick={onClick}
        className="relative px-5 py-2 rounded-3xl cursor-pointer text-white bg-transparent transition-all duration-300 hover:shadow-md hover:scale-[1.03] border border-white"
      >
        {content}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative px-5 py-2 rounded-3xl cursor-pointer font-semibold text-[#13666e] bg-white transition-all duration-300 hover:shadow-lg hover:shadow-smartcv-primary/40 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
    >
      {content}
    </button>
  );
}
