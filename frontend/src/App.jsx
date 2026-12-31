import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Quran from "./pages/Quran";
import Contact from "./pages/Contact";
import Surah from "./pages/Surah";

const App = () => {
  return (
    <div>
      <style>
        @import
        url('https://fonts.googleapis.com/css2?family=Jersey+15&display=swap');
      </style>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/quran" element={<Quran />} />
          <Route path="/quran/:id" element={<Surah />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};
export default App;
