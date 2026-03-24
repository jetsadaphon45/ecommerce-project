import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative h-[100svh] bg-white text-gray-900 overflow-hidden flex flex-col">

      {/* ===== Background 3 Columns ===== */}
      <div className="absolute inset-0 grid grid-cols-3 -z-10">
        <div className="bg-white"></div>
        <div className="bg-gray-100"></div>
        <div className="bg-white"></div>
      </div>

      {/* ===== Hero Section ===== */}
      <div className="flex-1 grid md:grid-cols-3 items-center px-6 md:px-16">

        {/* LEFT */}
        <div className="space-y-4 hidden md:block">
          <p className="text-base leading-relaxed text-gray-600">
            Bringing Joy With Fresh, <br />
            <span className="text-gray-900 font-semibold">
              Homemade Baked
            </span> <br />
            Delights
          </p>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            Baking Smiles, <br />
            One Pastry At A Time
          </h1>

          <p className="text-gray-500 mt-3 text-sm md:text-base">
            Taste The Warmth, Love, And Tradition In Every Bite.
          </p>

          <Link to="/shop">
            <button className="mt-5 bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full font-semibold shadow-md transition">
              See Our Menu
            </button>
          </Link>

          <img
            src="/boat.png"
            alt="Product"
            className="mt-6 w-[220px] md:w-[300px] object-contain"
          />
        </div>

        {/* RIGHT */}
        <div className="space-y-4 text-right hidden md:block">
          <div>
            <span className="text-3xl md:text-4xl font-bold text-gray-900">
              4.8
            </span>
            <span className="text-yellow-500 ml-2 text-sm">★★★★★</span>
            <p className="text-xs text-gray-500">(4,582 Reviews)</p>
          </div>

          <p className="text-gray-600 text-sm max-w-xs ml-auto leading-relaxed">
            "Amazing Baked Goods Every Time! The Perfect Spot For A Sweet
            Treat Or Special Occasion Baking."
          </p>

          <p className="text-gray-900 text-sm">— Daniel K.</p>
        </div>

      </div>
    </section>
  );
}