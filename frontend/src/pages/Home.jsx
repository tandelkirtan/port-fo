import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const roles = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Tech Explorer'];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen hero-gradient" data-testid="home-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-6 ${mounted ? 'animate-in' : 'opacity-0'}`}>
            <div className="space-y-2">
              <p className="text-primary font-medium text-lg" data-testid="home-greeting">
                Hi there! I'm
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground" data-testid="home-name">
                John Doe
              </h1>
              <div className="h-16">
                <p className="text-2xl sm:text-3xl gradient-text font-semibold" data-testid="home-role">
                  {roles[currentRole]}
                </p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl" data-testid="home-description">
              Passionate about creating beautiful, functional, and user-centric digital experiences.
              I transform ideas into elegant solutions through code.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/projects">
                <Button size="lg" className="rounded-full" data-testid="view-work-btn">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="rounded-full" data-testid="contact-me-btn">
                  Contact Me
                </Button>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="social-github"
                className="p-3 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="social-linkedin"
                className="p-3 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@example.com"
                data-testid="social-email"
                className="p-3 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="social-resume"
                className="p-3 rounded-full bg-accent hover:bg-accent/80 transition-colors"
              >
                <FileText className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative">
            <div className="floating">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30"></div>
                <img
                  src="https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MHx8fHwxNzYyMjQwMDI5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Developer Workspace"
                  data-testid="home-hero-image"
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="glass-effect rounded-2xl p-6 text-center card-hover" data-testid="stat-experience">
            <h3 className="text-4xl font-bold gradient-text">5+</h3>
            <p className="text-muted-foreground mt-2">Years Experience</p>
          </div>
          <div className="glass-effect rounded-2xl p-6 text-center card-hover" data-testid="stat-projects">
            <h3 className="text-4xl font-bold gradient-text">50+</h3>
            <p className="text-muted-foreground mt-2">Projects Completed</p>
          </div>
          <div className="glass-effect rounded-2xl p-6 text-center card-hover" data-testid="stat-clients">
            <h3 className="text-4xl font-bold gradient-text">30+</h3>
            <p className="text-muted-foreground mt-2">Happy Clients</p>
          </div>
          <div className="glass-effect rounded-2xl p-6 text-center card-hover" data-testid="stat-awards">
            <h3 className="text-4xl font-bold gradient-text">10+</h3>
            <p className="text-muted-foreground mt-2">Awards Won</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;