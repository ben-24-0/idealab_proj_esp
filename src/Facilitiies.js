import React from "react";

// Array of facilities with multiple images
const facilitiesData = [
  {
    title: "3D and Resin Printing",
    desc: "Advanced 3D and resin printing technology for rapid prototyping and custom manufacturing",
    imgs: ["/3d-resin1.jpg", "/3d-resin2.jpg", "/3d-resin3.jpg"],
    link: "#",
  },
  {
    title: "Laser Cutting",
    desc: "Precision laser cutting for materials like wood, acrylic, metal, and more",
    imgs: ["/laser1.jpg", "/laser2.jpg"],
    link: "#",
  },
  {
    title: "Sublimation Workstation",
    desc: "Professional sublimation printing for textiles, mugs, and custom products",
    imgs: ["/sublimation1.jpg", "/sublimation2.jpg"],
    link: "#",
  },
  {
    title: "Electronic Workstation",
    desc: "Complete electronics lab with soldering stations, testing equipment, and components",
    imgs: ["/electronic1.jpg", "/electronic2.jpg", "/electronic3.jpg"],
    link: "#",
  },
];

const Facilities = () => {
  return (
    <section className="facilities-section py-12 bg-[#0f1d3f] text-white">
      <div className="container mx-auto px-4 text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">OUR FACILITIES</h2>
        <p className="text-lg">
          State-of-the-art equipment for innovation and manufacturing
        </p>
      </div>
      <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {facilitiesData.map((facility, index) => (
          <div
            key={index}
            className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="grid grid-cols-2 gap-1">
              {facility.imgs.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${facility.title} ${i + 1}`}
                  className="w-full h-32 object-cover"
                />
              ))}
            </div>
            <div className="p-4 text-left">
              <h3 className="text-xl font-semibold mb-2">{facility.title}</h3>
              <p className="text-gray-300 mb-4">{facility.desc}</p>
              <a
                href={facility.link}
                className="text-yellow-400 font-semibold hover:underline"
              >
                LEARN MORE →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
