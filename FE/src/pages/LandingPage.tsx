import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
      <Navbar /> 
      
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          TaskMaster 📝
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mb-8">
          Organize your tasks effortlessly. Create, manage, and complete tasks — all in one place.
        </p>

        <div className="space-x-4">
          <Link
            to="/login"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-100 dark:hover:bg-gray-700 transition"
          >
            Register
          </Link>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left w-full">
          {[
            {
              title: "✅ Track Tasks",
              desc: "Easily create and mark tasks as complete.",
            },
            {
              title: "🗂️ Organized",
              desc: "Keep your workflow structured and on schedule.",
            },
            {
              title: "🔒 Secure",
              desc: "Login with JWT for secure access to your tasks.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
