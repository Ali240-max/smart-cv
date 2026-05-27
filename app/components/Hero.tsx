import React from "react";
import ButtonPrimary from "./ButtonPrimary";
import SocialProof from "./SocialProof";
import CvGraphic from "./CVGraphic";

export default function Hero() {
  return (
    <>
      <div className="bg-gradient-to-b from-smartcv-primary/10 to-white min-h-screen w-full flex flex-row items-center justify-center gap-50 px-15 pb-15 max-sm:pb-20 max-[1100px]:gap-10">
        <div
          className="flex flex-col gap-4 scale-110 max-sm:items-center max-sm:scale-100 max-sm:gap-4
        `"
        >
          <span className="text-smartcv-accent-deep bg-smartcv-accent/30 px-4 rounded-full text-xs py-1 font-semibold w-fit">
            AI-POWERED CAREER GROWTH
          </span>
          <h1 className="font-main text-6xl text-slate-800 font-bold max-sm:text-center  ">
            Build Professional <br />
            CVs with{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-smartcv-primary to-smartcv-secondary ">
              AI <br />
              Assistance
            </span>
          </h1>
          <p className="text-smartcv-accent-deep max-w-130 max-sm:text-center max-sm:text-sm">
            Transform your job search with a smart resume builder that
            understands your career goals. Optimized for ATS and designed for
            impact.
          </p>
          <div className="flex flex-row gap-5">
            <ButtonPrimary content="Start Building" />
            <ButtonPrimary content="View Templates" variant="outline" />
          </div>
          <div className="">
            <SocialProof />
          </div>
        </div>
        <div className="scale-150 max-[1320px]:scale-125 max-[1100px]:scale-110 rotate-[3deg] origin-center max-lg:hidden">
          <CvGraphic />
        </div>
      </div>
    </>
  );
}
