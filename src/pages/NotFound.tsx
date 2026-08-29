import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="bg-pink-700 min-h-screen flex items-center justify-center px-4">
      <div className="text-center text-white">
        <p className="text-7xl sm:text-9xl font-bold">404</p>
        <h1 className="text-2xl sm:text-3xl font-semibold mt-4 mb-2">
          Page Not Found
        </h1>
        <p className="text-pink-100 mb-8">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
