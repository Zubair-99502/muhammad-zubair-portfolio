import React, { useState } from 'react';
import { Monitor, Server } from 'lucide-react';

type Skill = {
  name: string;
  level: number; // 0-100
  color: string;
};

const frontendSkills: Skill[] = [
  { name: 'HTML', level: 95, color: 'from-orange-500 to-red-500' },
  { name: 'CSS', level: 90, color: 'from-blue-400 to-blue-600' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-600' },
  { name: 'Tailwind CSS', level: 90, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Bootstrap', level: 85, color: 'from-purple-500 to-purple-700' },
  { name: 'React', level: 88, color: 'from-sky-400 to-blue-500' },
  { name: 'Next.js', level: 80, color: 'from-slate-600 to-slate-900' },
];

const backendSkills: Skill[] = [
  { name: 'Express.js', level: 82, color: 'from-green-500 to-green-700' },
  { name: 'MongoDB', level: 80, color: 'from-emerald-500 to-green-600' },
  { name: 'Firebase', level: 78, color: 'from-amber-400 to-orange-500' },
  { name: 'Supabase', level: 75, color: 'from-emerald-400 to-teal-600' },
];

const SkillCard: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-slate-900 dark:text-white">{skill.name}</h4>
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{skill.level}%</span>
      </div>
      <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
          style={{ width: hovered ? `${skill.level}%` : `${skill.level}%` }}
        />
      </div>
    </div>
  );
};

const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend'>('frontend');

  return (
    <section id="skills" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
            My Skills
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Technologies I Work With
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit of modern web technologies for building full-stack applications.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('frontend')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === 'frontend'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
            }`}
          >
            <Monitor className="w-4 h-4" />
            Frontend
          </button>
          <button
            onClick={() => setActiveTab('backend')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === 'backend'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
            }`}
          >
            <Server className="w-4 h-4" />
            Backend & Database
          </button>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {(activeTab === 'frontend' ? frontendSkills : backendSkills).map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* All Skills Overview */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold">11+</div>
              <div className="text-blue-200 text-sm mt-1">Technologies</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold">10+</div>
              <div className="text-blue-200 text-sm mt-1">Projects Built</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold">2+</div>
              <div className="text-blue-200 text-sm mt-1">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold">100%</div>
              <div className="text-blue-200 text-sm mt-1">Dedication</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
