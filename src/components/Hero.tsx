import { MapPin, Briefcase, GraduationCap, Download } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Hero() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-primary-50/30 pt-16"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="mb-6">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full">
            Full Stack Developer
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
            Vishruthi K V
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
          Building scalable backends, intelligent systems, and clean user
          experiences.
        </p>

        <div className="flex justify-center mb-6">
          <a
            href="/KVVishruthi_Resume.pdf"
            download="KVVishruthi_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-primary-500" />
            <span>Chennai, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-accent-500" />
            <span>Open to Work</span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-primary-500" />
            <span>B.E. ECE — CGPA 9.4</span>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-8 text-slate-300">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-slate-200 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
