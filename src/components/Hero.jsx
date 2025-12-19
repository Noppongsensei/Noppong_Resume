import { ArrowDown, Download, Mail, MapPin, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gray-100 border-4 border-gray-200 flex items-center justify-center text-4xl font-bold text-gray-400">
              NA
            </div>
          </div>
          
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-4">
            Computer Engineering – Chiang Mai University
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Noppong
            <br />
            <span className="text-gray-400">Anakhaphruek</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            Computer Engineering student at Chiang Mai University.
            Interested in full-stack development, systems, and networking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-gray-600 mb-8">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-gray-400" />
              Chiang Mai, Thailand
            </span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a
              href="tel:+66962377111"
              className="inline-flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Phone size={16} className="text-gray-400" />
              096-237-7111
            </a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a
              href="mailto:noppongsen.sensei@gmail.com"
              className="inline-flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Mail size={16} className="text-gray-400" />
              noppongsen.sensei@gmail.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <a
              href="/Noppong_Anakhaphruek_CV.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
            >
              Download CV (PDF)
              <Download size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Contact
            </a>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors animate-bounce"
          >
            <span className="text-sm">Scroll down</span>
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
