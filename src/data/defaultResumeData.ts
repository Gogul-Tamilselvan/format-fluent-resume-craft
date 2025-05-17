
import { ResumeData } from '@/types/resume';
import { v4 as uuidv4 } from 'uuid';

export const defaultResumeData: ResumeData = {
  personalInfo: {
    name: 'John Doe',
    title: 'Software Engineer',
    email: 'john.doe@example.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    website: 'johndoe.com',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    summary: 'Experienced software engineer with a passion for building efficient, scalable applications. Over 5 years of experience in full-stack development with expertise in React, Node.js, and cloud technologies.',
  },
  experience: [
    {
      id: uuidv4(),
      company: 'Tech Solutions Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2020-03',
      endDate: 'Present',
      description: 'Lead developer for the company\'s main SaaS platform, managing a team of 5 engineers.',
      achievements: [
        'Improved application performance by 40% through code optimization and architecture redesign',
        'Implemented CI/CD pipeline reducing deployment time by 50%',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      id: uuidv4(),
      company: 'Digital Innovations',
      position: 'Software Developer',
      location: 'Seattle, WA',
      startDate: '2018-06',
      endDate: '2020-02',
      description: 'Full-stack developer working on web applications for various clients.',
      achievements: [
        'Developed and maintained RESTful APIs for client applications',
        'Implemented responsive designs using React and Material UI',
        'Collaborated with UX designers to improve user experience'
      ]
    }
  ],
  education: [
    {
      id: uuidv4(),
      institution: 'University of Technology',
      degree: 'Master of Science',
      fieldOfStudy: 'Computer Science',
      location: 'San Francisco, CA',
      startDate: '2016-09',
      endDate: '2018-05',
      gpa: '3.9',
      achievements: [
        'Dean\'s List all semesters',
        'Thesis: "Optimizing Neural Networks for Mobile Devices"'
      ]
    },
    {
      id: uuidv4(),
      institution: 'State University',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Software Engineering',
      location: 'Chicago, IL',
      startDate: '2012-09',
      endDate: '2016-05',
      gpa: '3.8',
      achievements: []
    }
  ],
  skills: [
    { id: uuidv4(), name: 'JavaScript', level: 5, category: 'Programming Languages' },
    { id: uuidv4(), name: 'TypeScript', level: 5, category: 'Programming Languages' },
    { id: uuidv4(), name: 'React', level: 5, category: 'Frontend' },
    { id: uuidv4(), name: 'Node.js', level: 4, category: 'Backend' },
    { id: uuidv4(), name: 'GraphQL', level: 4, category: 'Backend' },
    { id: uuidv4(), name: 'AWS', level: 4, category: 'Cloud' },
    { id: uuidv4(), name: 'Docker', level: 3, category: 'DevOps' },
    { id: uuidv4(), name: 'CI/CD', level: 4, category: 'DevOps' },
    { id: uuidv4(), name: 'Agile Methodologies', level: 5, category: 'Soft Skills' },
    { id: uuidv4(), name: 'Team Leadership', level: 4, category: 'Soft Skills' }
  ],
  projects: [
    {
      id: uuidv4(),
      name: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.',
      url: 'github.com/johndoe/ecommerce',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      startDate: '2019-10',
      endDate: '2020-02'
    },
    {
      id: uuidv4(),
      name: 'Task Management App',
      description: 'Mobile-first web application for team task management with real-time updates.',
      url: 'github.com/johndoe/taskmanager',
      technologies: ['React Native', 'Firebase', 'Redux'],
      startDate: '2018-07',
      endDate: '2018-12'
    }
  ],
  certifications: [
    {
      id: uuidv4(),
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2021-05',
      expiryDate: '2024-05',
      url: 'aws.amazon.com/certification'
    },
    {
      id: uuidv4(),
      name: 'Certified Scrum Master',
      issuer: 'Scrum Alliance',
      date: '2020-01',
      url: 'scrumalliance.org/certifications'
    }
  ],
  languages: [
    {
      id: uuidv4(),
      name: 'English',
      proficiency: 'Native'
    },
    {
      id: uuidv4(),
      name: 'Spanish',
      proficiency: 'Intermediate'
    }
  ],
  interests: [
    'Open Source Contribution',
    'UI/UX Design',
    'Machine Learning',
    'Hiking',
    'Photography'
  ]
};
