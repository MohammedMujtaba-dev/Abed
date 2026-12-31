const Home = () => {
  return (
    <div className="main min-h-screen flex items-center justify-center px-5 py-20 md:py-24">
      <div className="max-w-4xl w-full text-center text-white">
        {/* Small Badge */}
        <p className="inline-block text-amber-400 uppercase tracking-[3px] text-xs md:text-sm font-semibold mb-10 border border-amber-400/30 px-5 py-3 rounded-full bg-emerald-950/40">
          ✦ A Journey of Faith & Spiritual Growth ✦
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[01] tracking-tight mb-8">
          Strengthen Your
          <span className="block text-amber-400 italic mt-3">
            Connection With Allah
          </span>
        </h1>

        {/* Description */}
        <p className="text-gray-200 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-12">
          Discover the beauty of Islam, explore the Holy Quran, and strengthen
          your faith. Bring the remembrance of Allah into your everyday life and
          make every moment meaningful.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="/quran"
            className="w-full sm:w-auto bg-amber-400 text-emerald-950 px-9 py-4 rounded-xl font-bold hover:bg-amber-300 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-amber-400/10"
          >
            Explore Quran →
          </a>

          <a
            href="/about"
            className="w-full sm:w-auto border border-white/50 text-white px-9 py-4 rounded-xl font-semibold hover:bg-white hover:text-emerald-950 transition-all duration-300"
          >
            Explore More
          </a>
        </div>

        {/* Bottom Quote */}
        <div className="mt-9 max-w-xl mx-auto">
          <p className="text-amber-200/90 italic text-sm md:text-base leading-7">
            "So remember Me; I will remember you."
          </p>

          <p className="text-amber-400 text-xs mt-3 tracking-widest uppercase">
            Quran 2:152
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

// const Home = () => {
//   return (
//     <div className="main min-h-screen flex items-center justify-center px-6">
//       <div className="max-w-3xl text-center text-white">
//         {/* Small Badge */}
//         <p className="text-amber-400  uppercase tracking-[4px] text-sm font-semibold mb-6">
//           ✦ A Journey of Faith & Spiritual Growth ✦
//         </p>

//         {/* Main Heading */}
//         <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
//           Make Your Ramadan
//           <span className="block text-amber-400 italic">Worth It!</span>
//         </h1>

//         {/* Description */}
//         <p className="text-gray-200 text-base md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
//           A month of mercy, forgiveness, and countless blessings. Plan your
//           days, strengthen your connection with Allah, and make every moment of
//           Ramadan meaningful.
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//           <a
//             href="#planner"
//             className="bg-amber-400 text-emerald-950 px-8 py-4 rounded-lg font-bold hover:bg-amber-300 transition duration-300 shadow-lg"
//           >
//             Start Your Journey →
//           </a>

//           <a
//             href="#about"
//             className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-950 transition duration-300"
//           >
//             Explore More
//           </a>
//         </div>

//         {/* Bottom Quote */}
//         <p className="mt-12 text-amber-200 italic text-sm md:text-base">
//           "So remember Me; I will remember you." — Quran 2:152
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Home;
