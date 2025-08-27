import React, { useEffect, useState } from "react";
import {
  Printer,
  Zap,
  Palette,
  CircuitBoard,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Idealab = () => {
  const [scrollY, setScrollY] = useState(0);
  const labOccupied = true;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const facilities = [
    {
      title: "3D Printing",
      description:
        "Advanced 3D printing technology for rapid prototyping and custom manufacturing",
      icon: <Printer className="w-12 h-12 text-yellow-400" />,
      image:
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
      color: "border-yellow-400",
    },
    {
      title: "Laser Cutting",
      description:
        "Precision laser cutting for materials like wood, acrylic, metal, and more",
      icon: <Zap className="w-12 h-12 text-red-400" />,
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      color: "border-red-400",
    },
    {
      title: "Sublimation Workstation",
      description:
        "Professional sublimation printing for textiles, mugs, and custom products",
      icon: <Palette className="w-12 h-12 text-green-400" />,
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      color: "border-green-400",
    },
    {
      title: "Electronic Workstation",
      description:
        "Complete electronics lab with soldering stations, testing equipment, and components",
      icon: <CircuitBoard className="w-12 h-12 text-yellow-400" />,
      image:
        "https://images.unsplash.com/photo-1518893063132-36e46dbe2428?w=400&h=300&fit=crop",
      color: "border-yellow-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section with Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Image (not background) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/idea.png"
            alt="AICTE IDEA Lab"
            className="max-w-[40%] h-auto object-contain"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Text content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">AICTE </span>
            <span className="text-blue-400">IDEA</span>
            <span className="text-blue-400">Lab</span>
          </h1>
          <h1 className="text-blue-600 text-4xl font-bold">FISAT</h1>
          <br></br>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Innovation Hub for Digital Fabrication and Prototyping
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center"></div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-20 bg-blue-600/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              OUR <span className="text-white">FACILITIES</span>
            </h2>
            <p className="text-xl text-grey max-w-3xl mx-auto">
              State-of-the-art equipment for innovation and manufacturing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className={`bg-gray-900 border-2 ${facility.color} hover:bg-gray-800 transition-all duration-300 group`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {facility.icon}
                    <h3 className="text-xl font-bold text-white ml-3">
                      {facility.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    {facility.description}
                  </p>
                  <button className="text-yellow-400 font-semibold hover:text-white transition-colors duration-200 uppercase text-sm">
                    LEARN MORE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}

      {/* Lab Status Section */}
      <section
        id="lab-status"
        className="py-20 bg-blue-900 border-t border-gray-800"
      >
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            LAB <span className="text-grey-600">STATUS</span>
          </h2>

          {/* Dynamic Occupancy Status */}
          <p className="text-xl mb-8">
            {labOccupied ? (
              <span className="text-red-400 font-semibold">
                ❌ The lab is currently occupied.
              </span>
            ) : (
              <span className="text-green-400 font-semibold">
                ✅ The lab is free and ready!
              </span>
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {labOccupied ? (
              <button className="border-2 border-gray-500 text-gray-500 px-8 py-3 font-semibold cursor-not-allowed uppercase">
                Lab Unavailable
              </button>
            ) : (
              <>
                <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 font-semibold transition-colors duration-200 border-2 border-green-500 uppercase">
                  Book Now
                </button>
                <button className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 font-semibold transition-colors duration-200 uppercase">
                  Take Tour
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-white font-bold text-2xl mb-4">
                AICTE <span className="text-blue-400">IDEA</span>
                <span className="text-blue-400">Lab</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-red-400 uppercase">
                Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-yellow-400 mr-3" />
                  <span className="text-gray-400">info@aicte-idealab.edu</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-400">+91 7736056803</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-red-400 mr-3" />
                  <span className="text-gray-400">FISAT </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500 uppercase text-sm">
              © 2025 AICTE IDEALAB. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Idealab;
