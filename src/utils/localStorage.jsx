const employees = [
  {
    id: 1,
    firstName: "John",
    email: "john@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Homepage",
        taskDescription: "Create a responsive homepage using React and Tailwind CSS.",
        taskDate: "2026-06-20",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve authentication issues in the login page.",
        taskDate: "2026-06-22",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with employee management API.",
        taskDate: "2026-06-10",
        category: "Backend"
      }
    ]
  },

  {
    id: 2,
    firstName: "Emma",
    email: "emma@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard UI",
        taskDescription: "Build the employee dashboard using React components.",
        taskDate: "2026-06-21",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Setup Routing",
        taskDescription: "Configure React Router for all pages.",
        taskDate: "2026-06-23",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Document project setup and usage instructions.",
        taskDate: "2026-06-05",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize CSS",
        taskDescription: "Improve responsiveness and reduce redundant styles.",
        taskDate: "2026-06-08",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Review Code",
        taskDescription: "Review pull requests and provide feedback.",
        taskDate: "2026-06-25",
        category: "Management"
      }
    ]
  },

  {
    id: 3,
    firstName: "Michael",
    email: "michael@example.com",
    password: "123",
    taskCount: {
      active: 3,
      newTask: 2,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop Authentication",
        taskDescription: "Implement login and logout functionality.",
        taskDate: "2026-06-20",
        category: "Backend"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Employee Form",
        taskDescription: "Build form to add employees.",
        taskDate: "2026-06-21",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "State Management",
        taskDescription: "Manage employee data using Context API.",
        taskDate: "2026-06-24",
        category: "React"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Schema",
        taskDescription: "Design employee and task database models.",
        taskDate: "2026-06-09",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Deploy Frontend",
        taskDescription: "Deploy React app to production.",
        taskDate: "2026-06-11",
        category: "Deployment"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend weekly project meeting.",
        taskDate: "2026-06-26",
        category: "Management"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Testing Review",
        taskDescription: "Analyze test coverage reports.",
        taskDate: "2026-06-27",
        category: "Testing"
      }
    ]
  },

  {
    id: 4,
    firstName: "Sophia",
    email: "sophia@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a modern login interface.",
        taskDate: "2026-06-19",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Research Competitors",
        taskDescription: "Analyze competitor employee management systems.",
        taskDate: "2026-06-04",
        category: "Research"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Wireframes",
        taskDescription: "Prepare application wireframes.",
        taskDate: "2026-06-07",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Performance Audit",
        taskDescription: "Audit app performance and generate report.",
        taskDate: "2026-06-02",
        category: "Testing"
      }
    ]
  },

  {
    id: 5,
    firstName: "David",
    email: "david@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Setup Backend",
        taskDescription: "Initialize Express server and routes.",
        taskDate: "2026-06-18",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create REST APIs",
        taskDescription: "Build CRUD APIs for employees.",
        taskDate: "2026-06-20",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Connect MongoDB",
        taskDescription: "Integrate MongoDB database.",
        taskDate: "2026-06-06",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "API Testing",
        taskDescription: "Test API endpoints using Postman.",
        taskDate: "2026-06-08",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Security Audit",
        taskDescription: "Review authentication security issues.",
        taskDate: "2026-06-01",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Code Refactoring",
        taskDescription: "Improve code readability and structure.",
        taskDate: "2026-06-28",
        category: "Development"
      }
    ]
  }
]

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
]

export const setLocalStorage = () => {
    console.log("setting data")
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))

    
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
}