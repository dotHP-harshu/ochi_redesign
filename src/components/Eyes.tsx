import gsap from "gsap";
import { useEffect, useRef } from "react";

function Eyes() {
  const leftPupil = useRef<HTMLDivElement>(null);
  const rightPupil = useRef<HTMLDivElement>(null);

  const moveEyes = (e: MouseEvent) => {
    const eyes = [leftPupil, rightPupil];
    eyes.forEach((eye) => {
      if (!eye.current) return;
      const eyeris = eye.current.parentElement;

      if (!eyeris) return;

      const rect = eyeris.getBoundingClientRect();
      const rectCenterX = rect.left + rect.width / 2;
      const rectCenterY = rect.top + rect.height / 2;
      const deltaX = e.clientX - rectCenterX;
      const deltaY = e.clientY - rectCenterY;
      const theta = Math.atan2(deltaY, deltaX);
      const radius = rect.width * 0.35;

      gsap.to(eye.current, {
        x: Math.cos(theta) * radius,
        y: Math.sin(theta) * radius,
      });
      gsap.to(eyeris, {
        x: (Math.cos(theta) * radius) / 10,
        y: (Math.sin(theta) * radius) / 10,
      });
    });
  };

  useEffect(() => {
    window.addEventListener("mousemove", moveEyes);

    return () => {
      window.removeEventListener("mouseleave", moveEyes);
    };
  }, []);

  return (
    <div className="h-screen w-full flex justify-center items-center bg-[#ededed] px-[3vw]">
      <div
        className="container w-full h-3/4 flex justify-center items-center"
        style={{
          background:
            "url('/images/eye-bg.jpg') no-repeat center center/contain",
        }}
      >
        <div className="eye-cotainer flex gap-10 w-fit h-fit">
          {[leftPupil, rightPupil].map((elem, i) => (
            <div
              key={"eye" + i}
              className="eye w-[20vw] max-w-60 h-[20vw] max-h-60 bg-white rounded-full flex justify-center items-center"
            >
              <div className="w-3/4 h-3/4 bg-black rounded-full flex justify-center items-center  ">
                <div
                  ref={elem}
                  className="w-[3vw] h-[3vw] max-w-10 max-h-10  bg-white rounded-full "
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Eyes;
