import { ArrowUpRight } from "lucide-react";

const HERO_TEXT_PARA = ["We create", "eye-opening", "presentations "];

function HeroSection() {
  return (
    <div className="w-full min-h-dvh border-2 border-transparent flex justify-center flex-col items-start">
      {/* paragraph */}
      <div className="mt-36 pl-[4vw]">
        {HERO_TEXT_PARA.map((ele, idx) => (
          <div key={idx} className="heading-mask flex items-center">
            {idx === 1 && (
              <div className="w-[10vw] relative top-0 h-[6vw] mr-[1vw] bg-primary translate-y-[.5vw] rounded-md"></div>
            )}
            <h2 className="text-[9vw] uppercase font-FoundersGrotesk leading-[7vw]">
              {ele}
            </h2>
          </div>
        ))}
      </div>
      {/* paragraph */}

      <div className="mt-24 w-full border-t px-[4vw] py-4 border-t-zinc-500 flex justify-between items-center mb-[6vw]">
        {[
          "Presentation and storytelling agency",
          "For innovation teams and global brands",
        ].map((ele, idx) => (
          <div key={idx} className="text-lg font-NeueMontreal">
            {ele}
          </div>
        ))}
        <div className="flex gap-3cursor-pointer">
          <button className="text-lg border border-zinc-800 px-4 py-1 outline-none rounded-full uppercase">
            start the project
          </button>
          <div className="w-10 h-10 border border-zinc-800 rounded-full flex justify-center items-center  ">
            <ArrowUpRight />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
