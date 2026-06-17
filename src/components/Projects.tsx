import { ExternalLink } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface Project {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
}

const projects: Project[] = [
  {
    title: 'CrowdFlow',
    tagline: 'Real-time AI crowd monitoring for public safety',
    description:
      'An AI-powered crowd monitoring system that uses CCTV feeds for real-time detection, tracking, and movement analysis. Built to serve public safety applications with live geospatial alerts.',
    tags: ['Python', 'OpenCV', 'TensorFlow', 'YOLOv8', 'Flask'],
  },
  {
    title: 'BioAcoustic Guardian',
    tagline: 'Forest audio intelligence for biodiversity protection',
    description:
      'An environmental monitoring system that analyzes forest audio in real time to detect and classify wildlife species, supporting biodiversity conservation efforts.',
    tags: ['Python', 'Librosa', 'TensorFlow', 'REST API', 'MySQL'],
  },
  {
    title: 'Civic-Fix',
    tagline: 'Civic issue reporting and resolution platform',
    description:
      'A civic technology platform enabling citizens to report local issues, track resolution progress, and engage with municipal authorities for faster governance.',
    tags: ['React', 'Spring Boot', 'MySQL', 'REST API', 'JWT'],
  },
];

export default function Projects() {
  const { ref, isInView } = useInView();

  return (
    <section id="projects" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Things I've built
        </h2>
        <p className="text-slate-500 mb-8">
          A selection of projects spanning AI, computer vision, environmental
          monitoring, and civic technology.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-12" />

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group relative bg-slate-50/80 border border-slate-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-primary-100/50 transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  {project.title}
                </h3>
                <ExternalLink
                  size={16}
                  className="text-slate-400 group-hover:text-primary-500 transition-colors"
                />
              </div>
              <p className="text-sm text-primary-600 font-medium mb-3">
                {project.tagline}
              </p>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-slate-500 bg-white border border-slate-150 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
