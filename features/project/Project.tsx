const projects: {
  title: string;
  description: string;
  tech: string[];
  href?: string;
}[] = [
  {
    title: "Internship Website for Campus",
    description:
      "Full-featured e-commerce web app with cart, checkout, and admin dashboard built with Next.js and Laravel.",
    tech: ["Inertia.js", "Vue.js", "Laravel 13", "Tailwind CSS"],
    href: "https://kms-fict.horizon.ac.id/internship/"
  },
  {
    title: "3D Interactive Portfolio",
    description:
      "Immersive 3D experience using Three.js to showcase products in an interactive virtual space.",
    tech: ["React Three Fiber", "React", "Tailwind CSS"],
    href: "https://sukmacode-portfolio.vercel.app/",
  },
  {
    title: "App for Monitoring Gallon Refill",
    description:
      "Modern company profile with CMS integration, SEO optimized, and blazing fast performance.",
    tech: ["React Native", "Laravel", "MySQL", "Arduino"],
  },
  {
    title: "REST API Service",
    description:
      "Scalable REST API with authentication, role-based access, and comprehensive documentation.",
    tech: ["Laravel", "MySQL"],
  },
  {
    title: "Game Flappy Bird",
    description:
      "Scalable REST API with authentication, role-based access, and comprehensive documentation.",
    tech: ["HTML", "CSS", "JavaScript (Vanilla)"],
    href: "https://sukmacode-flappybird.vercel.app/",
  },
];

export default function Project() {
  return (
    <section
      id="projects"
      className="relative w-full min-h-screen px-12 md:px-24 py-32 overflow-hidden -scroll-mt-10"
    >
      <div className="absolute -top-24 -left-24 w-40 h-40 bg-[#131c2b] rotate-45 -z-10"></div>
      <h1 className="text-4xl font-bold uppercase mb-4">My Projects</h1>
      <p className="text-md text-gray-400 font-medium mb-12">
        A collection of projects I have built — from web applications to 3D
        experiences.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <article
              className="bg-foreground border border-button/30 rounded-2xl p-8 hover:border-button hover:bg-button/5 transition-colors"
            >
              <h2 className="text-2xl font-bold uppercase mb-3">
                {project.title}
              </h2>
              <p className="text-gray-400 font-medium leading-relaxed mb-6">
                {project.description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs font-semibold bg-button/10 border border-button text-button px-3 py-1 rounded-full"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </a>
        ))}
      </div>
    </section>
  );
}
