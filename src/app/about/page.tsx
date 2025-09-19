"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <Image
        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
        alt="About"
        width={600}
        height={400}
        className="rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="max-w-xl text-lg">
        We are a passionate team building beautiful web experiences using Next.js and Tailwind CSS.
      </p>
    </section>
  );
};

export default AboutPage;
