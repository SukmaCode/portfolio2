import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-red-500 sm:items-start">
        <h1>Hero Section</h1>
      </main>
    </div>
  );
}
