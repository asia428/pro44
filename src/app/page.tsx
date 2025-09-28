"use client";
import React from "react";
import Image from "next/image";

const Page = () => {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-indigo-600">✈ Wanderlust</h1>
        <nav className="space-x-6 font-medium">
          <a href="#" className="hover:text-indigo-600">Home</a>
          <a href="#" className="hover:text-indigo-600">Destinations</a>
          <a href="#" className="hover:text-indigo-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[80vh]">
        <Image
          src="/trvl.jfif"
          alt="Travel background"
          fill
          priority
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h2 className="text-5xl font-extrabold mb-4">Explore the World</h2>
          <p className="max-w-xl text-lg mb-6">
            Discover amazing destinations and plan your perfect trip today.
          </p>
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-12 px-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Image src="/tokyu.jfif" alt="Paris" width={400} height={250} className="rounded-md" />
          <h3 className="mt-4 font-semibold text-lg">Paris</h3>
          <p className="text-sm text-gray-600">The city of love awaits you.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Image src="/paras.jfif" alt="Tokyo" width={400} height={250} className="rounded-md" />
          <h3 className="mt-4 font-semibold text-lg">Tokyo</h3>
          <p className="text-sm text-gray-600">A blend of tradition and technology.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Image src="/pakistan.jfif" alt="New York" width={400} height={250} className="rounded-md" />
          <h3 className="mt-4 font-semibold text-lg">New York</h3>
          <p className="text-sm text-gray-600">The city that never sleeps.</p>
        </div>
      </section>
    </main>
  );
};

export default Page;
