import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useTypewriter } from "../hooks/useTypewriter";

const SERVICE_OPTIONS = ["Recruiting", "Onboarding", "Compliance", "Training"];

export default function HeroSection() {
  const [services, setServices] = useState<string[]>([]);
  const { displayed, done } = useTypewriter("we'd love to\nhear from you!", 38, 600);

  const toggleService = (service: string) => {
    setServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  return (
    <div className="relative z-10 flex flex-col order-first lg:order-none w-full bg-white lg:bg-transparent pb-8 lg:pb-0 lg:min-h-screen">
      <main
        id="spade-hero"
        className="w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-black leading-[1.08] mb-8 select-none w-full whitespace-pre-wrap">
            {displayed}
            {!done && (
              <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
            )}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
            Whether you have questions about hiring, culture, or workforce
            strategy,
            <br />
            drop us a message and we&apos;ll get back to you as soon as possible.
          </p>
        </motion.div>

        <div>
          <h2 className="text-2xl font-medium tracking-tight mb-2 text-black">
            What sort of service?
          </h2>
          <p className="opacity-85 text-[#738273] mb-8">
            Select all that apply
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            {SERVICE_OPTIONS.map((service) => {
              const isActive = services.includes(service);

              return (
                <motion.button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5 transform"
                      : "bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55"
                  }`}
                >
                  {service}
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <Check className="w-4 h-4" />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {services.length === 0 ? (
              <motion.p
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="italic text-xs text-[#738273]"
              >
                Please click to select services above.
              </motion.p>
            ) : (
              <motion.div
                key="banner"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="overflow-hidden"
              >
                <div className="bg-[#FAFBF9] border border-[#EAECE9] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-sm text-[#1C2E1E]">
                    Ready to inquire about:{" "}
                    <span className="font-medium">{services.join(", ")}</span>
                  </p>
                  <button
                    type="button"
                    className="text-[#4D6D47] uppercase text-xs font-semibold tracking-wide hover:opacity-70 transition-opacity"
                  >
                    Let&apos;s Go &rarr;
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
