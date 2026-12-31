import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Quran = () => {
  const [d, setD] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [surah, setSurah] = useState("");

  useEffect(() => {
    const getSurahs = async () => {
      try {
        const response = await fetch("https://ummahapi.com/api/quran/surahs");

        if (!response.ok) {
          setError("Failed to fetch Surahs");
          throw new Error("Failed to fetch Surahs");
        }

        const result = await response.json();

        console.log(result);
        setD(result);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError("Unable to load Surahs. Please try again.");
        setLoading(false);
      }
    };

    getSurahs();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <p className="text-lg text-amber-400">Loading Quran...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <p className="text-red-400">{error}</p>
      </div>
    );

  if (!d)
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <p className="text-gray-400">No data found</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-neutral-950 to-emerald-950 text-white py-16 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-sm font-semibold mb-3">
            The Holy Quran
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Explore the <span className="text-amber-400">Quran</span>
          </h1>

          <p className="text-gray-300 mt-4 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Read and explore all the Surahs of the Holy Quran. Discover the
            beauty and wisdom of its verses.
          </p>

          <div className="w-20 h-1 bg-amber-400 mx-auto mt-6 rounded-full"></div>

          {/* Search */}
          <div className="flex max-w-xl mx-auto border border-amber-400/40 rounded-xl mt-8 overflow-hidden bg-neutral-900/70 focus-within:border-amber-400 transition">
            <input
              type="text"
              value={surah}
              className="p-4 w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              placeholder="Search any Surah..."
              onChange={(e) => {
                setSurah(e.target.value);
              }}
            />

            {surah && (
              <button
                onClick={() => setSurah("")}
                className="px-5 text-amber-400 hover:text-white transition"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="flex justify-center mb-10">
          <div className="bg-emerald-900/60 border border-amber-400/30 rounded-xl px-4 py-2 text-center shadow-lg">
            <p className="text-gray-300 text-sm mb-1">Total Surahs</p>
            <p className="text-xl font-bold text-amber-400">{d.data.total}</p>
          </div>
        </div>

        {/* Surah List */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {d.data.surahs
            .filter((res) =>
              res.name_english.toLowerCase().includes(surah.toLowerCase()),
            )
            .map((res) => (
              <Link
                to={`/quran/${res.number}`}
                key={res.number}
                className="group"
              >
                <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900/80 to-neutral-900 border border-emerald-700/60 hover:border-amber-400/70 rounded-xl p-6 shadow-lg hover:shadow-amber-400/10 hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-2xl group-hover:bg-amber-400/10 transition"></div>

                  <div className="relative flex items-center gap-4">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rotate-45 border border-amber-400/50 rounded-lg group-hover:bg-amber-400 transition duration-300">
                      <span className="-rotate-45 text-amber-400 group-hover:text-neutral-950 font-bold">
                        {res.number}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-white group-hover:text-amber-400 transition">
                        {res.name_english}
                      </h2>
                      <p className="text-xs text-gray-400 mt-1">
                        Surah {res.number}
                      </p>
                    </div>

                    <div className="text-amber-400 text-xl group-hover:translate-x-1 transition-transform">
                      →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {/* No Results */}
        {d.data.surahs.filter((res) =>
          res.name_english.toLowerCase().includes(surah.toLowerCase()),
        ).length === 0 && (
          <p className="text-center text-gray-400 mt-12">
            No Surah found matching "{surah}".
          </p>
        )}
      </div>
    </div>
  );
};

export default Quran;
