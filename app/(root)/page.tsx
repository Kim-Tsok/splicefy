import Button from "@/components/button";
import About from "./about/page";

const Home = () => {
  return (
    <>
      <div className="flex justify-center items-center flex-col min-h-[80vh] bg-white border-b-[8px] border-purple-800">
        {/* Title: Replaced gradient with solid bold purple to match the cards */}
        <h1 className="text-center my-8 font-black text-7xl uppercase tracking-tighter text-zinc-900">
          Welcome to{" "}
          <span className="text-purple-800 underline decoration-[12px] decoration-purple-300">
            Splicify!
          </span>
        </h1>

        {/* Button Container: Added gap and padding */}
        <div className="flex flex-wrap justify-center gap-6 w-full max-w-5xl px-4">
          <Button name="Steppz" />
          <Button name="Davey" />
        </div>

        <p className="mt-12 font-bold text-purple-900 animate-bounce">
          SCROLL TO EXPLORE ↓
        </p>
      </div>

      {/* The About section follows with your grid */}
      <About />
    </>
  );
};

export default Home;
