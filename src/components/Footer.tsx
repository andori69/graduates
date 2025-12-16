import { Link } from 'react-router-dom';
import { Microscope, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Microscope className="w-8 h-8" />
              <span className="font-display font-semibold text-lg">BSEd Biology</span>
            </div>
            <p className="text-primary-foreground/70 mb-6 text-sm leading-relaxed">
              Job Employability and Job Satisfaction of the Bachelor of Secondary Education Major in Biology Graduates from 2018-2024: A Tracer Study
            </p>
            <p className="text-primary-foreground/50 text-sm">
              MSU-IIT College of Education
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <Link to="/" className="block text-primary-foreground/70 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/graduates" className="block text-primary-foreground/70 hover:text-accent transition-colors">
                List of Graduates
              </Link>
              <Link to="/questionnaire" className="block text-primary-foreground/70 hover:text-accent transition-colors">
                Questionnaire
              </Link>
              <Link to="/respondents" className="block text-primary-foreground/70 hover:text-accent transition-colors">
                Respondents
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <p className="text-primary-foreground/70">
                  MSU-Iligan Institute of Technology<br />
                  Iligan City, Philippines
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <a href="mailto:ced@g.msuiit.edu.ph" className="text-primary-foreground/70 hover:text-accent transition-colors">
                  ced@g.msuiit.edu.ph
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/70">+63 (63) 221-4050</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/50 text-sm">
            © 2024 BSEd Biology Tracer Study. MSU-IIT College of Education. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
