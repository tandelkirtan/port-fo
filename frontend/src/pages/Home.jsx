import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const [mounted, setMounted] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Tech Explorer'];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex];
      
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.substring(0, displayText.length + 1));
          setTypingSpeed(150);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.substring(0, displayText.length - 1));
          setTypingSpeed(100);
        } else {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <div className="min-h-screen hero-gradient animated-background" data-testid="home-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-6 ${mounted ? 'animate-in' : 'opacity-0'}`}>
            <div className="space-y-2">
              <p className="text-primary font-medium text-lg" data-testid="home-greeting">
                Hi there! I'm
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground" data-testid="home-name">
                Kirtan Del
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
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop"
                  alt="Kirtan Del"
                  data-testid="home-hero-image"
                  className="relative rounded-full shadow-2xl w-full aspect-square object-cover border-4 border-primary/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;