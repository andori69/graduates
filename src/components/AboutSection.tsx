import { Dna, FlaskConical, Target, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Dna,
    title: 'Biology Excellence',
    description: 'Tracking graduates from the premier BSEd Biology program at MSU-IIT College of Education.',
  },
  {
    icon: Target,
    title: 'Career Tracking',
    description: 'Comprehensive data on employment status, job positions, and career progression of graduates.',
  },
  {
    icon: FlaskConical,
    title: 'Research-Based',
    description: 'Scientifically designed questionnaire to gather accurate employability data.',
  },
  {
    icon: TrendingUp,
    title: 'Impact Analysis',
    description: 'Measuring the effectiveness of the biology education program through graduate outcomes.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            About The Study
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
            Job Employability and Job Satisfaction of the<br />
            Bachelor of Secondary Education Major in<br />
            Biology Graduates from 2018-2024:<br />
            <span className="text-primary">A Tracer Study</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            This tracer study is a continuation of the previous research for BSEd Biology graduates (1990-2017), 
            focusing on graduates from 2018-2024 to determine factors affecting job employability and assess how graduates 
            meet societal demands in the competitive job market. The study provides critical insights into employment status, 
            job performance, and the alignment between academic skills and workplace requirements, contributing to curriculum 
            enhancement and quality assurance for the BSEd Biology program at MSU-IIT College of Education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-soft transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
