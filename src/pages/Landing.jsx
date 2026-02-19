import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050b08] text-[#E6FFF3]">

      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-40 -left-40 w-[320px] h-[320px] md:w-[520px] md:h-[520px]
                      bg-[#2DCB73]/25 rounded-full blur-[140px] animate-floatSlow" />
      <div className="absolute top-1/3 -right-40 w-[320px] h-[320px] md:w-[520px] md:h-[520px]
                      bg-[#6EE7A8]/20 rounded-full blur-[140px] animate-floatSlow delay-200" />

      <div className="relative z-10 flex flex-col items-center justify-center
                      min-h-screen px-6 text-center">

        <span className="mb-6 px-4 py-1 rounded-full text-sm
                         bg-[#0f2e21]/80 border border-[#1f3d2e]
                         backdrop-blur-md opacity-0 animate-fadeIn delay-100">
          ✨ Your Personal Learning Workspace
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight
                       leading-[1.15] pb-1
                       opacity-0 animate-slideUp delay-200">
          Organize your
          <span className="block leading-[1.15] pb-1
                           bg-gradient-to-r from-[#2DCB73] to-[#6EE7A8]
                           bg-clip-text text-transparent">
            Learning Journey
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-[#8FBFA5]
                      opacity-0 animate-slideUp delay-400">
          Create collections, plan resources, and track progress —
          all inside a calm, distraction-free space built for focused learners.
        </p>

        <div className="mt-10 opacity-0 animate-slideUp delay-600">
          <Link
            to="/Home"
            className="inline-flex items-center gap-2
                       bg-[#22c55e] hover:bg-[#16a34a]
                       text-black px-8 sm:px-10 py-4 rounded-xl
                       font-semibold text-base sm:text-lg
                       transition-all duration-300 hover:scale-110
                       hover:shadow-[0_20px_60px_rgba(34,197,94,0.45)]">
            Get Started →
          </Link>
        </div>

        <p className="mt-10 text-sm sm:text-md text-[#6FAF93]
                      opacity-0 animate-fadeIn delay-800">
          A quiet place to organize what you want to learn.
        </p>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes floatSlow {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(10px,-20px); }
        }
        .animate-slideUp { animation: slideUp 1s ease-out forwards; }
        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }
        .animate-floatSlow { animation: floatSlow 14s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Landing;
