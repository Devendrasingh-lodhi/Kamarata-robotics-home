import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="bg-gray-800 py-6 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-400">
          Kamarata Robotics Technology & Automation Pvt. Ltd.
        </h1>
        <p className="text-center text-gray-300 mt-2">
          Innovating Industrial Automation
        </p>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <h2 className="text-4xl font-bold mb-4 text-blue-300">
          Empowering the Future of Automation
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl">
          We deliver cutting-edge robotics and automation solutions for industries seeking
          to improve productivity, quality, and efficiency through innovation.
        </p>
      </section>

      <section className="py-16 bg-gray-800">
        <h3 className="text-2xl font-semibold text-center mb-10 text-blue-300">
          Our Products & Services
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {[
            {title: 'Industrial Robots', desc: 'Precision robotic arms for manufacturing automation.'},
            {title: 'AI Vision Systems', desc: 'Machine vision and inspection powered by artificial intelligence.'},
            {title: 'Automation Consulting', desc: 'End-to-end automation design and deployment services.'}
          ].map((item, i) => (
            <div key={i} className="bg-gray-700 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform">
              <h4 className="text-xl font-bold mb-2 text-blue-400">{item.title}</h4>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 bg-gray-900 text-center">
        <h3 className="text-2xl font-semibold mb-4 text-blue-300">Contact Us</h3>
        <p className="text-gray-300">Email: info@kamarata.com | Phone: +91-9876543210</p>
      </section>

      <footer className="bg-gray-800 py-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Kamarata Robotics Technology & Automation Pvt. Ltd. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
