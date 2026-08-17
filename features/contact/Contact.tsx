"use client"

const contactInfo: { label: string; value: string; href: string }[] = [
  {
    label: "Email",
    value: "galangsukmagama25@gmail.com",
    href: "mailto:galangsukmagama25@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/SukmaCode",
    href: "https://github.com/SukmaCode",
  },
];

const myNumberPhone = "085893566823";

function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = formData.get("name") as string;
  const message = formData.get("message") as string;

  const whatsappMessage = `Halo, saya ${name}.

${message}`;

  const whatsappUrl = `https://wa.me/${myNumberPhone}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  window.open(whatsappUrl, "_blank");
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full min-h-screen px-12 md:px-24 py-32 overflow-hidden -scroll-mt-14"
    >
      <div className="absolute -bottom-24 -right-24 w-40 h-40 bg-[#131c2b] rotate-45 -z-10"></div>
      <h1 className="text-4xl font-bold uppercase mb-4">Contact Me</h1>
      <p className="text-md text-gray-400 font-medium mb-12">
        Have a project in mind? Let&apos;s build something great together.
      </p>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="w-full lg:w-1/2">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="bg-foreground border border-button/30 rounded-xl px-5 py-3 text-background font-medium outline-none focus:border-button placeholder:text-gray-400"
            />
            <textarea
              name="message"
              rows={6}
              placeholder="Your Message"
              required
              className="bg-foreground border border-button/30 rounded-xl px-5 py-3 text-background font-medium outline-none focus:border-button placeholder:text-gray-400 resize-none"
            />
            <button
              type="submit"
              className="self-start bg-button text-foreground font-semibold px-8 py-2 rounded-full hover:bg-button/90 transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-8">
          {contactInfo.map((info) => (
            <a
              key={info.label}
              href={info.href}
              target={info.href.startsWith("http") ? "_blank" : undefined}
              rel={
                info.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="border border-button/30 rounded-2xl px-6 py-5 hover:border-button hover:bg-button/5 transition-colors"
            >
              <p className="text-sm text-button font-semibold uppercase tracking-wide mb-1">
                {info.label}
              </p>
              <p className="text-background font-semibold">{info.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
