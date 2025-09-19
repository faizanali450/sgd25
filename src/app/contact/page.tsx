"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <Image
        src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
        alt="Contact"
        width={600}
        height={400}
        className="rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="max-w-xl text-lg">
        Feel free to reach out via our social channels or email us directly anytime.
      </p>
    </section>
  );
};

export default ContactPage;
