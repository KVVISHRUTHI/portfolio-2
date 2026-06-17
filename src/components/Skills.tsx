import { useState } from 'react';
import { useInView } from '../hooks/useInView';

interface Skill {
  name: string;
  category: string;
}

const skills: Skill[] = [
  { name: 'Java', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'Spring Boot', category: 'Frameworks' },
  { name: 'React', category: 'Frameworks' },
  { name: 'Node.js', category: 'Frameworks' },
  { name: 'Express.js', category: 'Frameworks' },
  { name: 'Flask', category: 'Frameworks' },
  { name: 'MySQL', category: 'Databases' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'Git', category: 'Developer Tools' },
  { name: 'Docker', category: 'Developer Tools' },
  { name: 'AWS', category: 'Developer Tools' },
  { name: 'Postman', category: 'Developer Tools' },
  { name: 'VS Code', category: 'Developer Tools' },
  { name: 'NumPy', category: 'Libraries' },
  { name: 'Pandas', category: 'Libraries' },
  { name: 'OpenCV', category: 'Libraries' },
  { name: 'TensorFlow', category: 'Libraries' },
  { name: 'Scikit-learn', category: 'Libraries' },
  { name: 'DSA', category: 'Core CS' },
  { name: 'OOP', category: 'Core CS' },
  { name: 'OS', category: 'Core CS' },
  { name: 'DBMS', category: 'Core CS' },
  { name: 'CN', category: 'Core CS' },
];

const categories = ['Languages', 'Frameworks', 'Databases', 'Developer Tools', 'Libraries', 'Core CS'];

const categoryColors: Record<string, string> = {
  Languages: 'bg-primary-50 text-primary-700 border-primary-200',
  Frameworks: 'bg-accent-50 text-accent-700 border-accent-200',
  Databases: 'bg-amber-50 text-amber-700 border-amber-200',
  'Developer Tools': 'bg-rose-50 text-rose-700 border-rose-200',
  Libraries: 'bg-violet-50 text-violet-700 border-violet-200',
  'Core CS': 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function Skills() {
  const [showAll, setShowAll] = useState(false);
  const { ref, isInView } = useInView();

  const visibleCategories = showAll ? categories : categories.slice(0, 4);

  return (
    <section id="skills" className="py-24 bg-slate-50/60">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Tools of the trade
        </h2>
        <p className="text-slate-500 mb-8">
          A curated stack I rely on to build fast, reliable, and scalable
          software.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-10" />

        <div className="grid gap-8">
          {visibleCategories.map((cat) => (
            <div key={cat}>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                {cat}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === cat)
                  .map((s) => (
                    <span
                      key={s.name}
                      className={`text-sm font-medium px-3 py-1.5 rounded-lg border ${categoryColors[s.category]} transition-transform hover:scale-105`}
                    >
                      {s.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <button
            onClick={() => setShowAll(true)}
            className="mt-8 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors underline underline-offset-4"
          >
            All Technologies
          </button>
        )}
      </div>
    </section>
  );
}
