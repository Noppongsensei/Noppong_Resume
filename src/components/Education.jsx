import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Engineering',
      field: 'Computer Engineering',
      school: 'Chiang Mai University',
      schoolThai: 'มหาวิทยาลัยเชียงใหม่',
      faculty: 'Faculty of Engineering',
      facultyThai: 'คณะวิศวกรรมศาสตร์',
      location: 'Chiang Mai, Thailand',
      period: 'Expected 2027',
      gpax: '3.26',
      description:
        'Focused on software development, database design, systems, and networking through hands-on labs and projects.',
      courses: ['Computer Architecture', 'Networking & System Commands', 'Database Architecture', 'DevOps & Linux Environment'],
    },
  ];

  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Education
          </h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative bg-gray-50 rounded-2xl p-8 border border-gray-100"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-white">
                  <GraduationCap size={24} />
                </div>
              </div>

              <div className="pt-6">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <Calendar size={14} />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} />
                    {edu.location}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  {edu.degree}
                </h3>
                <p className="text-lg text-gray-700 mb-1">{edu.field}</p>
                <p className="text-gray-600 mb-1">
                  {edu.school} ({edu.schoolThai})
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  {edu.faculty} ({edu.facultyThai})
                </p>

                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 bg-white text-gray-700 text-sm rounded-full border border-gray-200">
                    GPAX: {edu.gpax}
                  </span>
                </div>

                <p className="text-gray-600 mb-6">{edu.description}</p>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                    Relevant Courses
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white text-gray-700 text-sm rounded-full border border-gray-200"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
