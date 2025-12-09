"use client";

import Link from 'next/link';

export default function FeaturesAndAccessibility() {
  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen">
      <header className="bg-gray-800 py-4 px-6 flex justify-between items-center">
        <div className="text-lg font-bold text-white">
          <Link href="/">
            <a>EdPath Tutoring</a>
          </Link>
        </div>
        <nav className="hidden md:flex space-x-4">
          <Link href="/features">
            <a className="hover:text-gray-400">Features</a>
          </Link>
          <Link href="/pricing">
            <a className="hover:text-gray-400">Pricing</a>
          </Link>
          <Link href="/about">
            <a className="hover:text-gray-400">About Us</a>
          </Link>
        </nav>
        <Link href="/login">
          <a className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-500">Sign In</a>
        </Link>
      </header>

      <main className="px-6 py-12 md:px-16">
        <h1 className="text-4xl font-bold mb-6">Features & Accessibility</h1>
        <p className="text-gray-300 mb-8 leading-relaxed">
          At EdPath Tutoring, we are committed to ensuring equitable access to education for all learners. Our platform is designed
          with accessibility in mind, empowering every student to achieve their academic potential, including those with 
          disabilities and English language learners.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
          <ul className="space-y-4">
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Personalized Learning Plans</h3>
              <p className="text-gray-400">
                Every student receives a customized learning journey tailored to their unique needs, goals, and progress. 
                Plans adapt over time using AI-driven insights to ensure consistent development.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Interactive, Gamified Lessons</h3>
              <p className="text-gray-400">
                Engaging lesson formats keep students motivated. Interactive exercises and gamified components foster active 
                participation and better knowledge retention.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Progress Tracking with Regular Feedback</h3>
              <p className="text-gray-400">
                Parents and students have access to real-time progress reports. Tutors provide detailed feedback to maintain 
                accountability and target improvement areas.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Multilingual Audio and Text Support</h3>
              <p className="text-gray-400">
                Lessons are available in multiple languages, with on-demand translations and dual-language text displays to support 
                English language learners.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Accessibility Features</h2>
          <ul className="space-y-4">
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Screen Reader Friendly Design</h3>
              <p className="text-gray-400">
                Our platform is optimized for screen readers, ensuring visually impaired students can navigate and interact with the 
                site seamlessly.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Keyboard Navigation</h3>
              <p className="text-gray-400">
                Full functionality of the platform is accessible using only a keyboard, catering to individuals with motor impairments.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Adjustable Text Sizes</h3>
              <p className="text-gray-400">
                Users can easily modify font sizes to suit their visual needs, ensuring comfort and clarity for all.
              </p>
            </li>
            <li className="bg-gray-800 p-4 rounded shadow">
              <h3 className="text-lg font-semibold text-white">Captioned Video Tutorials</h3>
              <p className="text-gray-400">
                All video content is equipped with accurate captions, supporting students who are deaf or hard of hearing.
              </p>
            </li>
          </ul>
        </section>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Equity in Education: Our Commitment</h2>
          <p className="text-gray-300 leading-relaxed">
            We believe that education should be accessible to all, regardless of background or ability. By integrating innovative 
            technology and evidence-based methods, we provide tools that address diverse learning needs and remove barriers to 
            success. Every student deserves the opportunity to thrive academically, and we're here to make that vision a reality.
          </p>
        </div>
      </main>

      <footer className="bg-gray-800 py-6 text-center text-gray-500">
        © {new Date().getFullYear()} EdPath Tutoring. All rights reserved.
      </footer>
    </div>
  );
}
