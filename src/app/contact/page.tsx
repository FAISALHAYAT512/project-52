export default function ContactPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-green-700 mb-6">📩 Contact Us</h1>
      <p className="text-lg text-gray-700 mb-4">
        Have questions about tourism in Pakistan? Reach out to us for travel guides, tours, and adventure tips.
      </p>

      <form className="flex flex-col gap-4 max-w-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="border rounded p-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border rounded p-3"
        />
        <textarea
          placeholder="Your Message"
          className="border rounded p-3"
        />
        <button
          type="submit"
          className="bg-green-700 text-white py-2 px-4 rounded-lg"
        >
          Send Message
        </button>
      </form>

      <div className="mt-8 text-lg text-gray-700">
        📧 Email: faisalhayath98@gmail.com <br />
        ☎️ Phone: 0341-11094193
      </div>
    </div>
  );
}
