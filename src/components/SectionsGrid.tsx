import { Link } from 'react-router-dom';
import { FileText, Users, Mail, Database } from 'lucide-react';

const sections = [
  {
    id: 'graduates',
    href: '/graduates',
    icon: Database,
    title: 'List of Graduates',
    description:
      'Complete database of BSEd Biology graduates from 2018-2024 with their batch year, employment status, and other information.',
  },
  {
    id: 'questionnaire',
    href: '/questionnaire',
    icon: FileText,
    title: 'Questionnaire',
    description: 'View the survey instrument used to gather employability data from our biology graduates.',
  },
  {
    id: 'respondents',
    href: '/respondents',
    icon: Users,
    title: 'Respondents',
    description: 'Information about the graduates who participated in this tracer study research.',
  },
  {
    id: 'contact',
    href: '/contact',
    icon: Mail,
    title: 'Contact Us',
    description: 'Get in touch with the research team for inquiries or additional information about the study.',
  },
];

const SectionsGrid = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Explore
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Study Resources
          </h2>
          <p className="text-muted-foreground text-lg">
            Access comprehensive data and resources from our graduate employability tracer study.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {sections.map((section) => (
            <Link
              key={section.id}
              to={section.href}
              className="group relative overflow-hidden rounded-2xl bg-card p-8 border border-border hover:border-primary/30 hover:shadow-soft transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-6 group-hover:scale-110 transition-transform">
                  <section.icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {section.description}
                </p>
                
                <div className="mt-6 inline-flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                  Explore
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionsGrid;
