export default function DestinationsPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        🏞️ Top Tourist Destinations in Pakistan
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Hunza Valley"
            className="w-full h-[250px] object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold">Hunza Valley</h2>
            <p className="text-gray-600">Known as heaven on earth with snow-capped peaks and cultural heritage.</p>
          </div>
        </div>

        <div className="shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1499540633125-484965b60031"
            alt="Fairy Meadows"
            className="w-full h-[250px] object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold">Fairy Meadows</h2>
            <p className="text-gray-600">One of the world’s most beautiful camping sites near Nanga Parbat.</p>
          </div>
        </div>

        <div className="shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1549887534-3db1bd59dcca"
            alt="Gwadar Beach"
            className="w-full h-[250px] object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold">Gwadar Beach</h2>
            <p className="text-gray-600">A peaceful coastal area offering sunsets and fresh seafood.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
