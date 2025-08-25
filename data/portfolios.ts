export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface Portfolio {
  studentId: string;
  name: string;
  title: string;
  avatarInitials: string;
  bio: string;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  projects: Project[];
}

export const portfoliosData: Portfolio[] = [
  {
    studentId: 'S001',
    name: 'Alice Johnson',
    title: 'Frontend Developer & UI/UX Enthusiast',
    avatarInitials: 'AJ',
    bio: 'Passionate frontend developer with a keen eye for design. Experienced in building responsive and user-friendly web applications with React and TypeScript.',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'UI/UX Design'],
    experience: [
      { id: 'exp1', role: 'Frontend Intern', company: 'Web Solutions Inc.', startDate: 'Jun 2023', endDate: 'Aug 2023', description: 'Developed and maintained UI components for a client-facing dashboard using React and Tailwind CSS. Collaborated with designers to implement pixel-perfect designs.' },
    ],
    education: [
      { id: 'edu1', institution: 'City University', degree: 'B.Sc. in Computer Science', startDate: '2021', endDate: '2025' },
    ],
    projects: [
      { id: 'proj1', title: 'Portfolio Website', description: 'Personal portfolio website built with Next.js and Framer Motion to showcase my projects and skills.', url: 'https://alicej.dev' },
    ]
  },
  {
    studentId: 'S002',
    name: 'Bob Smith',
    title: 'Backend Developer | Java & Python',
    avatarInitials: 'BS',
    bio: 'Aspiring backend developer with a focus on building scalable and efficient server-side applications. Proficient in Java, Python, and database management.',
    skills: ['Java', 'Python', 'Spring Boot', 'Django', 'PostgreSQL', 'Docker', 'REST APIs'],
    experience: [],
    education: [
      { id: 'edu1', institution: 'State Engineering College', degree: 'B.Tech in Information Technology', startDate: '2021', endDate: '2025' },
    ],
    projects: [
      { id: 'proj1', title: 'URL Shortener Service', description: 'A RESTful API service built with Spring Boot and PostgreSQL to shorten long URLs, similar to Bitly.', url: 'https://github.com/bobsmith/url-shortener' },
      { id: 'proj2', title: 'Blogging Platform API', description: 'A backend for a blogging platform using Django REST Framework, featuring user authentication, CRUD operations for posts, and a commenting system.', url: 'https://github.com/bobsmith/blog-api' },
    ]
  },
  {
    studentId: 'S003',
    name: 'Charlie Brown',
    title: 'Data Science & Machine Learning',
    avatarInitials: 'CB',
    bio: 'Data science student with experience in data analysis, visualization, and machine learning model development. Eager to apply my skills to solve real-world problems.',
    skills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Matplotlib', 'SQL'],
    experience: [
      { id: 'exp1', role: 'Data Analyst Intern', company: 'Data Insights Corp.', startDate: 'May 2023', endDate: 'Jul 2023', description: 'Analyzed sales data to identify trends and create visualizations for monthly reports. Built a predictive model to forecast future sales with 85% accuracy.' },
    ],
    education: [
      { id: 'edu1', institution: 'City University', degree: 'B.Sc. in Data Science', startDate: '2021', endDate: '2025' },
    ],
    projects: [
      { id: 'proj1', title: 'Movie Recommendation System', description: 'Developed a content-based movie recommendation system using Python and Scikit-learn on the MovieLens dataset.', url: 'https://github.com/charlie/movie-recommender' },
    ]
  },
  {
    studentId: 'S004',
    name: 'Diana Prince',
    title: 'Full-Stack Developer',
    avatarInitials: 'DP',
    bio: 'Versatile full-stack developer comfortable with both frontend and backend technologies. I enjoy building complete applications from the ground up.',
    skills: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'GraphQL', 'TypeScript'],
    experience: [],
    education: [
      { id: 'edu1', institution: 'State Engineering College', degree: 'B.Tech in Computer Engineering', startDate: '2021', endDate: '2025' },
    ],
    projects: [
      { id: 'proj1', title: 'Task Management App', description: 'A full-stack MERN application for managing tasks and projects, featuring drag-and-drop functionality and user authentication.', url: 'https://github.com/dianap/task-manager' },
    ]
  },
];
