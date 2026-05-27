import Link from "next/link";
import React from "react";

export default function ButtonPrimary({
  content,
  variant = "filled",
}: {
  content: string;
  variant?: "filled" | "outline";
}) {
  if (variant === "outline") {
    return (
      <Link href={"/create"}>
        <button
          className="relative px-5 py-2 rounded-2xl cursor-pointer font-semibold text-smartcv-primary bg-transparent transition-all duration-300 hover:shadow-md hover:scale-[1.03] group whitespace-nowrap"
          style={{
            border: "2px solid transparent",
            backgroundClip: "padding-box",
          }}
        >
          <span
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              padding: "2px",
              background: "linear-gradient(to right, #41bebc, #40a6bf)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
          <span className="relative bg-gradient-to-r from-smartcv-primary to-smartcv-secondary bg-clip-text text-transparent font-semibold transition-all duration-300 group-hover:opacity-80">
            {content}
          </span>
        </button>
      </Link>
    );
  }

  return (
    <Link href={"/create"}>
      <button className="relative px-5 py-2 rounded-2xl cursor-pointer font-semibold text-white bg-gradient-to-r from-smartcv-primary to-smartcv-secondary transition-all duration-300 hover:shadow-lg hover:shadow-smartcv-primary/40 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] whitespace-nowrap">
        {content}
      </button>
    </Link>
  );
}
