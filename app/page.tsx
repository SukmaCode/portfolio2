import About from "@/features/about/About";
import Contact from "@/features/contact/Contact";
import Hero from "@/features/hero/Hero";
import Project from "@/features/project/Project";

export default function Home() {
  return (
    <div className="relative">
      <main className="relative flex flex-1 w-full flex-col items-center justify-between sm:items-start overflow-hidden pb-24 md:pb-0">
        {/* <div className="absolute -top-270 left-40 w-40 h-700 bg-[#131c2b] -rotate-45 -z-10"></div> */}
        <Hero />
        <About />
        <Project />
        <Contact />
      </main>
    </div>
  );
}
