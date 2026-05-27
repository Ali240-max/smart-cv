import { LucideIcon } from "lucide-react";
import React from "react";

export default function Footer({
  iconOne: IconOne,
  iconTwo: IconTwo,
}: {
  iconOne: LucideIcon;
  iconTwo: LucideIcon;
}) {
  const links = [
    "Privacy Policy",
    "Terms of Service",
    "Help Center",
    "Contact",
  ];

  return (
    <footer className="border-t border-gray-200 py-8 px-6 md:px-10 w-full max-sm:mt-auto ">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <div className="flex flex-col items-center md:items-start gap-1">
          <h1 className="text-xl font-bold bg-gradient-to-r from-smartcv-primary to-smartcv-secondary bg-clip-text text-transparent">
            SmartCV AI
          </h1>
          <span className="text-xs text-slate-400 text-center md:text-left">
            © 2026 SmartCV AI. Elevating careers through clarity.
          </span>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link}
              href=""
              className="relative text-sm font-medium text-gray-500 hover:text-smartcv-accent-deep transition-colors duration-200 group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-smartcv-primary to-smartcv-secondary rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {[IconOne, IconTwo].map((Icon, i) => (
            <div
              key={i}
              className="w-10 h-10 rounded-full bg-smartcv-bg-light hover:bg-smartcv-primary/20 flex items-center justify-center transition-colors duration-200 cursor-pointer group"
            >
              <Icon
                strokeWidth={2}
                size={18}
                className="text-smartcv-primary-dark group-hover:text-smartcv-primary transition-colors duration-200"
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
