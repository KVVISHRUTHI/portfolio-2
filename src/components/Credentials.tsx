import { Award, Trophy } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface Credential {
  title: string;
  description: string;
  icon: 'award' | 'trophy';
  subtitle?: string;
}

const credentials: Credential[] = [
  {
    title: 'Oracle Certified Professional: Java SE 21 Developer',
    description:
      'Industry-recognized professional certification validating expertise in Java SE 21 programming, object-oriented design, and modern Java features.',
    icon: 'award',
  },
  {
    title: 'AWS Educate: Machine Learning Foundations',
    description:
      'Foundational certification in machine learning concepts, AWS services, and cloud-based ML workflows provided by Amazon Web Services.',
    icon: 'award',
  },
  {
    title: '2nd Place — Chatbot Development Challenge',
    description:
      'Secured 2nd place in a competitive chatbot development challenge, demonstrating strong NLP and conversational AI skills.',
    icon: 'trophy',
    subtitle: 'Sai Ram Engineering College',
  },
  {
    title: 'Top 20 Teams — RotaTechX Hackathon',
    description:
      'Ranked among the top 20 teams out of all participants in the RotaTechX Hackathon, competing across diverse technical domains.',
    icon: 'trophy',
    subtitle: 'Sri Venkateswara College of Engineering (SVCE)',
  },
];

export default function Credentials() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          2 Major Certificates & Milestones
        </h2>
        <p className="text-slate-500 mb-8">
          Industry-recognized certifications and competitive achievements.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-12" />

        <div className="grid gap-6 md:grid-cols-2">
          {credentials.map((cred, i) => (
            <div
              key={cred.title}
              className="bg-slate-50/80 border border-slate-100 rounded-xl p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    cred.icon === 'award'
                      ? 'bg-primary-50 text-primary-600'
                      : 'bg-amber-50 text-amber-600'
                  }`}
                >
                  {cred.icon === 'award' ? (
                    <Award size={18} />
                  ) : (
                    <Trophy size={18} />
                  )}
                </div>
                <h3 className="text-base font-semibold text-slate-900 leading-snug">
                  {cred.title}
                </h3>
              </div>
              {cred.subtitle && (
                <p className="text-xs text-slate-400 mb-1">{cred.subtitle}</p>
              )}
              <p className="text-sm text-slate-500 leading-relaxed">
                {cred.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
