import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import Home from "./page/Home";
import OurGallery from "./page/OurGallery";
import WishCard from "./page/WishCard";
import VideoUcapan from "./page/VideoUcapan";
import Countdown from "./page/Countdown";

function App() {
  return (
    <BrowserRouter>
      <div className="relative w-full min-h-screen overflow-hidden">
        <img
          src="/bg.jpeg"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="absolute inset-0 bg-pink-200/20 backdrop-blur-xs z-10"></div>
        <div className="relative z-20 flex items-center justify-center min-h-screen">
          <Routes>
            <Route path="/" element={<LoginForm />} />
            <Route path="/countdown" element={<Countdown />} />
            <Route path="/home" element={<Home />} />
            <Route path="/our-gallery" element={<OurGallery />} />
            <Route path="/wish-card" element={<WishCard />} />
            <Route path="/video-ucapan" element={<VideoUcapan />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
