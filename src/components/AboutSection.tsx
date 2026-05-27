function AboutSection() {
  return (
    <div data-scroll data-scroll-speed="1" className="bg-[#cdea68] rounded-tr-4xl rounded-tl-4xl ">
      <div className=" p-[3vw]">
        <p className="text-[3.5vw] leading-[4vw] font-NeueMontreal  ">
          We craft category-defining presentations, brand identities, and
          digital experiences that drive funding, sales, and market leadership.
        </p>
      </div>
      <div className="grid grid-cols-2 border-y border-y-zinc-700 px-[3vw] py-4 pb-20">
        <div>
          <p className="text-lg font-NeueMontreal">What you can expect:</p>
        </div>
        <div className="grid grid-cols-2">
          <div className="space-y-4 pr-[2vw]">
            {[
              `We don't just make slides. We shape strategy, storytelling, design scalable brand systems, and build presentations that make people say: "I want in!`,
              "Our clients make the world go round – from deep tech, aerospace and robotics to music festivals and Michelin-starred restaurants.",
              "Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.",
            ].map((p, i) => (
              <p key={i} className="text-lg font-NeueMontreal ">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-col items-start justify-end ml-[6vw]">
            <p className="text-lg font-NeueMontreal mb-6"> S:</p>

            {["Instagram", "Behance", "Facebook", "Linkedin"].map((l, i) => (
              <a href={"#" + l} className="text-lg font-NeueMontreal uderline" key={i}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 px-[3vw] py-4">
        <div>
          <h3 className="text-[2.5vw] font-bold font-NeueMontreal">How we can help:</h3>
          <button className="px-6 py-4 rounded-full bg-zinc-800 cursor-pointer outline-none flex justify-center items-center gap-6 mt-4">
            <span className="font-NeueMontreal font-light text-lg text-white uppercase">read more</span>
            <span className="inline-block h-2 w-2 rounded-full bg-white"></span>
          </button>
        </div>

        <div className="p-[1vw] mb-4">
          <div className="w-full rounded-xl overflow-hidden">
            <img className="w-full" src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="img" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default AboutSection;
