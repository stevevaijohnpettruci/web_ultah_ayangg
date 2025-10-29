import { use, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const data = {
    username: "Dewy&Adhi",
    password: "22Desember2024",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === data.username && password === data.password) {
      navigate("/countdown");
    } else {
      setError("Hehe... coba lagi ya sayang 💖");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm text-center w-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-6">
        Hai sayang 💕
        <br />
        Masuk akun dulu yaa!
      </h1>

      <input
        type="text"
        value={username}
        placeholder="Nama kita berdua 💑"
        className="w-full h-10 border border-pink-300 rounded-lg px-3 mb-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        value={password}
        type="password"
        placeholder="Tanggal spesial kita 🎂"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full h-10 border border-pink-300 rounded-lg px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <button
        onClick={handleSubmit}
        type="button"
        className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition-all"
      >
        Masuk 💖
      </button>
    </div>
  );
}
