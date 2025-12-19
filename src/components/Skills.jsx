const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'PHP', 'JavaScript', 'HTML/CSS', 'SQL (MySQL)', 'Assembly (SMC Architecture)'],
    },
    {
      title: 'Frameworks & Tools',
      skills: ['JavaScript Frameworks', 'Laravel', 'Docker', 'Git/GitHub', 'WSL (Ubuntu)', 'Apache/Nginx', 'Wireshark'],
    },
    {
      title: 'Database',
      skills: ['MySQL', 'ER/EER Modeling', 'Normalization', 'DBeaver'],
    },
    {
      title: 'Networking',
      skills: ['VLAN', 'RIP v2', 'NAT', 'OSPF', 'IPv6'],
    },
    {
      title: 'Academic Experience & Labs',
      skills: [
        'Cisco labs: VLAN, STP, EtherChannel',
        'Packet analysis (HTTP/DNS) & raw request inspection',
        'Remote VM usage (AWS, Azure, DigitalOcean, GCP)',
        'Assembly ↔ machine code conversion & behavioral simulator',
        'Recursion (GCD, multiplication, combination)',
        'Stack/register management & instruction optimization',
      ],
    },
    {
      title: 'Soft Skills',
      skills: [
        'Problem-solving & debugging',
        'System design mindset',
        'Collaboration in multi-user testing',
        'Technical communication',
        'Learn new tools quickly',
        'Time management across multiple projects',
      ],
    },
    {
      title: 'Languages',
      skills: ['Thai (Native)', 'English (Intermediate — Technical Documentation Level)'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Skills
          </h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
