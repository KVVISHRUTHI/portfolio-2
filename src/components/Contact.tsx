import { Mail, Phone, Globe } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vishruthi.2569@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vishruthi.2569@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '9962580315',
    href: 'tel:+919962580315',
  },
  {
    icon: Globe,
    label: 'GitHub',
    value: 'github.com/KVVISHRUTHI',
    href: 'https://github.com/KVVISHRUTHI',
  },
  {
    icon: Globe,
    label: 'LinkedIn',
    value: 'linkedin.com/in/vishruthikv',
    href: 'https://linkedin.com/in/vishruthikv',
  },
];

export default function Contact() {
  const { ref, isInView } = useInView();

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 via-white to-primary-50/20">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Let's work together
        </h2>
        <p className="text-slate-500 mb-8 max-w-xl mx-auto">
          I'm open to internships, collaborations, and full-time opportunities.
          Drop me a message and I'll get back to you.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mb-12 mx-auto" />

        <div className="grid gap-4 sm:grid-cols-2 max-w-lg mx-auto">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-left"
            >
              <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                <link.icon size={18} className="text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">{link.label}</p>
                <p className="text-sm text-slate-700 font-medium">{link.value}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-400">
          Currently looking for internship and full-time opportunities. Response
          time is typically within 24 hours.
        </p>
      </div>
    </section>
  );
}
