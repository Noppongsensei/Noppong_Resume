import { Code, Lightbulb, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: 'Engineering Mindset',
      description: 'Strong problem-solving & debugging skills across coding, Docker, and network labs',
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'System Design',
      description: 'Logical thinking with experience in parsing engines, recursion, and database modeling',
    },
    {
      icon: <Users size={24} />,
      title: 'Teamwork',
      description: 'Collaborative during database & Laravel multi-user testing and technical communication',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Hello, I'm Noppong
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              I am a Computer Engineering student at Chiang Mai University (Faculty of Engineering).
              I enjoy building reliable software and understanding systems from the ground up.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              My recent work includes a Java-based strategy parser & evaluator for a turn-based game,
              and a full-stack Laravel web application backed by a well-designed MySQL schema.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I learn new tools quickly and value clean design, clear communication, and steady improvement.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="text-lg font-semibold text-gray-900 mb-6">Quick Facts</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-gray-400">📍</span>
                <span className="text-gray-600">Chiang Mai, Thailand</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400">🎓</span>
                <span className="text-gray-600">Computer Engineering</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400">🏫</span>
                <span className="text-gray-600">Chiang Mai University</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400">💻</span>
                <span className="text-gray-600">Aspiring Software Developer</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700">
                {item.icon}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
