const About = () => {
  return (
    <section
      id="about"
      className="bg-emerald-950 text-white py-20 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-amber-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
            Discover Our Purpose
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            About <span className="text-amber-400">Abed</span>
          </h2>

          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
        </div>

        {/* About Content */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-100 text-lg leading-8 mb-6">
            Abed was created with a simple purpose: to help people explore
            Islam, learn about its beautiful teachings, understand the Holy
            Quran, and strengthen their connection with Allah.
          </p>

          <p className="text-emerald-200 text-base leading-8 mb-6">
            Our goal is to provide a welcoming platform where everyone can
            discover Islamic knowledge, explore the teachings of the Quran,
            learn about Islamic values, and find inspiration to grow in their
            faith.
          </p>

          <p className="text-emerald-200 text-base leading-8 mb-10">
            Whether you want to read the Quran, learn more about Islam, remember
            Allah through daily duas, or improve your spiritual journey, Abed is
            here to support you. We believe that every small step towards
            knowledge and faith matters.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 hover:-translate-y-1 transition duration-300">
              <h3 className="text-amber-400 text-xl font-bold mb-3">
                ✦ Learn About Islam
              </h3>
              <p className="text-emerald-200 text-sm leading-7">
                Explore Islamic beliefs, values, teachings, history, and the
                beauty of Islamic culture.
              </p>
            </div>

            <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 hover:-translate-y-1 transition duration-300">
              <h3 className="text-amber-400 text-xl font-bold mb-3">
                📖 Explore the Quran
              </h3>
              <p className="text-emerald-200 text-sm leading-7">
                Read and explore the Holy Quran, understand its teachings, and
                discover the wisdom within its verses.
              </p>
            </div>

            <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 hover:-translate-y-1 transition duration-300">
              <h3 className="text-amber-400 text-xl font-bold mb-3">
                🤲 Strengthen Your Faith
              </h3>
              <p className="text-emerald-200 text-sm leading-7">
                Discover daily duas, remember Allah, build good habits, and grow
                spiritually through everyday actions.
              </p>
            </div>
          </div>

          {/* Closing Message */}
          <div className="mt-14">
            <p className="text-amber-300 text-xl md:text-2xl font-semibold italic">
              "Seek knowledge, remember Allah, and grow in faith."
            </p>

            <p className="text-emerald-300 text-sm mt-4 tracking-widest">
              Learn • Reflect • Remember • Grow
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="bg-emerald-950 text-white py-20 px-6 md:px-12"
//     >
//       <div className="max-w-6xl mx-auto">
//         {/* Section Heading */}
//         <div className="text-center mb-14">
//           <p className="text-amber-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
//             Discover Our Purpose
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold mb-5">
//             About <span className="text-amber-400">Ramadan Planner</span>
//           </h2>

//           <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
//         </div>

//         {/* About Content */}
//         <div className="max-w-4xl mx-auto text-center">
//           <p className="text-emerald-100 text-lg leading-8 mb-6">
//             Ramadan Planner was developed with a simple purpose: to help people
//             learn more about Islam, its beautiful culture, the Holy Quran, and
//             the blessed month of Ramadan.
//           </p>

//           <p className="text-emerald-200 text-base leading-8 mb-6">
//             Our goal is to provide a welcoming platform where everyone can
//             explore Islamic teachings, understand the significance of Ramadan,
//             learn about its traditions, and strengthen their connection with
//             their faith.
//           </p>

//           <p className="text-emerald-200 text-base leading-8 mb-10">
//             We also aim to make Ramadan more organized and meaningful by helping
//             you plan your daily prayers, Quran recitation, duas, good deeds,
//             spiritual goals, and other activities. Whether you are learning
//             something new or looking to improve your Ramadan routine, this
//             platform is here to support your journey.
//           </p>

//           {/* Features */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
//             <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 transition duration-300">
//               <h3 className="text-amber-400 text-xl font-bold mb-3">
//                 ✦ Learn About Islam
//               </h3>
//               <p className="text-emerald-200 text-sm leading-7">
//                 Explore Islamic beliefs, values, teachings, history, and the
//                 beauty of Islamic culture.
//               </p>
//             </div>

//             <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 transition duration-300">
//               <h3 className="text-amber-400 text-xl font-bold mb-3">
//                 📖 Explore the Quran
//               </h3>
//               <p className="text-emerald-200 text-sm leading-7">
//                 Learn about the Holy Quran, its importance, teachings, and the
//                 value of daily recitation.
//               </p>
//             </div>

//             <div className="bg-emerald-900/70 border border-emerald-800 p-6 rounded-xl hover:border-amber-400 transition duration-300">
//               <h3 className="text-amber-400 text-xl font-bold mb-3">
//                 🌙 Plan Your Ramadan
//               </h3>
//               <p className="text-emerald-200 text-sm leading-7">
//                 Organize your prayers, duas, Quran reading, good deeds, and
//                 daily Ramadan goals.
//               </p>
//             </div>
//           </div>

//           {/* Closing Message */}
//           <div className="mt-14">
//             <p className="text-amber-300 text-xl md:text-2xl font-semibold italic">
//               "Make every day of Ramadan count."
//             </p>

//             <p className="text-emerald-300 text-sm mt-4">
//               Learn • Reflect • Plan • Grow
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;
