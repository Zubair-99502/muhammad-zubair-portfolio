import React from 'react';
import { Code2, Server, Palette, Zap } from 'lucide-react';

const PROFILE_IMAGE = 'https://d64gsuwffb70l.cloudfront.net/698ea98b3544cdb6184b5537_1770958717713_2e207dac.jpeg';

const highlights = [
  { icon: Code2, title: 'Frontend Dev', desc: 'Building responsive UIs with React & Next.js' },
  { icon: Server, title: 'Backend Dev', desc: 'Secure APIs with Express.js & databases' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Clean, modern interfaces with Tailwind CSS' },
  { icon: Zap, title: 'Performance', desc: 'Optimized, fast-loading web applications' },
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Get To Know Me
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <div className="flex-shrink-0 w-full lg:w-auto flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-2xl blur-xl" />
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
                <img
                  src={PROFILE_IMAGE}
                  alt="Muhammad Zubair"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Experience badge */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">2+</div>
                <div className="text-xs opacity-90">Years Exp.</div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
              A Passionate Full Stack Developer Based in Pakistan
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              I'm Muhammad Zubair, a Full Stack Developer with experience building responsive front end interfaces and secure backend systems using modern web technologies.
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed mb-8">
              I love turning complex problems into simple, beautiful, and intuitive solutions. My goal is to build web applications that are not only functional but also provide an exceptional user experience. I'm constantly learning and exploring new technologies to stay at the forefront of web development.
            </p>

            {/* Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
