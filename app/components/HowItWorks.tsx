export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Fill Details",
      description:
        "Import your LinkedIn profile or enter your career history manually into our intuitive editor.",
    },
    {
      number: 2,
      title: "Improve with AI",
      description:
        "Activate the AI enhancer to refine your bullet points and optimize for your target job descriptions.",
    },
    {
      number: 3,
      title: "Export CV",
      description:
        "Select a template, customize the colors and fonts, and download your recruiter-ready PDF file.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-smartcv-primary/10 to-white min-h-screen w-full flex flex-col items-center justify-center px-5 py-20  gap-5">
      <h1 className="font-main text-4xl md:text-6xl text-slate-800 font-bold text-center">
        How It Works
      </h1>
      <p className="text-smartcv-accent-deep max-w-lg text-center text-sm md:text-base">
        Create a career-defining resume in three simple steps.
      </p>

      {/* Desktop: horizontal */}
      <div className="relative hidden md:flex flex-row items-start justify-between w-full max-w-4xl mx-auto mt-10">
        <div className="absolute top-8 left-[calc(1/6*100%)] right-[calc(1/6*100%)] h-px border-t-2 border-dashed border-gray-300 z-0" />
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative z-10 flex flex-col items-center text-center gap-4 w-1/3 px-6"
          >
            <div className="w-16 h-16 rounded-full border-2 border-smartcv-primary bg-white flex items-center justify-center text-smartcv-primary text-xl font-semibold shrink-0">
              {step.number}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-smartcv-accent-deep font-bold text-base">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: vertical */}
      <div className="flex md:hidden flex-col items-center gap-0 w-full max-w-sm mt-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex flex-col items-center w-full">
            <div className="flex flex-row items-start gap-4 w-full px-4">
              {/* Left: circle + vertical dashed line */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-14 h-14 rounded-full border-2 border-smartcv-primary bg-white flex items-center justify-center text-smartcv-primary text-lg font-semibold">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px h-16 border-l-2 border-dashed border-gray-300 mt-1" />
                )}
              </div>

              {/* Right: text */}
              <div className="flex flex-col gap-1 pt-3">
                <h3 className="text-smartcv-accent-deep font-bold text-base">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
