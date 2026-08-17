import { RiReactjsFill, RiNextjsFill } from "react-icons/ri";
import { BsTypescript } from "react-icons/bs";
import { FaLaravel } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiThreedotjs } from "react-icons/si";

const about = {
  heading: "About Me",
  description: `I'm Galang, a Full Stack Developer based in Indonesia. I specialize in
  building modern, scalable, and user-centered web applications using Laravel,
  React, and Next.js. I love turning ideas into seamless digital experiences —
  from crafting intuitive interfaces to building reliable systems behind the scenes.`,
};

const skills: { name: string; level: string; icon: React.ReactNode }[] = [
  { name: "React", level: "Intermediate", icon: <RiReactjsFill /> },
  { name: "Next.js", level: "Beginner", icon: <RiNextjsFill /> },
  { name: "TypeScript", level: "Beginner", icon: <BsTypescript /> },
  { name: "Laravel", level: "Intermediate", icon: <FaLaravel /> },
  { name: "Tailwind CSS", level: "Advanced", icon: <RiTailwindCssFill /> },
  { name: "Three.js", level: "Beginner", icon: <SiThreedotjs /> },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen px-12 md:px-24 flex flex-col md:flex-row items-center justify-between overflow-hidden py-32"
    >
      <div className="absolute top-20 right-0 w-40 h-40 bg-[#131c2b] rotate-45 -z-10"></div>
      <div className="w-full h-full flex flex-col justify-center">
        <h1 className="text-4xl font-bold uppercase mb-8">{about.heading}</h1>
        <p className="text-md text-gray-400 font-medium mb-12 leading-relaxed">
          {about.description}
        </p>
        <div>
          <h2 className="text-xl font-semibold uppercase mb-6">My Skills</h2>
          <ul className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center gap-2 bg-button/10 border border-button text-background px-5 py-2 rounded-full text-sm font-semibold"
              >
                {skill.icon}
                {skill.name}
                <span className="ml-2 text-button text-xs font-medium">
                  {skill.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
