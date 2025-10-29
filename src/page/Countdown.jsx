import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getInitialTimeLeft());
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getInitialTimeLeft());
    }, 250);

    return () => clearInterval(timer);
  }, []);

  function format(n) {
    return String(n).padStart(2, "0");
  }

  const isFinished = timeLeft.total <= 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="relative w-full max-w-lg bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl shadow-2xl p-6 text-center">
        <h2 className="text-xl sm:text-2xl font-semibold text-pink-600 mb-2">
          Hitung Mundur Menuju 30 Oktober 🎉
        </h2>

        {!isFinished ? (
          <>
            <p className="text-sm text-gray-600 mb-4">
              Sampai detik spesial itu — siap-siap ya 💖
            </p>

            <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-6">
              <TimeBox label="Hari" value={format(timeLeft.days)} />
              <TimeBox label="Jam" value={format(timeLeft.hours)} />
              <TimeBox label="Menit" value={format(timeLeft.minutes)} />
              <TimeBox label="Detik" value={format(timeLeft.seconds)} />
            </div>

            <p className="text-xs text-gray-500">
              Waktu target: <strong>30 Oktober</strong> (waktu Jakarta, GMT+7)
            </p>
          </>
        ) : (
          <>
            <div className="mb-4">
              <BurstHearts />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-2">
              Selamat Ulang Tahun! 🎂💖
            </h3>
            <p className="text-gray-700 mb-4">
              Semoga hari ini penuh cinta, tawa, dan kejutan manis. Kamu
              spesial!
            </p>

            <button
              onClick={() => {
                navigate("/home");

                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg shadow-md transition"
            >
              Buka Kejutan 🎁
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- helper components ---------- */

function TimeBox({ label, value }) {
  return (
    <div className="flex flex-col items-center justify-center bg-white/70 rounded-lg py-3 px-2 shadow-sm">
      <div className="text-2xl sm:text-3xl font-semibold text-pink-600">
        {value}
      </div>
      <div className="text-xs text-gray-600 mt-1">{label}</div>
    </div>
  );
}

/* Simple hearts burst when finished */
function BurstHearts() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <div className="flex gap-3">
        <span className="text-3xl animate-pop text-pink-500">💖</span>
        <span className="text-3xl animate-pop animation-delay-100 text-pink-400">
          💗
        </span>
        <span className="text-3xl animate-pop animation-delay-200 text-pink-600">
          💘
        </span>
      </div>

      {/* Tailwind custom classes for animation (you can paste into your globals if not present) */}
      <style>{`
        .animate-pop {
          transform-origin: center;
          animation: pop 900ms cubic-bezier(.2,.9,.3,1) forwards;
        }
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }

        @keyframes pop {
          0% { transform: scale(0.2) translateY(6px); opacity: 0; }
          60% { transform: scale(1.15) translateY(-6px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ---------- time calculation ---------- */

function getInitialTimeLeft() {
  // Gunakan timezone +07:00 (Asia/Jakarta) untuk target 30 Oktober
  const now = new Date();

  // Tentukan tahun target: jika sekarang sudah melewati 30 Okt tahun ini,
  // target di tahun berikutnya. Ini membuat komponen robust.
  const thisYear = now.getFullYear();
  let target = new Date(`${thisYear}-10-30T00:00:00+07:00`);

  if (now.getTime() >= target.getTime()) {
    // sudah lewat -> next year
    target = new Date(`${thisYear + 1}-10-30T00:00:00+07:00`);
  }

  const total = target.getTime() - now.getTime();

  const secondsTotal = Math.max(0, Math.floor(total / 1000));
  const days = Math.floor(secondsTotal / (24 * 3600));
  const hours = Math.floor((secondsTotal % (24 * 3600)) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = Math.floor(secondsTotal % 60);

  return {
    total,
    days,
    hours,
    minutes,
    seconds,
  };
}
