export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation" className="w-full flex items-center justify-between">
        <a href="/" aria-label="Go to homepage">
          {/* <img src="/logo.png" alt="Galang" /> */}
          <p className="text-xl font-bold">Galang</p>
        </a>
        <ul className="flex gap-4">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/projects">Projects</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
