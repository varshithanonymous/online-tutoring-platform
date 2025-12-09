"use client";

import Link from 'next/link';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Navbar */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">
            <Link href="/" className="hover:text-teal-400">
              Tutoria+
            </Link>
          </h1>
          <nav>
            <ul className="flex space-x-6">
              <li><Link href="/" className="hover:text-teal-400">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-teal-400">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400">Contact</Link></li>
            </ul>
          </nav>
          <Link href="/login">
            <button className="bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded">
              Sign In
            </button>
          </Link>
        </div>
      </header>
      
      {/* About Us Content */}
      <main className="container mx-auto py-16 px-6">
        <section className="mb-12">
          <h2 className="text-4xl font-bold mb-6">Empowering Every Student to Thrive</h2>
          <p className="text-lg leading-7">
            At <span className="text-teal-400 font-semibold">Tutoria+</span>, we believe that education is a fundamental right, not a privilege. Our mission is to bring equitable, accessible, and high-quality education into the hands of every student, regardless of their background, abilities, or location. Through cutting-edge technology and a commitment to inclusivity, we are breaking down barriers to learning and creating opportunities for all students to excel academically.
          </p>
        </section>

        <section className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Our Approach</h3>
          <p className="text-lg leading-7 mb-6">
            We developed <span className="text-teal-400 font-semibold">Tutoria+</span> to address the challenges many students face in today’s education landscape:
          </p>
          <ul className="list-disc list-inside space-y-4">
            <li>
              <span className="font-semibold text-teal-400">Accessibility for All</span>: We prioritize tools for students with disabilities, including screen readers, text resizing, keyboard navigation, and captioned video lessons, ensuring that all students have equal access to learning resources.
            </li>
            <li>
              <span className="font-semibold text-teal-400">Support for English Language Learners (ELLs)</span>: Our platform offers multilingual support, real-time translations, and vocabulary-building tools to help ELLs excel in their studies.
            </li>
            <li>
              <span className="font-semibold text-teal-400">Personalized Learning Pathways</span>: With AI-driven diagnostics and customizable study plans, students receive the guidance they need to reach their full potential.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://images.unsplash.com/photo-1581089786257-d34fe7d9bff6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxMHx8b25saW5lJTIwdHV0b3JpbmclMjBwbGF0Zm9ybXxlbnwwfHx8fDE3NjUyNjIzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Inclusive Learning Tools"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <p className="text-lg leading-7 mb-4">
                Our platform is designed to encourage academic growth and enable success through:
              </p>
              <ul className="list-disc list-inside space-y-3">
                <li>Interactive Lessons tailored to individual learner needs.</li>
                <li>Progress Tracking with detailed reports and actionable feedback.</li>
                <li>Real-time Collaboration featuring live chats with tutors and students working in sync.</li>
                <li>Comprehensive Resource Library with extensive study materials and practice exercises.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-semibold mb-4">Our Commitment to Students</h3>
          <p className="text-lg leading-7 mb-6">
            Education is the foundation of a better future. At <span className="text-teal-400 font-semibold">Tutoria+</span>, we are unwavering in our mission to cultivate a world where every student has the opportunity to succeed, regardless of their circumstances. Join us in making education equitable, inclusive, and accessible for all.
          </p>
          <Link href="/contact">
            <button className="bg-teal-600 hover:bg-teal-700 text-white py-3 px-6 rounded text-lg">
              Contact Us
            </button>
          </Link>
        </section>
      </main>
    </div>
  );
}
