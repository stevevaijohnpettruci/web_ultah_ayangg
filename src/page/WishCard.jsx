import { useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function WishCard() {
  const navigate = useNavigate();


  const handleNext = () => {
    navigate("/video-ucapan"); 
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg p-6 sm:p-8 rounded-2xl backdrop-blur-sm bg-black/30 shadow-xl border border-white/40">
        <h1 className="text-2xl sm:text-3xl font-bold text-pink-300 text-center mb-4">
          Wish Card untuk Ayangg💕
        </h1>
        <p className="text-white text-center text-base sm:text-lg mb-3">
          Sebelumnya kamu udah liatkan foto-foto kita? lucukannn🥰
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-3">
          Selamat Ultah Ya Cantiknya akuuuuu
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-3">
          Aku gak mau banyak permintaan ke kamu tapiii cukup...
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-6">
            Jangan selalu tanyain "Kamu sayang ga sih sama aku?" karena jawabannya akan tetep sama sampai kapanpun!
        </p>
        <p className="text-white text-center text-base sm:text-lg mb-6">
            AKUUU SAYANGG BANGETT SAMA KAMUUU💕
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
