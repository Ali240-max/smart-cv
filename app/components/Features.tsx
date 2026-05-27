import FeatureBox from "./FeatureBox";
import FeatureBoxSmall from "./FeatureBoxSmall";
import {
  Grid2x2Plus,
  BookText,
  Star,
  Eye,
  Wand,
  Wand2,
  Download,
} from "lucide-react";

export default function Features() {
  return (
    <>
      <div className="bg-gradient-to-b from-smartcv-primary/10 to-white min-h-screen w-full flex flex-col items-center justify-center px-5 py-30 gap-5 ">
        <h1 className="font-main text-4xl text-slate-800 font-bold max-sm:text-center max-sm:text-3xl ">
          Everything you need to get hired
        </h1>
        <p className="text-smartcv-accent-deep max-w-130 text-center">
          Our Al-driven tools streamline the entire CV creatm ensuring YOJ stand
          in the Pile.
        </p>
        <div className="flex flex-row max-md:flex-col gap-5">
          <FeatureBox
            heading="Professional Templates"
            content="Choose from over 50+ modern, ATS-friendly
          templates designed by career experts to
          showcase your unique professional story."
            type="two"
            iconOne={Grid2x2Plus}
            iconTwo={BookText}
            iconThree={Star}
          />
          <FeatureBoxSmall
            type="light"
            heading="Live CV Preivew"
            content="See changes in real-time as you type. Our dynamic editor ensures your final document looks perfect on every screen."
            iconOne={Eye}
          />
        </div>
        <div className="flex flex-row max-md:flex-col gap-5">
          <FeatureBoxSmall
            type="dark"
            heading="AI Content Enhancer"
            content="Struggling with words? Let our Al suggest
            punchy bullet points and powerful action
            verbs tailored to your industry."
            iconOne={Wand2}
          />
          <FeatureBox
            heading="PDF Export"
            content="Download high-resolution, perfectly
formatted PDF files ready for application
systems and recruiters instantly."
            type="one"
            iconOne={BookText}
            iconTwo={Download}
            iconThree={Grid2x2Plus}
          />
        </div>
      </div>
    </>
  );
}
