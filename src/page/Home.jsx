import { useEffect } from "react";
import { playMusic } from "../lib/Sound";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    playMusic();
  }, []);

  const handleNext = () => {
    navigate("/our-gallery"); // arahkan ke halaman berikutnya
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg p-6 sm:p-8 rounded-2xl backdrop-blur-sm bg-black/30 shadow-xl border border-white/40">
        <h1 className="text-2xl sm:text-3xl font-bold text-pink-300 text-center mb-4">
          Hai Sayang 💕
        </h1>

        <p className="text-white text-center text-base sm:text-lg mb-3">
          Semoga harimu seindah senyum kamu hari ini 🌸
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-3">
          Aku cuma mau bilang... kamu luar biasa, dan aku bersyukur punya kamu 💖
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-6">
          Tetap semangat ya! Jangan lupa istirahat, minum air, dan tersenyum 😊
        </p>

        {/* Tombol navigasi */}
        <button
          onClick={handleNext}
          className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-lg transition"
        >
          Lanjut
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <p className="text-gray-600 text-sm mt-6 opacity-70">
        dibuat dengan 💗 oleh <span className="text-pink-500">Adhi Nur Ramadan</span> (Your Lover)
      </p>
    </div>
  );
}
