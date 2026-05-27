import { LucideIcon } from "lucide-react";
import React from "react";

export default function FeatureBoxSmall({
  type,
  heading,
  content,
  iconOne: IconOne,
}: {
  type: string;
  heading: string;
  content: string;
  iconOne: LucideIcon;
}) {
  if (type == "dark")
    return (
      <div className="p-8 bg-[#13666e] rounded-3xl shadow-sm  ">
        <div className="flex flex-col gap-2 ">
          <div className="bg-[#ecf8f8]/20 w-10 h-10 rounded-xl mb-4 flex items-center justify-center">
            <IconOne
              strokeWidth={2.2}
              absoluteStrokeWidth
              size={20}
              className="text-white"
            />
          </div>
          <h1 className="font-main text-xl text-white font-semibold max-md:text-2xl ">
            {heading}
          </h1>
          <p className="text-slate-200 max-w-70 ">{content}</p>
        </div>
      </div>
    );
  if (type == "light")
    return (
      <div className="p-8 bg-white rounded-3xl shadow-sm  ">
        <div className="flex flex-col gap-2 ">
          <div className="bg-[#ecf8f8] w-10 h-10 rounded-xl mb-4 flex items-center justify-center">
            <IconOne
              strokeWidth={3}
              absoluteStrokeWidth
              size={25}
              className="text-[#13666e]"
            />
          </div>
          <h1 className="font-main text-xl text-slate-800 font-semibold max-md:text-2xl ">
            {heading}
          </h1>
          <p className="text-smartcv-accent-deep max-w-70 ">{content}</p>
        </div>
      </div>
    );
}
