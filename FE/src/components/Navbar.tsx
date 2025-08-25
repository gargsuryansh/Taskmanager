import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-md py-4">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
          TaskMaster
        </Link>
        <nav className="space-x-4 flex items-center">
          <Link
            to="/login"
            className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Register
          </Link>
          <DarkModeToggle />
        </nav>
      </div>
    </header>
  );
}