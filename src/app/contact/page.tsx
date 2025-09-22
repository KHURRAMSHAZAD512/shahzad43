export default function ContactPage() {
  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl font-bold text-indigo-700 mb-8">Contact Me</h2>
      <div className="bg-gradient-to-br from-white/80 to-blue-50 shadow-2xl rounded-2xl p-12 max-w-lg mx-auto border border-indigo-100 backdrop-blur-md">
        <p className="text-lg text-gray-700 mb-8">
          Let’s connect and work together! Reach me on:
        </p>
        <div className="space-y-4 text-left text-gray-800">
          <p><strong>📞 Phone:</strong> 03455150512</p>
          <p><strong>💬 WhatsApp:</strong> 03455150512</p>
          <p><strong>📧 Email:</strong> khurram0551512@gmail.com</p>
        </div>
      </div>
    </section>
  );
}
