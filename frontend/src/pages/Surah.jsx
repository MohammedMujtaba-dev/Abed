import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
const Surah = () => {
  const { id } = useParams();

  const [d, setD] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getSurah = async () => {
      try {
        const response = await fetch(
          `https://ummahapi.com/api/quran/surah/${id}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Surah");
        }

        const result = await response.json();

        console.log(result);
        setD(result.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    getSurah();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <p className="text-lg text-amber-400">Loading Surah...</p>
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
    <div className="min-h-screen bg-[#ECFDF5]">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Surah Header */}
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-neutral-950 text-white rounded-2xl p-8 md:p-12 text-center shadow-xl mb-10 border border-emerald-800">
          <p className="text-amber-400 text-sm uppercase tracking-[0.3em] mb-5">
            The Holy Quran
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {d.surah.name_arabic}
          </h1>

          <h2 className="text-2xl font-semibold mb-2">
            {d.surah.name_english}
          </h2>

          <p className="text-emerald-200 text-lg">{d.surah.name_translation}</p>

          <div className="mt-7 inline-block bg-neutral-950/50 border border-amber-400/40 px-6 py-2 rounded-full text-sm text-amber-400">
            Surah {id} <span className="mx-2">•</span> {d.total_verses} Verses
          </div>

          <Link
            to="/quran"
            className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-neutral-950 z-50 fixed bottom-20 right-10 bg-amber-100 border-2 rounded-full p-3  text-emerald-400 hover:text-amber-500 font-semibold transition-colors mb-6"
          >
            ← Back
          </Link>
        </div>

        {/* Verses Heading */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-emerald-950">Verses</h2>

          <p className="text-sm text-emerald-800">{d.total_verses} Ayahs</p>
        </div>

        {/* Verses */}
        <div className="space-y-5">
          {d.verses.map((res, key) => (
            <div
              key={key}
              className="bg-white border border-emerald-100 rounded-xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:border-amber-300 transition duration-300"
            >
              {/* Verse Number */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-emerald-900 text-amber-400 font-semibold text-sm">
                  {key + 1}
                </span>

                <span className="text-xs uppercase tracking-wider text-emerald-800 font-semibold">
                  Ayah {key + 1}
                </span>
              </div>

              {/* Arabic */}
              <p
                dir="rtl"
                className="text-3xl md:text-4xl leading-[2.2] text-right text-neutral-900 mb-8 font-medium"
              >
                {res.arabic}
              </p>

              {/* Translation Section */}
              <div className="border-t border-emerald-100 pt-5 space-y-5">
                {/* Transliteration */}
                <div>
                  <h3 className="text-sm font-bold text-emerald-900 mb-2">
                    Transliteration
                  </h3>

                  <p className="text-neutral-600 leading-7">
                    {res.transliteration}
                  </p>
                </div>

                {/* Translation */}
                <div>
                  <h3 className="text-sm font-bold text-emerald-900 mb-2">
                    Translation
                  </h3>

                  <p className="text-neutral-700 leading-7 text-base">
                    {res.translations.yusuf_ali}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-8 border-t border-emerald-200">
          <p className="text-emerald-950 text-sm font-medium">
            May the Quran bring peace and guidance to your heart.
          </p>

          <p className="text-emerald-700 text-xs mt-2">
            Read • Reflect • Understand
          </p>
        </div>
      </div>
    </div>
  );
};

export default Surah;
