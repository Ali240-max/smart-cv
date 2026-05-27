import { LucideIcon } from "lucide-react";
import ButtonPrimary from "./ButtonPrimary";
import ButtonSecondary from "./ButtonSecondary";

export default function FeatureBox({
  heading,
  content,
  type,
  iconOne: IconOne,
  iconTwo: IconTwo,
  iconThree: IconThree,
}: {
  heading: string;
  content: string;
  type: string;
  iconOne: LucideIcon;
  iconTwo: LucideIcon;
  iconThree: LucideIcon;
}) {
  if (type == "two")
    return (
      <div className="py-8 px-12 max-md:px-8 bg-white rounded-3xl shadow-sm flex flex-row gap-5 items-center ">
        <div className="flex flex-col gap-2 ">
          <div className="bg-[#ecf8f8] w-10 h-10 rounded-xl mb-4 flex items-center justify-center">
            <IconOne
              strokeWidth={3}
              absoluteStrokeWidth
              size={20}
              className="text-[#13666e]"
            />
          </div>
          <h1 className="font-main text-xl max-md:text-2xl text-slate-800 font-semibold ">
            {heading}
          </h1>
          <p className="text-smartcv-accent-deep max-w-70 ">{content}</p>
        </div>
        <div className="flex flex-row gap-2 max-md:hidden">
          <div className="bg-slate-100 w-40 h-50 rounded-2xl flex items-center justify-center">
            <IconTwo
              strokeWidth={3}
              absoluteStrokeWidth
              size={35}
              className="text-slate-400"
            />
          </div>
          <div className="bg-smartcv-primary/10 w-40 h-50 rounded-2xl flex items-center justify-center border border-smartcv-primary">
            <IconThree
              strokeWidth={3}
              absoluteStrokeWidth
              size={35}
              fill="#13666e"
              className="text-[#13666e]"
            />
          </div>
        </div>
      </div>
    );
  if ((type = "one"))
    return (
      <div className="py-8 px-12 max-md:px-8 bg-white rounded-3xl shadow-sm flex flex-row gap-5 items-center ">
        <div className="flex flex-col gap-2 ">
          <div className="bg-[#ecf8f8] w-10 h-10 rounded-xl mb-4 flex items-center justify-center">
            <IconOne
              strokeWidth={3}
              absoluteStrokeWidth
              size={20}
              className="text-[#13666e]"
            />
          </div>
          <h1 className="font-main text-xl max-md:text-2xl text-slate-800 font-semibold ">
            {heading}
          </h1>
          <p className="text-smartcv-accent-deep max-w-70 ">{content}</p>
        </div>
        <div className="flex flex-row gap-2 max-md:hidden">
          <div className="bg-[#b4dae1]/40 border-dashed border-3 border-[#b4dae1] w-80 h-40 rounded-2xl flex flex-col gap-5 items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-[#13666e] flex items-center justify-center ">
              <IconTwo
                strokeWidth={3}
                absoluteStrokeWidth
                size={25}
                className="text-white"
              />
            </div>
            <ButtonSecondary content="Ready to download" variant="filled" />
          </div>
        </div>
      </div>
    );
}
