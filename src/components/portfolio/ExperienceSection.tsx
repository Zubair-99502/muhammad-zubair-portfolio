import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

type TimelineItem = {
  type: 'work' | 'education';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
};

const timelineItems: TimelineItem[] = [
  {
    type: 'work',
    title: 'Full Stack Developer',
    organization: 'Freelance / Self-Employed',
    location: 'Pakistan',
    period: '2024 - Present',
    description: 'Building modern web applications for clients using the latest technologies.',
    highlights: [
      'Developed responsive front-end interfaces using React and Next.js',
      'Built secure RESTful APIs with Express.js and MongoDB',
      'Integrated Firebase and Supabase for real-time features',
      'Delivered 10+ projects with high client satisfaction',
    ],
  },
  {
    type: 'work',
    title: 'Frontend Developer',
    organization: 'Freelance Projects',
    location: 'Remote',
    period: '2023 - 2024',
    description: 'Focused on creating pixel-perfect, responsive user interfaces.',
    highlights: [
      'Created responsive landing pages and web applications',
      'Implemented modern UI designs using Tailwind CSS and Bootstrap',
      'Optimized web performance and SEO for client websites',
      'Collaborated with designers to bring mockups to life',
    ],
  },
  {
    type: 'education',
    title: 'Computer Science / IT',
    organization: 'University Studies',
    location: 'Pakistan',
    period: '2022 - Present',
    description: 'Pursuing education in computer science with a focus on web development.',
    highlights: [
      'Studying data structures, algorithms, and software engineering',
      'Completed multiple web development courses and certifications',
      'Active participation in coding communities and hackathons',
      'Self-taught modern frameworks and tools through online resources',
    ],
  },
  {
    type: 'education',
    title: 'Web Development Bootcamp',
    organization: 'Online Learning',
    location: 'Remote',
    period: '2022 - 2023',
    description: 'Intensive self-paced learning program covering full-stack web development.',
    highlights: [
      'Mastered HTML, CSS, JavaScript fundamentals',
      'Learned React, Node.js, and database management',
      'Built multiple projects from scratch',
      'Earned certificates in web development technologies',
    ],
  },
];

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
            My Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            My professional journey and educational background in web development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 md:-translate-x-0.5" />

          <div className="space-y-12">
            {timelineItems.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-6">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 border-4 border-white dark:border-slate-950 shadow-lg" />
                  </div>

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                      {/* Type Badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`p-1.5 rounded-lg ${
                          item.type === 'work'
                            ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'
                            : 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400'
                        }`}>
                          {item.type === 'work' ? <Briefcase className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
                        </div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          item.type === 'work'
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                            : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400'
                        }`}>
                          {item.type === 'work' ? 'Work' : 'Education'}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-2">
                        {item.organization}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </span>
                      </div>

                      <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
                        {item.description}
                      </p>

                      <ul className="space-y-2">
                        {item.highlights.map((highlight, hIndex) => (
                          <li key={hIndex} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
