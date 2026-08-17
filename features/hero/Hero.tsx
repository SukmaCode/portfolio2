import Button from "@/components/Button";
import MyImage from "@/public/images/myphoto-transparent.png";
import PaperBackground from "@/public/images/paper-background.jpg";

const profile: { name: string; role: string; description: string } = {
  name: "Galang",
  role: "Full Stack Developer",
  description: `I'm a Full Stack Developer 
  focused on building modern, scalable, and user-centered web applications. 
  I enjoy turning ideas into seamless digital experiences, from 
  crafting intuitive interfaces to developing reliable systems behind the scenes.`,
};

export default function Hero() {
  return (
    <section id="home" className="relative mt-12 md:mt-0 w-full h-screen px-12 md:px-24 flex flex-col-reverse md:flex-row items-center justify-between overflow-hidden scroll-mt-20">
      <div className="w-full h-full flex flex-col justify-center items-start">
        <h1 className="text-4xl font-bold uppercase">
          Hello, I&apos;m {profile.name}
        </h1>
        <p className="text-2xl font-medium uppercase mb-8">{profile.role}</p>
        <p className="text-md text-gray-400 font-medium mb-8">
          {profile.description}
        </p>
        <Button
          label="My Project"
          href="/contact"
          className="bg-button font-regular text-sm font-semibold text-foreground px-8 py-2 hover:bg-button/90"
        />
      </div>
      <div className="relative w-full h-full flex justify-center items-center">
        <div className="backgroundImage backgroundImageAnimation absolute w-40 h-40 md:w-60 md:h-60 bg-button rounded-xl border-6 border-button"></div>
        <div className="backgroundImage flex justify-center items-center overflow-hidden w-40 h-40 md:w-60 md:h-60 rotate-45 rounded-xl border-6 border-button">
          <img
            src={MyImage.src}
            alt="My Image"
            className="scale-140 -rotate-45"
          />
        </div>
      </div>
    </section>
  );
}
