import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Portfolio {
  
  getAboutInfo(){
    return {
      title: 'About Me',
      summary: 'Detail-oriented Software Developer skilled in Java, Spring Boot, MySQL, and full-stack web development. Hands-on in building scalable applications, integrating databases, and applying DSA to deliver efficient solutions. Experienced with real-time projects and adaptable to collaborative environments.'
    }
  }

  getBreifProjectInfo(): Project[]{
 
    return [
      {
        id: 1,
        title: 'Smart Local Connect',
        description: 'Smart Local Connect is an AI-powered platform that connects users with trusted local service providers. Users can describe their problem or upload images, and the system intelligently recommends the right service with transparent pricing and easy booking.'
      },
      {
        id: 2,
        title: 'Expense Tracker',
        description: 'The Expense Tracker is a secure web application that helps users manage personal finances by adding, editing, and deleting expenses while tracking spending history and total balance in real time. It features authentication, authorization, and OTP-based password reset, ensuring data security and reliable performance with a scalable backend and responsive frontend.'  
      },
      {
        id: 3,
        title: 'ToDo List App',
        description: 'The ToDo Web Application is a task management system that enables users to create, update, delete, and track tasks with persistent storage. It includes secure user authentication, exception handling, and follows a structured architecture to ensure scalability and maintainability.'
      },
      {
        id: 4,
        title: 'Library Management System',
        description: 'The Library Management System is a desktop application that manages book records, book issue and return processes, and student information. It uses structured CRUD operations with proper exception handling to ensure accurate and reliable library data management.'
      },
      {
        id: 5,
        title: 'GestuTalk : Sign Language to Text and Speech',
        description: 'GestuTalk is a real-time sign language translation system that converts hand gestures into text and speech. It supports both one-hand and two-hand gestures, features a user-friendly interface with text-to-speech output, and uses a custom-trained dataset for accurate and reliable gesture recognition.'
      }
    ]
  }

  getProjects(): Project[] {
    return [
        {
          id: 1,
          title: 'Smart Local Connect',
          description: 'Smart Local Connect is an AI-powered platform that connects users with trusted local service providers. Users can describe their problem or upload images, and the system intelligently recommends the right service with transparent pricing and easy booking.',
          technologies: [
            {
              category: 'Frontend', items: ['JavaScript', 'React.js', 'HTML', 'CSS', 'Tailwind CSS']
            },
            {
              category: 'Backend', items: ['Java', 'Spring Boot']
            },
            {
              category: 'Database', items: ['MySQL']
            },
            {
              category: 'AI Integration', items: ['AI/ML']
            }
          ],
          url: 'https://github.com/patelriya2806/SmartLocalConnect'
        },
        {
          id: 2,
          title: 'Expense Tracker',
          description: 'The Expense Tracker is a secure web application that helps users manage personal finances by adding, editing, and deleting expenses while tracking spending history and total balance in real time. It features authentication, authorization, and OTP-based password reset, ensuring data security and reliable performance with a scalable backend and responsive frontend.',
          technologies: [
            { 
              category: 'Frontend', items: ['TypeScript', 'Angular', 'HTML', 'CSS', 'Bootstrap'] 
            },
            { 
              category: 'Backend', items: ['Java', 'Spring Boot'] 
            },
            { 
              category: 'Database', items: ['PostgreSQL'] 
            },
            { 
              category: 'Authentication', items: ['JWT', 'OTP'] 
            }
          ],
          url: 'https://github.com/patelriya2806/ExpenseTracker'
        },
        {
          id: 3,
          title: 'ToDo List App',
          description: 'The ToDo Web Application is a task management system that helps users organize and track their daily activities efficiently. It allows users to create, update, delete, and manage tasks with persistent storage, ensuring data is retained across sessions. The application includes secure user authentication, proper exception handling, and follows a structured architecture for maintainability and scalability.Built a web-based task manager using JSP, Servlets, and MySQL with MVC architecture.Implemented secure user authentication with password hashing, exception handling, and full CRUD operations for task creation, updates, deletion, and tracking with persistent storage.',
          technologies: [
            {
              category: 'Frontend', items: ['JSP', 'HTML', 'CSS', 'Bootstrap']
            },
            {
              category: 'Backend', items: ['Java', 'Servlets', 'MVC Architecture']
            },
            {
              category: 'Database', items: ['JDBC', 'MySQL']
            }
          ],
          url:'https://github.com/patelriya2806/ToDoApp'
        },
        {
          id: 4,
          title: 'Library Management System',
          description: 'The Library Management System is a desktop application designed to manage core library activities efficiently. It provides features for maintaining book records, handling book issue and return processes, and managing student information. The system uses structured CRUD operations with proper exception handling to ensure accurate data management and smooth operation.',
          technologies: [
            { 
              category: 'Programming Language', items: ['Core Java'] 
            },
            {
              category: 'Database & Data Access', items: ['MySQL' , 'JDBC']
            }
          ],
          url:'https://github.com/patelriya2806/Library-Managment-System'
        },
        {
          id: 5,
          title: 'GestuTalk : Sign Language to Text and Speech',
          description: 'GestuTalk is a real-time sign language translation system that converts hand gestures into readable text and speech. It supports both one-hand and two-hand gestures using a modular and scalable architecture. The application features a user-friendly interface with text-to-speech output and uses a custom-trained dataset to ensure accurate and robust gesture recognition in real time.',
          technologies: [
            { 
              category: 'Technologies Used', items: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow', 'Keras', 'PyQt5']
            }
          ],
          url:'https://github.com/patelriya2806/GestuTalk'
        }
    ];
  } 
  

}
