export default function HomePage() {
  return (
    <div>
      <section className="relative w-full h-[70vh]">
        <img
          src="https://images.unsplash.com/photo-1524492449090-1a0639c1dc99"
          alt="Pakistan Tourism"
          className="w-full h-[70vh] object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white text-center">
            🌍 Welcome to Tourism in Pakistan
          </h1>
        </div>
      </section>

      <section className="p-10 text-center">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Explore Natural Beauty</h2>
        <p className="text-lg text-gray-700">
          Pakistan is a land of breathtaking landscapes, rich history, and diverse culture.
          From the mighty Karakoram peaks to the beaches of Gwadar, adventure awaits you.
        </p>
      </section>
    </div>
  );
}
