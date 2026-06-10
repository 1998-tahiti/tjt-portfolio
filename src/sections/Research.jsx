import { ExternalLink, FileText } from "lucide-react";

const researches = [
  {
    title: "Cervical Cancer Classification Using Pap Smear Images",
    venue: "IEEE ACDSA 2024",
    metric: "95%",
    metricLabel: "Testing Accuracy",
    description:
      "Used MobileNetV2 transfer learning to classify Pap smear images into five cervical cell categories for early cancer screening support.",
    tools: ["MobileNetV2", "CNN", "Transfer Learning", "Pap Smear", "Medical Imaging"],
    link: "https://doi.org/10.1109/ACDSA59508.2024.10467627",
  },
  {
    title: "Bone Fracture Detection from X-ray Images",
    venue: "IEEE ACDSA 2024",
    metric: "0.95",
    metricLabel: "F1 Score",
    description:
      "Compared ResNet-57, VGG19, and InceptionV3 for X-ray based bone fracture detection, with ResNet-57 showing the strongest diagnostic performance.",
    tools: ["ResNet-57", "VGG19", "InceptionV3", "TensorFlow", "Keras"],
    link: "https://doi.org/10.1109/ACDSA59508.2024.10468017",
  },
  {
    title: "Open-World Encrypted Traffic Analysis with LLMs",
    venue: "NYU Research Project",
    metric: "99%+",
    metricLabel: "Open-Set Accuracy",
    description:
      "Evaluated modern LLMs as feature extractors for encrypted traffic analysis using tokenizer-aware sequence processing and k-LND open-set classification.",
    tools: ["LLMs", "Qwen", "Mistral", "Gemma", "k-LND", "LoRA"],
    link: "/LeveragingLLMsforOpenWorldEncrypted TrafficAnalysis.pdf",
  },
];

export const Research = () => {
  return (
    <section
      id="research"
      className="py-26 relative overflow-hidden bg-gradient-to-b from-[#DDF5F5] via-[#F2FBFB] via-30% to-[#EDE2FF]"
    >
      <div className="absolute top-0 left-0 right-0 h-64 bg-[#CDEFEF]/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#B8A8FF]/20 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#04D0BA]/10 rounded-full blur-3xl" />

      <div className="max-w-[1700px] mx-auto px-4 relative z-10">
        <div className="text-center mx-auto max-w-4xl mb-12">
          <p className="text-sm uppercase tracking-[0.35em] text-[#04D0BA] font-bold mb-4">
            Machine Learning Research
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#7F00FF]">
            Research &
            <span className="font-serif italic font-normal text-black">
              {" "}
              publications.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 px-8 md:px-0">
          {researches.map((paper, idx) => (
            <div
              key={idx}className="group glass rounded-2xl overflow-hidden animate-fade-in relative p-5 min-h-[400px] flex flex-col"
              
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#04D0BA]/15 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#04D0BA]" />
                </div>

                <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80">
                  {paper.venue}
                </span>
              </div>

              <div className="mb-6">
                <p className="text-5xl font-bold text-[#04D0BA]">
                  {paper.metric}
                </p>
                <p className="text-sm text-white/70 mt-1">
                  {paper.metricLabel}
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-[#04D0BA] group-hover:text-[#35E5D2] transition-colors mb-4">
                {paper.title}
              </h3>

              <p className="text-white/80 text-base leading-relaxed mb-6">
                {paper.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {paper.tools.map((tool, toolIdx) => (
                  <span
                    key={toolIdx}
                    className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-[#04D0BA]/50 hover:text-[#04D0BA] transition-all duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href={paper.link}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-[#04D0BA] font-semibold hover:text-[#35E5D2] transition-colors"
              >
                View Paper
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};