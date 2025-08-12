export default function HomePage() {
  return (
    <div className="flex flex-col bg-gray-100 text-gray-800">
      {/* Hero Section */}
      <section className="bg-cover bg-center text-white py-24 px-6" style={{
        backgroundImage: `url('/hero-placeholder.jpg')`
      }}>
        <div className="max-w-3xl mx-auto text-center bg-black bg-opacity-60 p-8 rounded-lg">
          <h2 className="text-4xl font-bold mb-4">Your Trusted Partner for Oils & Spare Parts</h2>
          <p className="text-lg">
            Serving quality lubricants, two-wheeler parts, and tractor accessories to keep you moving.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-10 text-blue-900">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h4 className="text-xl font-bold mb-2 text-blue-700">Lubricant Oils</h4>
              <p>Engine oil, brake oil, gear oil, and all types of lubricants for smooth vehicle performance.</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h4 className="text-xl font-bold mb-2 text-blue-700">Two-Wheeler Spare Parts</h4>
              <p>All essential components for bikes and scooters — reliable and affordable parts available.</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h4 className="text-xl font-bold mb-2 text-blue-700">Tractor Accessories</h4>
              <p>Pins, small tools, and accessories for tractors and farming equipment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6 text-blue-900">About Us</h3>
          <p className="text-lg leading-relaxed">
            Virbhadra Automobiles and Oil Services is a locally trusted shop providing high-quality automotive oils,
            genuine spare parts, and essential tractor accessories. We pride ourselves on customer satisfaction,
            product reliability, and honest pricing. Whether you're a bike owner, a mechanic, or a farmer, we're here to help.
          </p>
        </div>
      </section>
    </div>
  );
}
