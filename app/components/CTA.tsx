import { Globe2, Share2 } from "lucide-react";
import ButtonSecondary from "./ButtonSecondary";
import Footer from "./Footer";

export default function CTA() {
  return (
    <div className="bg-gradient-to-b from-smartcv-primary/10 to-white w-full flex flex-col items-center px-5 pt-20  min-h-screen">
      <div className="flex-1 flex items-center justify-center w-full py-16">
        <div className="bg-[#13666e] rounded-4xl shadow-sm flex flex-col gap-5 items-center w-full max-w-5xl py-16 text-center relative overflow-hidden px-6">
          <h1 className="relative z-10 font-main text-3xl md:text-4xl text-white font-bold">
            Ready to land your dream job?
          </h1>
          <p className="relative z-10 text-slate-200 max-w-lg text-center text-sm md:text-base">
            Join thousands of job seekers who have successfully leveled up their
            careers with SmartCV AI assistance.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 mt-4">
            <ButtonSecondary content="Build My CV Now" />
            <ButtonSecondary content="Explore All Features" variant="outline" />
          </div>

          <div className="absolute -left-16 -bottom-24 bg-[#287581] w-72 h-72 rounded-full z-0 pointer-events-none" />
          <div className="absolute -right-10 -top-10 bg-[#287581] w-36 h-36 rounded-full z-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
