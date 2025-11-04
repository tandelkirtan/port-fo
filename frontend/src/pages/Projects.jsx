import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with real-time inventory management, payment integration, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1566915896913-549d796d2166?w=800',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['10K+ active users', 'Processes $100K+ monthly', '99.9% uptime']
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, team chat, and advanced analytics.',
      image: 'https://images.unsplash.com/photo-1707528041466-83a325f01a3c?w=800',
      technologies: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['Real-time collaboration', 'Used by 50+ teams', 'Mobile responsive']
    },
    {
      title: 'AI Content Generator',
      description: 'ML-powered platform for generating blog posts, social media content, and marketing copy.',
      image: 'https://images.unsplash.com/photo-1558181445-eca4774b2a37?w=800',
      technologies: ['Python', 'FastAPI', 'React', 'OpenAI', 'PostgreSQL'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['Generates 1000+ posts/day', 'GPT-4 powered', '95% user satisfaction']
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for managing multiple social media accounts with scheduling and reporting features.',
      image: 'https://images.pexels.com/photos/6804605/pexels-photo-6804605.jpeg?w=800',
      technologies: ['Vue.js', 'Express', 'MySQL', 'Chart.js', 'Redis'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['Multi-platform support', '500+ businesses use it', 'Auto-scheduling']
    },
    {
      title: 'Fitness Tracking App',
      description: 'Mobile-first application for tracking workouts, nutrition, and health metrics with AI-powered recommendations.',
      image: 'https://images.pexels.com/photos/159299/graphic-design-studio-tracfone-programming-html-159299.jpeg?w=800',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['20K+ downloads', 'AI workout plans', 'Wearable integration']
    },
    {
      title: 'Real Estate Marketplace',
      description: 'Property listing platform with advanced search filters, virtual tours, and mortgage calculators.',
      image: 'https://images.pexels.com/photos/5483075/pexels-photo-5483075.jpeg?w=800',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Mapbox'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      highlights: ['5000+ listings', 'Virtual tour feature', 'Mobile optimized']
    }
  ];

  return (
    <div className="min-h-screen py-20 animated-background" data-testid="projects-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" data-testid="projects-title">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="projects-subtitle">
            A showcase of my best work and the impact I've created
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              data-testid={`project-card-${index}`}
              className="glass-effect rounded-2xl overflow-hidden card-hover group"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>

                {/* Highlights */}
                <div className="mb-4 space-y-1">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center text-xs text-muted-foreground">
                      <span className="text-primary mr-2">→</span>
                      {highlight}
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="rounded-full" data-testid={`project-github-${index}`}>
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="rounded-full" data-testid={`project-demo-${index}`}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center glass-effect rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Want to see more?</h2>
          <p className="text-muted-foreground mb-6">
            Check out my GitHub profile for more projects and open-source contributions.
          </p>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-full" data-testid="view-github-btn">
              <Github className="h-5 w-5 mr-2" />
              Visit GitHub Profile
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;