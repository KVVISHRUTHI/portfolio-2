import { useInView } from '../hooks/useInView';

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Crafting software that makes a difference.
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-8" />

        <div className="space-y-5 text-slate-600 leading-relaxed">
          <p>
            Full Stack Developer with experience developing end-to-end web
            applications using Java, Spring Boot, React, MySQL and REST APIs.
            Strong foundation in Data Structures and Algorithms,
            Object-Oriented Programming and problem-solving.
          </p>
          <p>
            I enjoy working across the full stack — from designing robust
            backend APIs and database schemas to building responsive, polished
            frontends. My work spans AI-powered systems, civic tech, and
            environmental monitoring.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {[
            'Full Stack Development',
            'AI & Machine Learning',
            'Civic Technology',
            'Environmental Monitoring',
            'Open Source',
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium text-primary-700 bg-primary-50 border border-primary-100 px-3 py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
