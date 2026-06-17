import { GraduationCap } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface EduEntry {
  institution: string;
  degree: string;
  period: string;
  details?: string;
}

const education: EduEntry[] = [
  {
    institution: 'Saveetha Engineering College',
    degree: 'Bachelor of Engineering — Electronics and Communication Engineering',
    period: '2022 – 2026',
    details: 'CGPA 9.4',
  },
  {
    institution: 'Lalaji Memorial Omega International School',
    degree: 'Higher Secondary Certificate (CBSE) — Computer Science',
    period: '2020 – 2022',
  },
];

export default function Education() {
  const { ref, isInView } = useInView();

  return (
    <section id="education" className="py-24 bg-slate-50/60">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Academic journey
        </h2>
        <p className="text-slate-500 mb-8">
          Building a strong foundation in engineering, computer science, and
          applied problem-solving.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-12" />

        <div className="space-y-6">
          {education.map((edu, i) => (
            <div
              key={edu.institution}
              className="flex gap-5 bg-white border border-slate-100 rounded-xl p-6 hover:shadow-md transition-shadow"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                <GraduationCap size={20} className="text-primary-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {edu.institution}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{edu.degree}</p>
                <p className="text-xs text-slate-400 mt-1">{edu.period}</p>
                {edu.details && (
                  <span className="inline-block mt-2 text-xs font-medium text-accent-700 bg-accent-50 px-2.5 py-1 rounded-full">
                    {edu.details}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
