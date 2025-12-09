"use client";
import Link from "next/link";

export default function SubjectsAndTutoringOptions() {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* Navbar */}
      <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="text-lg font-bold text-white">EduLink</div>
          <ul className="hidden md:flex ml-10 space-x-6">
            <li>
              <Link href="/" className="hover:text-indigo-400">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-indigo-400">
                About
              </Link>
            </li>
            <li>
              <Link href="/subjects" className="hover:text-indigo-400">
                Subjects
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-indigo-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <Link
            href="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-10 bg-gray-800">
        <h1 className="text-4xl font-bold text-indigo-400">
          Your Path to Academic Excellence
        </h1>
        <p className="text-gray-300 mt-4">
          Explore our wide range of subjects and flexible tutoring options
          designed to empower every student.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-12 px-6">
        {/* Subjects Section */}
        <section>
          <h2 className="text-3xl font-bold text-indigo-400 mb-6">Subjects We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Mathematics",
              "Science",
              "English Language Arts",
              "History",
              "Computer Science",
              "Foreign Languages",
              "SAT/ACT Test Prep",
              "AP & IB Courses",
              "Specialized Learning Support",
            ].map((subject, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-xl font-semibold text-indigo-400 mb-2">
                  {subject}
                </h3>
                <p className="text-gray-300">
                  Our expert tutors provide comprehensive lessons in {subject.toLowerCase()}. Build
                  critical skills and achieve milestones with precision and confidence.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tutoring Options Section */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-indigo-400 mb-6">Tutoring Options</h2>
          <div className="space-y-8">
            {/* Option 1 */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-indigo-400 mb-2">Live One-on-One Tutoring</h3>
              <p className="text-gray-300">
                Get personalized attention with live sessions crafted to match your
                unique strengths and areas of improvement.
              </p>
              <ul className="list-disc pl-6 mt-4 text-gray-400">
                <li>Customizable schedules</li>
                <li>Tailored lesson plans</li>
                <li>Interactive whiteboards and real-time collaboration</li>
              </ul>
            </div>

            {/* Option 2 */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-indigo-400 mb-2">Group Tutoring</h3>
              <p className="text-gray-300">
                Learn in small groups to foster collaboration and team-based problem solving while
                maintaining affordability.
              </p>
              <ul className="list-disc pl-6 mt-4 text-gray-400">
                <li>Small class sizes</li>
                <li>Qualified instructors</li>
                <li>Peer interaction and support</li>
              </ul>
            </div>

            {/* Option 3 */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-indigo-400 mb-2">On-Demand Learning</h3>
              <p className="text-gray-300">
                Access a library of pre-recorded lessons, quizzes, and resources available
                24/7 to supplement your learning anytime.
              </p>
              <ul className="list-disc pl-6 mt-4 text-gray-400">
                <li>Self-paced learning modules</li>
                <li>Detailed progress tracking</li>
                <li>Available anytime, anywhere</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Accessibility Features Section */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-indigo-400 mb-6">Accessibility & Inclusivity</h2>
          <p className="text-gray-300">
            Equity in education is at the core of what we do. Our platform
            is equipped with tools to support all students, including those with disabilities and
            English language learners (ELLs). Features include:
          </p>
          <ul className="list-disc pl-6 mt-4 text-gray-400">
            <li>Screen reader support and keyboard navigation</li>
            <li>Captioned video lessons</li>
            <li>Multilingual content and ELL support</li>
            <li>Personalized learning plans for diverse needs</li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-6 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} EduLink. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
