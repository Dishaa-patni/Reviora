import { ArrowDown } from "lucide-react";

type HeroSectionProps = {
    onGetStarted: () => void;
  };

const HeroSection = ({onGetStarted}: HeroSectionProps) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* PNG Background */}
      <div className="absolute inset-0">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/ddb31bfc-5d1e-4eb7-94c8-5c419c759c87/images/ed49043873ffb7f65aa64b511eb40c290806c5cff2e637717645e474cace05b2.png"
          alt=""
          className="h-full w-full object-cover"
        />

        {/* Soft overlay */}
        <div className="absolute inset-0 bg-white/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center px-6">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#0F0C1B]">
        Recallify
        </h1>

        <p className="mt-6 text-2xl md:text-3xl font-medium text-[#B19CD9]">
          From Passive Notes to Active Revision
        </p>

        <p className="mt-6 text-lg text-[#6B657D] max-w-2xl mx-auto leading-relaxed">
          Upload your notes, paste a link, or share study material — Recallify
          transforms it into an active AI revision experience.
        </p>

        <button
        onClick={onGetStarted}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#0F0C1B] px-8 py-4 text-white font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
        >
          Get Started
          <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;