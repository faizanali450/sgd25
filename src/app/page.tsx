"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <img
        src="group.jpg"
        alt="Home"
        width={600}
        height={400}
        className="rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="max-w-xl text-lg">
        This is the home page. Explore our About and Contact pages to know more.
      </p>
    </main>
  );
};

export default HomePage;
