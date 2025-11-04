import { User, Heart, Target, Zap, Briefcase, Calendar, GraduationCap, Award, BookOpen, Code, Database, Cloud, Smartphone, GitBranch, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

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

  const experiences = [
    {
      company: 'Tech Innovations Inc.',
      position: 'Senior Full Stack Developer',
      period: '2022 - Present',
      location: 'San Francisco, CA',
      description: 'Leading the development of scalable web applications using React, Node.js, and cloud technologies.',
      achievements: [
        'Architected and deployed microservices handling 1M+ daily requests',
        'Reduced application load time by 60% through optimization',
        'Mentored 5 junior developers and conducted code reviews',
        'Implemented CI/CD pipeline reducing deployment time by 80%'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'MongoDB']
    },
    {
      company: 'Digital Solutions Ltd.',
      position: 'Full Stack Developer',
      period: '2020 - 2022',
      location: 'New York, NY',
      description: 'Developed and maintained multiple client-facing web applications with focus on performance and user experience.',
      achievements: [
        'Built 15+ responsive web applications from scratch',
        'Improved application performance by 45% through refactoring',
        'Collaborated with UI/UX team to implement pixel-perfect designs',
        'Integrated payment gateways processing $2M+ monthly'
      ],
      technologies: ['React', 'Python', 'PostgreSQL', 'Redis', 'GraphQL']
    },
    {
      company: 'StartUp Ventures',
      position: 'Junior Developer',
      period: '2019 - 2020',
      location: 'Austin, TX',
      description: 'Contributed to the development of innovative SaaS products in a fast-paced startup environment.',
      achievements: [
        'Developed key features for MVP that secured $1M funding',
        'Fixed 200+ bugs improving product stability',
        'Implemented responsive designs for mobile platforms',
        'Participated in agile development processes'
      ],
      technologies: ['JavaScript', 'Express', 'MySQL', 'HTML/CSS']
    }
  ];

  const education = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'Stanford University',
      period: '2017 - 2019',
      location: 'Stanford, CA',
      gpa: '3.9/4.0',
      description: 'Specialized in Artificial Intelligence and Machine Learning with focus on web technologies.',
      achievements: [
        'Published 3 research papers on ML applications',
        'Teaching Assistant for Web Development course',
        'Dean\'s List all semesters',
        'Led student tech community with 200+ members'
      ]
    },
    {
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'Massachusetts Institute of Technology',
      period: '2013 - 2017',
      location: 'Cambridge, MA',
      gpa: '3.8/4.0',
      description: 'Comprehensive study of computer science fundamentals, algorithms, and software engineering.',
      achievements: [
        'Graduated with Honors',
        'President of Computer Science Club',
        'Won 5 hackathons during undergraduate years',
        'Completed internships at Google and Microsoft'
      ]
    }
  ];

  const certifications = [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      icon: <Award className="h-6 w-6" />
    },
    {
      name: 'Google Cloud Professional Developer',
      issuer: 'Google Cloud',
      date: '2022',
      icon: <Award className="h-6 w-6" />
    },
    {
      name: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2022',
      icon: <Award className="h-6 w-6" />
    },
    {
      name: 'React Advanced Certification',
      issuer: 'Meta',
      date: '2021',
      icon: <Award className="h-6 w-6" />
    }
  ];

  const skillCategories = [
    {
      icon: <Code className="h-8 w-8" />,
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'Vue.js', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML/CSS', level: 98 }
      ]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 92 },
        { name: 'Python', level: 88 },
        { name: 'FastAPI', level: 85 },
        { name: 'Express.js', level: 90 },
        { name: 'GraphQL', level: 80 },
        { name: 'REST APIs', level: 95 }
      ]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'PostgreSQL', level: 88 },
        { name: 'MySQL', level: 85 },
        { name: 'Redis', level: 82 },
        { name: 'Firebase', level: 87 }
      ]
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', level: 88 },
        { name: 'Docker', level: 90 },
        { name: 'Kubernetes', level: 75 },
        { name: 'CI/CD', level: 85 },
        { name: 'Google Cloud', level: 80 }
      ]
    }
  ];

  const softSkills = [
    'Problem Solving',
    'Team Collaboration',
    'Project Management',
    'Communication',
    'Agile/Scrum',
    'Code Review',
    'Mentoring',
    'Time Management'
  ];

  return (
    <div className="min-h-screen py-20 animated-background" data-testid="about-page">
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

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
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

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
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
              <h2 className="text-3xl font-bold mb-4">Hello! I'm Kirtan Del</h2>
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

        {/* Tabbed Content for Experience, Education, Skills */}
        <div className="mb-20">
          <Tabs defaultValue="experience" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="experience" data-testid="tab-experience">Experience</TabsTrigger>
              <TabsTrigger value="education" data-testid="tab-education">Education</TabsTrigger>
              <TabsTrigger value="skills" data-testid="tab-skills">Skills</TabsTrigger>
            </TabsList>

            {/* Experience Tab */}
            <TabsContent value="experience" className="space-y-6">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  data-testid={`experience-item-${index}`}
                  className="glass-effect rounded-2xl p-8 card-hover"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <Briefcase className="h-6 w-6 text-primary mt-1" />
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-1">{exp.position}</h3>
                        <h4 className="text-lg text-primary font-semibold mb-2">{exp.company}</h4>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground mt-2 md:mt-0">
                      <Calendar className="h-4 w-4 mr-1" />
                      {exp.period}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  
                  <div className="mb-4">
                    <h5 className="font-semibold mb-3">Key Achievements:</h5>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Education Tab */}
            <TabsContent value="education" className="space-y-8">
              {/* Formal Education */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <GraduationCap className="mr-3 h-7 w-7 text-primary" />
                  Formal Education
                </h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div
                      key={index}
                      data-testid={`education-item-${index}`}
                      className="glass-effect rounded-2xl p-8 card-hover"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="text-2xl font-bold mb-2">{edu.degree}</h4>
                          <h5 className="text-xl text-primary font-semibold mb-2">{edu.institution}</h5>
                          <p className="text-muted-foreground mb-2">{edu.location}</p>
                        </div>
                        <div className="text-left md:text-right">
                          <p className="text-sm text-muted-foreground mb-1">{edu.period}</p>
                          <p className="text-primary font-semibold">GPA: {edu.gpa}</p>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4">{edu.description}</p>
                      
                      <div>
                        <h6 className="font-semibold mb-3">Key Achievements:</h6>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {edu.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-start">
                              <span className="text-primary mr-2 mt-1">✓</span>
                              <span className="text-sm text-muted-foreground">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Award className="mr-3 h-7 w-7 text-primary" />
                  Certifications
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      data-testid={`certification-item-${index}`}
                      className="glass-effect rounded-2xl p-6 card-hover text-center"
                    >
                      <div className="flex justify-center text-primary mb-4">
                        {cert.icon}
                      </div>
                      <h4 className="font-bold mb-2">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                      <p className="text-xs text-primary font-semibold">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills" className="space-y-8">
              {/* Technical Skills */}
              <div className="grid md:grid-cols-2 gap-6">
                {skillCategories.map((category, index) => (
                  <div
                    key={index}
                    data-testid={`skill-category-${index}`}
                    className="glass-effect rounded-2xl p-6 card-hover"
                  >
                    <div className="flex items-center mb-6">
                      <div className="text-primary mr-3">{category.icon}</div>
                      <h3 className="text-xl font-bold">{category.title}</h3>
                    </div>
                    <div className="space-y-4">
                      {category.skills.map((skill, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium text-sm">{skill.name}</span>
                            <span className="text-primary text-sm font-semibold">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-accent rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-1000"
                              style={{ width: `${skill.level}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Soft Skills */}
              <div className="glass-effect rounded-2xl p-8" data-testid="soft-skills">
                <div className="flex items-center mb-6">
                  <Zap className="h-7 w-7 text-primary mr-3" />
                  <h3 className="text-2xl font-bold">Soft Skills</h3>
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {softSkills.map((skill, index) => (
                    <div
                      key={index}
                      data-testid={`soft-skill-${index}`}
                      className="skill-badge bg-accent/50 rounded-xl p-4 text-center font-medium hover:bg-primary hover:text-primary-foreground cursor-default"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Currently Learning */}
              <div className="glass-effect rounded-2xl p-8" data-testid="learning-section">
                <h3 className="text-2xl font-bold mb-4">Currently Learning</h3>
                <p className="text-muted-foreground mb-6">
                  I believe in continuous learning and staying updated with the latest technologies.
                  Here's what I'm currently exploring:
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Web3 & Blockchain', 'Rust', 'Machine Learning', 'Three.js', 'GraphQL Advanced Patterns', 'System Design'].map((tech, index) => (
                    <span
                      key={index}
                      data-testid={`learning-item-${index}`}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-primary/30 text-primary rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Fun Facts */}
        <div className="glass-effect rounded-2xl p-8 mb-20" data-testid="fun-facts">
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

        {/* Resume Download */}
        <div className="glass-effect rounded-2xl p-8 text-center" data-testid="resume-download">
          <h2 className="text-3xl font-bold mb-4">
            Want to know more?
          </h2>
          <p className="text-muted-foreground mb-6">
            Download my resume to get a comprehensive overview of my experience, skills, and achievements.
          </p>
          <a
            href="/dummy-resume.pdf"
            download="Kirtan_Del_Resume.pdf"
            data-testid="download-resume-btn"
          >
            <Button size="lg" className="rounded-full">
              <FileText className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
