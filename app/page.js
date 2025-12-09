"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="dark bg-gray-900 text-white min-h-screen">
      {/* Navbar */}
      <nav className="fixed w-full bg-gray-800 py-4 px-6 md:px-12 flex justify-between items-center shadow-lg z-50">
        <div className="text-xl font-bold">
          <Link href="/">TutorBridge</Link>
        </div>
        <div className="hidden md:flex space-x-6">
          <Link href="/about" className="hover:text-gray-300 transition">About Us</Link>
          <Link href="/features" className="hover:text-gray-300 transition">Features</Link>
          <Link href="/contact" className="hover:text-gray-300 transition">Contact</Link>
          <Link href="/login" className="hover:text-gray-300 transition bg-blue-600 px-4 py-2 rounded">Sign In</Link>
        </div>
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        {menuOpen && (
          <div className="absolute right-6 top-16 bg-gray-800 w-48 py-2 rounded shadow-lg md:hidden">
            <Link href="/about" className="block px-4 py-2 hover:bg-gray-700">About Us</Link>
            <Link href="/features" className="block px-4 py-2 hover:bg-gray-700">Features</Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-gray-700">Contact</Link>
            <Link href="/login" className="block px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">Sign In</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB0dXRvcmluZyUyMHBsYXRmb3JtfGVufDB8fHx8MTc2NTI2MjM3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Online tutoring"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 px-6 md:px-12 py-20 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Accessible, Personalized Online Tutoring
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Empowering every student to succeed through technology-driven, equitable education solutions. Custom learning plans, interactive tools, and real-time feedback tailored to individual needs.
          </p>
          <div className="space-x-4">
            <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-lg shadow-md transition">Get Started</Link>
            <Link href="/features" className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded text-lg shadow-md transition">Learn More</Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="px-6 md:px-12 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose TutorBridge?</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12">
          Designed with equity in mind, we offer the tools you need to excel in any academic subject, tailored to your unique learning style.
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Personalized Learning Plans</h3>
            <p className="text-gray-400">Customizable goals based on student strengths and areas for growth.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Interactive Tools</h3>
            <p className="text-gray-400">Engage with screen sharing, collaborative whiteboards, and real-time feedback.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Equity-Focused Design</h3>
            <p className="text-gray-400">Built for students with disabilities and language learners to ensure inclusion.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Global Expert Tutors</h3>
            <p className="text-gray-400">Connect with experienced educators from around the world, anytime.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Progress Tracking</h3>
            <p className="text-gray-400">Track academic milestones with regular reports and actionable insights.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Flexible Scheduling</h3>
            <p className="text-gray-400">Schedule lessons based on your availability, no matter where you are.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-10 px-6 md:px-12 text-center">
        <p className="text-gray-400 text-sm">© 2023 TutorBridge. All Rights Reserved.</p>
        <div className="mt-4 space-x-4">
          <Link href="/terms" className="text-gray-400 hover:text-white transition">Terms</Link>
          <Link href="/privacy" className="text-gray-400 hover:text-white transition">Privacy</Link>
          <Link href="/contact" className="text-gray-400 hover:text-white transition">Contact Us</Link>
        </div>
      </footer>
    </div>
  );
}
