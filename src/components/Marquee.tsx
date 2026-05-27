import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

function Marquee() {
  const textMoveWrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textMoveWrap.current) return;

      const texts = gsap.utils.toArray<HTMLDivElement>(".mover-text");

      const animations = texts.map((text) =>
        gsap.to(text, {
          xPercent: -100,
          duration: 16,
          repeat: -1,
          ease: "none",
        })
      );

      // const pause = () => animations.forEach((a) => a.pause());
      // const resume = () => animations.forEach((a) => a.resume());

      // const textWrapper = textMoveWrap.current;

      // textWrapper.addEventListener("mouseenter", pause);
      // textWrapper.addEventListener("mouseleave", resume);

      // return () => {
      //   textWrapper.removeEventListener("mouseenter", pause);
      //   textWrapper.removeEventListener("mouseleave", resume);
      // };
    },
    { scope: textMoveWrap }
  );

  return (
     <div data-scroll data-scroll-speed="1" className="w-full bg-primary rounded-tl-4xl rounded-tr-4xl pb-[2vw] pt-[5vw] overflow-hidden ">
      <div
        ref={textMoveWrap}
        className="w-full h-fit border-y-2 border-y-white flex"
      >
        <h2 className="mover-text text-white text-[26vw] leading-[16vw] mb-[3vw] font-FoundersGrotesk uppercase whitespace-nowrap">
          we are ochi &nbsp;
        </h2>
        <h2 className="mover-text text-white text-[26vw] leading-[16vw] mb-[3vw] font-FoundersGrotesk uppercase whitespace-nowrap">
          we are ochi &nbsp;
        </h2>
    </div>
   </div>
  );
}

export default Marquee;
