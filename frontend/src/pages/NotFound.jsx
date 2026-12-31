import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] bg-emerald-950 flex items-center justify-center px-6 py-16">
      <div className="max-w-2xl text-center">
        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-amber-400 -tracking-normal">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-6">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-emerald-200 text-base md:text-lg mt-5 leading-8">
          It seems the page you're looking for has wandered away. Don't worry,
          let's bring you back to your spiritual journey.
        </p>

        {/* Islamic Quote */}
        <div className="mt-8 border-y border-emerald-800 py-6">
          <p className="text-2xl text-amber-300 mb-3">
            ﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ ﴾
          </p>

          <p className="text-emerald-200 italic text-sm">
            "And He is with you wherever you are."
          </p>

          <p className="text-amber-400 text-xs mt-2">Quran 57:4</p>
        </div>

        {/* Button */}
        <Link
          to="/"
          className="inline-block mt-9 bg-amber-400 text-emerald-950 px-8 py-4 rounded-lg font-bold shadow-lg hover:bg-amber-300 hover:scale-105 transition duration-300"
        >
          ← Back to Home
        </Link>

        <p className="text-emerald-400 text-sm mt-8">
          Ramadan Planner • Learn • Reflect • Grow
        </p>
      </div>
    </div>
  );
};

export default NotFound;
