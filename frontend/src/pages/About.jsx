import { User, Heart, Target, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and pushing boundaries to create cutting-edge solutions.'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Excellence',
      description: 'Committed to delivering high-quality work that exceeds expectations and drives results.'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Passion',
      description: 'Genuinely love what I do and bring enthusiasm to every project I undertake.'
    },
    {
      icon: <User className="h-8 w-8" />,
      title: 'Collaboration',
      description: 'Believe in the power of teamwork and effective communication to achieve great things.'
    }
  ];

  return (
    <div className="min-h-screen py-20" data-testid="about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" data-testid="about-title">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="about-subtitle">
            Get to know more about who I am, what I do, and what drives me
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1707528041466-83a325f01a3c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MHx8fHwxNzYyMjQwMDI4fDA&ixlib=rb-4.1.0&q=85"
                  alt="About Me"
                  data-testid="about-image"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div className="glass-effect rounded-2xl p-8" data-testid="about-intro">
              <h2 className="text-3xl font-bold mb-4">Hello! I'm John Doe</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a passionate full-stack developer with over 5 years of experience in creating
                  web applications that make a difference. My journey in tech started with a curiosity
                  about how things work, which quickly evolved into a deep love for building digital solutions.
                </p>
                <p>
                  Throughout my career, I've had the privilege of working with diverse teams and clients,
                  ranging from startups to established enterprises. Each project has taught me something new
                  and reinforced my belief that technology should be accessible, intuitive, and impactful.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring the latest tech trends, contributing to
                  open-source projects, or sharing my knowledge through blog posts and mentoring. I believe
                  in continuous learning and giving back to the community that has helped me grow.
                </p>
                <p>
                  My approach combines technical expertise with creative problem-solving. I don't just write
                  code – I craft experiences that users love and businesses rely on.
                </p>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-8" data-testid="about-philosophy">
              <h3 className="text-2xl font-bold mb-4 gradient-text">My Philosophy</h3>
              <p className="text-muted-foreground">
                "Great design is not just about aesthetics; it's about creating meaningful experiences
                that solve real problems. Code is poetry, and every line should serve a purpose."
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="values-title">
            Core <span className="gradient-text">Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                data-testid={`value-card-${index}`}
                className="glass-effect rounded-2xl p-6 card-hover"
              >
                <div className="text-primary mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="glass-effect rounded-2xl p-8" data-testid="fun-facts">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Fun <span className="gradient-text">Facts</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
            <div className="flex items-start space-x-3">
              <span className="text-primary font-bold">→</span>
              <p>I've written over 500,000 lines of code across various projects</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-primary font-bold">→</span>
              <p>Coffee is my debugging companion (5 cups a day on average)</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-primary font-bold">→</span>
              <p>I can type at 100+ words per minute</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-primary font-bold">→</span>
              <p>My first program was a calculator built in Python at age 14</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;