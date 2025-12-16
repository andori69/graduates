import { Link } from 'react-router-dom';
import Counter from './Counter';
import { Users, BookOpen, Award } from 'lucide-react';
import heroBg from '@/assets/hero-biology.jpg';
import { yearsCovered, totalGraduates, employedPercentage } from '@/data/graduates';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark/80 via-emerald-dark/60 to-emerald-dark/90" />
      </div>

      {/* Floating Cell Decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-cell/10 blur-xl animate-float" />
      <div className="absolute bottom-32 right-20 w-48 h-48 rounded-full bg-cell/10 blur-2xl animate-float-delayed" />
      <div className="absolute top-1/3 right-10 w-24 h-24 rounded-full bg-gold/10 blur-xl animate-pulse-soft" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20 pb-12 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 animate-fade-in">
            MSU-IIT College of Education
          </p>
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Graduate's
            <span className="block text-gradient">Employability</span>
          </h1>

          <p
            className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            A Tracer Study for Bachelor of Secondary Education Major in Biology
            <span className="block mt-2 text-gold/90">Graduates SY 2018-2024</span>
          </p>

          {/* Stats Card */}
          <div
            className="glass rounded-2xl p-8 md:p-12 max-w-3xl mx-auto mt-12 animate-scale-in"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cell/20 mb-4">
                  <Users className="w-7 h-7 text-cell" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">
                  <Counter end={totalGraduates} />
                </div>
                <p className="text-primary-foreground/70 text-sm uppercase tracking-wide">Respondents</p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-light/20 mb-4">
                  <BookOpen className="w-7 h-7 text-emerald-light" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">
                  <Counter end={yearsCovered} />
                </div>
                <p className="text-primary-foreground/70 text-sm uppercase tracking-wide">Years Covered</p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/20 mb-4">
                  <Award className="w-7 h-7 text-gold" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">
                  <Counter end={employedPercentage} suffix="%" />
                </div>
                <p className="text-primary-foreground/70 text-sm uppercase tracking-wide">Employed</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <Link
              to="/graduates"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-accent-foreground font-semibold tracking-wide uppercase text-sm hover:bg-gold/90 transition-all hover:shadow-glow hover:scale-105"
            >
              View Collection
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary-foreground/50" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
