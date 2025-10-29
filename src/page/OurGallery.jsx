import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function OurGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const navigate = useNavigate();

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 3000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const images = [
    "/Album/1.jpeg",
    "/Album/2.jpeg",
    "/Album/3.jpeg",
    "/Album/4.jpeg",
    "/Album/5.jpeg",
    "/Album/6.jpeg",
    "/Album/7.jpeg",
    "/Album/8.jpeg",
    "/Album/9.jpeg",
  ];

  return (
    <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center px-4 py-10">
      {/* Tombol kiri */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 bg-white/70 p-2 rounded-full hover:bg-white transition"
      >
        <ChevronLeft className="h-6 w-6 text-pink-500" />
      </button>

      {/* Carousel container */}
      <div
        className="overflow-hidden rounded-2xl w-full sm:w-[90%] md:w-[80%]"
        ref={emblaRef}
      >
        <div className="flex">
          {images.map((src, i) => (
            <div
              key={i}
              className="flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] p-2"
            >
              <img
                src={src}
                alt={`Kita ${i + 1}`}
                className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tombol kanan */}
      <button
        onClick={scrollNext}
        className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 bg-white/70 p-2 rounded-full hover:bg-white transition"
      >
        <ChevronRight className="h-6 w-6 text-pink-500" />
      </button>

      {/* Tombol navigasi bawah */}
      <button
        onClick={() => navigate("/wish-card")}
        className="mt-6 w-full sm:w-[70%] md:w-[50%] bg-pink-500 hover:bg-pink-600 font-semibold text-white py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
      >
        Klik ini sayanggg 💖💖
      </button>
    </div>
  );
}
