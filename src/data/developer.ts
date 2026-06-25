import type { DeveloperInfo } from '@/types';
import sahilPhoto from '@/assets/sahil-profile.jpg';

export const developerInfo: DeveloperInfo = {
  name: 'Sahil Kawadse',
  tagline: 'Aspiring Software Engineer',
  heroIntroduction: 'Building scalable backend systems and full-stack applications with modern cloud infrastructure and clean, maintainable code.',
  biography: `I'm an Electronics and Communication Engineering student at VIT Vellore, currently interning at Airbus as a Big Data & IoT Intern. I'm passionate about building scalable systems, modernizing legacy applications, and solving complex engineering problems.

My journey has spanned full-stack development, backend microservices with FastAPI and Spring Boot, cloud infrastructure on AWS, and containerization with Docker. From migrating enterprise applications to architecting low-latency APIs, I focus on writing clean, maintainable code that performs reliably in production.`,
  approach: `I approach every project with a focus on scalability, performance, and security. Whether it's architecting RESTful APIs, designing database schemas, or modernizing legacy systems, I ensure every component is built to last.

My experience in collaborative, Agile environments has taught me the importance of clear communication, code reviews, automated testing, and continuous deployment. I'm always eager to take on new challenges and ship impactful software.`,
  skills: {
    languages: ['Java', 'Python', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    frameworks: ['FastAPI', 'Spring Boot', 'Node.js', 'Express.js', 'React.js'],
    databases: ['MySQL', 'MongoDB', 'SQLite'],
    tools: ['AWS (EC2, S3, Lambda)', 'Docker', 'Kubernetes', 'CI/CD', 'Linux/Bash', 'Git', 'GitHub', 'Postman', 'Jira'],
    softSkills: ['Scalable Service Design', 'Automated Testing', 'Security Best Practices', 'Agile/Scrum', 'Debugging', 'Performance Monitoring']
  },
  experience: [
    {
      title: 'Big Data & IoT Intern',
      company: 'Airbus',
      period: 'Mar 2026 - Present',
      description: [
        'Executing a full-stack modernization of a legacy enterprise application — migrating the backend from Java Spring Boot to FastAPI microservices and the frontend from JSF to React, improving scalability, deployment speed, and maintainability.',
        'Designed REST API contracts for the new FastAPI service layer; debugged integration failures between migrated microservices and legacy Spring Boot components by tracing API payloads and analyzing service logs end-to-end.',
        'Built and validated React components consuming the new FastAPI endpoints, replacing tightly coupled JSF views with a decoupled, component-driven frontend — coordinating with client engineers to align on data contracts.',
        'Wrote automated tests for migrated backend services and validated each module in staging before production rollout; monitored service performance and applied security best practices to protect live production data.'
      ]
    },
    {
      title: 'Software Engineering Intern',
      company: 'Moodale',
      period: 'May 2025 - Jul 2025',
      description: [
        'Developed and ran automated testing pipelines for web services; worked with large SQL datasets and relational databases, building performance dashboards using metrics and analytics to determine quality.',
        'Implemented security practices for user data handling and contributed to code reviews within Agile sprints, ensuring software met quality and performance standards before deployment.'
      ]
    }
  ],
  education: {
    degree: 'B.Tech in Electronics & Communication Engineering',
    institution: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, India',
    cgpa: '9.14',
    period: '2022 - 2026'
  },
  certificates: [
    {
      name: 'SQL Bootcamp',
      issuer: 'Online Certification'
    },
    {
      name: 'C++ Data Structures and Algorithms',
      issuer: 'Udemy'
    }
  ],
  extracurricular: [
    {
      role: 'Research Author',
      organization: 'Springer Nature (2025)',
      description: 'Published peer-reviewed research on next-generation wireless systems, demonstrating proficiency in large-scale data analysis, metrics, and analytical problem solving. DOI: 10.1007/978-981-96-4071-3_50'
    },
    {
      role: 'Outreach Head',
      organization: 'The Electronics Club, VIT',
      description: 'Led technical workshops and engineering initiatives for 200+ members across client and server-side technology topics.'
    }
  ],
  location: 'Nagpur, Maharashtra, India',
  email: 'kawadsesahil07@gmail.com',
  phone: '+91 8530290669',
  availability: 'Open to opportunities for 2026',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/sahil-kawadse-34829624a/',
    github: 'https://github.com/sahil8303'
  },
  portraitImage: sahilPhoto
};
