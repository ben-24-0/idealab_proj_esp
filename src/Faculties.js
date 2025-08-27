export default function Faculties() {
  const facultyList = [
    {
      name: "Tom Anto",
      role: "Faculty In-Charge",
      img: "/tom.jpg", // replace with real image path
      desc: "Guiding innovation and research at AICTE IDEA Lab.",
    },
    {
      name: "Abi Mathew",
      role: "Assistant Professor",
      img: "/abi.jpg",
      desc: "Expert in prototyping and hands-on digital fabrication.",
    },
    {
      name: "Noble G",
      role: "Coordinator",
      img: "/noble.jpg",
      desc: "Passionate about mentoring students in creative projects.",
    },
  ];

  const ambassadors = [
    {
      name: "Student 1",
      role: "Ambassador",
      img: "/student1.jpg",
      desc: "Helping peers explore innovation and prototyping.",
    },
    {
      name: "Student 2",
      role: "Ambassador",
      img: "/student2.jpg",
      desc: "Encouraging collaboration and creativity in the lab.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-20">
      <section className="py-20 bg-gray-950 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
            Our Team
          </h2>

          {/* Faculties */}
          <h3 className="text-2xl font-semibold text-gray-200 mb-6 text-center">
            Faculties
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
            {facultyList.map((faculty, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition"
              >
                <img
                  src={faculty.img}
                  alt={faculty.name}
                  className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                />
                <h4 className="text-xl font-semibold text-white">
                  {faculty.name}
                </h4>
                <p className="text-yellow-400">{faculty.role}</p>
                <p className="text-gray-400 mt-2">{faculty.desc}</p>
              </div>
            ))}
          </div>

          {/* Student Ambassadors */}
          <h3 className="text-2xl font-semibold text-gray-200 mb-6 text-center">
            Student Ambassadors
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {ambassadors.map((student, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition"
              >
                <img
                  src={student.img}
                  alt={student.name}
                  className="w-28 h-28 object-cover rounded-full mx-auto mb-4"
                />
                <h4 className="text-lg font-semibold text-white">
                  {student.name}
                </h4>
                <p className="text-blue-400">{student.role}</p>
                <p className="text-gray-400 mt-2">{student.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
