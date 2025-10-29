export default function VideoUcapan() {

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-white/40 backdrop-blur-lg border border-white/50 rounded-2xl shadow-2xl p-6 w-[90%] max-w-md text-center">
        <h1 className="text-2xl font-bold text-pink-600 mb-4">
          Video Ucapan Ultah 💝
        </h1>

        <div className="rounded-xl overflow-hidden shadow-md mb-4">
          <video
            src="/Video Ucapan Ultah.mp4"
            controls
            autoPlay
            loop
            className="w-full h-100 object-cover"
          />
        </div>

        <p className="text-pink-700 text-base mb-2">
          Buat kamu yang paling spesial 💖
        </p>
        <p className="text-pink-600 text-sm">
          Semoga hari ini penuh kebahagiaan dan senyum manis dari kamu 🌷
        </p>
      </div>
    </div>
  );
}
