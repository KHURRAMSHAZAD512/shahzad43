export default function HomePage() {
  return (
    <section className="text-center py-24">
      <h2 className="text-6xl font-extrabold mb-6 text-indigo-700 drop-shadow-lg">
        Welcome to My Portfolio
      </h2>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
        Showcasing modern design, creativity, and clean UI with Next.js & TailwindCSS.
      </p>
      <button className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:scale-105 transition-transform duration-300">
        Explore My Work 🚀
      </button>

      <div className="relative mt-12 group">
        <img
          src="khurram.jpg"
          alt="Portfolio"
          className="mx-auto rounded-3xl shadow-2xl border-4 border-white group-hover:scale-105 transition-transform duration-500"width={100} height={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center text-white text-4xl font-bold">
          ✨ My Creative World
        </div>
      </div>
    </section>
  );
}
