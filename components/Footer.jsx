export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-6 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
          <p>Virbhadra Automobiles & Oil Services</p>
          <p>NH-31, Near XYZ Petrol Pump</p>
          <p>Bhagalpur, Bihar, India</p>
          <p>Phone: +91-9876543210</p>
          <p>Email: virbhadra.oilshop@gmail.com</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><a href="#services" className="hover:text-yellow-300 transition">Our Services</a></li>
            <li><a href="#about" className="hover:text-yellow-300 transition">About Us</a></li>
            <li><a href="#contact" className="hover:text-yellow-300 transition">Contact</a></li>
          </ul>
        </div>

        {/* Hours / Branding */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Opening Hours</h3>
          <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
          <p>Sunday: Closed</p>
          <div className="mt-4 text-yellow-300 font-semibold">
            Trusted Since 2001
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-6 border-t border-blue-600 pt-4 text-center text-xs">
        © {new Date().getFullYear()} Virbhadra Automobiles & Oil Services. All rights reserved.
      </div>
    </footer>
  );
}
