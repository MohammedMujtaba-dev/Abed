const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white border-t border-amber-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and Description */}
          <div>
            <h2 className="text-2xl font-bold text-amber-400 mb-4">
              ✦ Abed (The Worshipper)
            </h2>

            <p className="text-emerald-200 text-sm leading-7">
              Strengthen your connection with Allah. Explore the Quran, discover
              Islamic teachings, remember Allah, and make every day meaningful
              through faith and good deeds.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-emerald-100">
              <li>
                <a href="/" className="hover:text-amber-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-amber-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/quran" className="hover:text-amber-400 transition">
                  Quran
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-amber-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Islam */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-5">
              Explore Islam
            </h3>

            <ul className="space-y-3 text-sm text-emerald-100">
              <li>
                <a href="/quran" className="hover:text-amber-400 transition">
                  Read Quran
                </a>
              </li>
              <li>
                <a href="#prayer" className="hover:text-amber-400 transition">
                  Daily Prayers
                </a>
              </li>
              <li>
                <a href="#dua" className="hover:text-amber-400 transition">
                  Duas & Remembrance
                </a>
              </li>
              <li>
                <a
                  href="#knowledge"
                  className="hover:text-amber-400 transition"
                >
                  Islamic Knowledge
                </a>
              </li>
            </ul>
          </div>

          {/* Inspiration */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-5">
              A Reminder
            </h3>

            <p className="text-emerald-200 text-sm leading-7 italic">
              "Indeed, in the remembrance of Allah do hearts find rest."
            </p>

            <p className="text-amber-400 text-sm mt-2">— Quran 13:28</p>

            <p className="text-emerald-200 text-sm mt-5">
              May Allah guide us, forgive us, and accept our good deeds.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-800 mt-12 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-emerald-300 text-sm text-center">
              © 2026 Abed. All Rights Reserved.
            </p>

            <p className="text-amber-400 text-sm font-medium">
              بَارَكَ اللَّهُ فِيكَ ✨
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
