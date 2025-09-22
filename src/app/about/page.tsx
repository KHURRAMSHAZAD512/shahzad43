export default function AboutPage() {
  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl font-bold text-indigo-700 mb-8">About Me</h2>
      <div className="backdrop-blur-xl bg-white/60 shadow-2xl rounded-2xl p-12 max-w-3xl mx-auto border border-indigo-200">
        <p className="text-lg text-gray-700 leading-relaxed">
          Hi, I’m <span className="font-bold text-indigo-700">Khurram</span>, a passionate web developer.  
          I specialize in <span className="text-purple-600 font-semibold">Next.js</span> &{" "}
          <span className="text-blue-600 font-semibold">TailwindCSS</span>.  
          My focus is on crafting <strong>clean, modern, and user-friendly designs</strong> 
          with a touch of creativity. 🚀
        </p>
      </div>
    </section>
  );
}
