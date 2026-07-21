/**
 * Portfolio Configuration Data - Mohammed Faris Alkhammash
 */
window.PORTFOLIO_CONFIG = {
  name: "MOHAMMED FARIS ALKHAMMASH",
  subtitle: "Computer Engineering Student",
  heroImage: "assets/aphex_twin.gif",
  heroLink: "#bio",
  resumeUrl: "#bio",

  location: "Jeddah, Saudi Arabia",
  email: "m.f.alkhammash@gmail.com",
  phone: "0566577371",

  projects: [
    { name: "Neon Cyber-Pong", url: "#neon-pong" },
    { name: "Bio & Resume", url: "#bio" }
  ],

  social: {
    github: "https://github.com/internettoughguy",
    linkedin: "https://www.linkedin.com/in/mohammed-al-khammash-038a52337/",
    instagram: "https://www.instagram.com/moneed_sleep/",
    email: "m.f.alkhammash@gmail.com"
  },

  bio: {
    profile: "Computer Engineering student at Taif University with a strong interest in Artificial Intelligence, Embedded Systems, and hardware-software architecture. Skilled in Python, C++, data analysis, and digital logic design.",
    education: {
      degree: "Bachelor of Computer Engineering",
      institution: "Taif University",
      period: "2022 – Present",
      location: "Taif, Saudi Arabia",
      coursework: ["Signals & Systems", "Numerical Analysis", "Computer Design", "Data Structures", "Embedded Systems"]
    },
    skills: {
      languages: ["Python", "C++", "C"],
      ml_data: ["Pandas", "NumPy", "Scikit-learn", "Data Preprocessing", "Model Evaluation"],
      embedded: ["Microcontrollers (Arduino)", "Digital Logic", "Circuit Fundamentals"],
      tools: ["Git", "Linux", "MATLAB", "VS Code", "Logisim"],
      core: ["Data Structures", "Object-Oriented Programming (OOP)", "Signals & Systems"]
    },
    featured_projects: [
      {
        title: "Automatic Windshield Wiper",
        subtitle: "Arduino-Based Embedded Control System",
        details: [
          "Integrated hardware sensors and actuators with embedded control software.",
          "Designed and implemented an automatic windshield wiper system using Arduino and rain sensor module.",
          "Developed threshold-based control logic to activate servo motors based on analog sensor input.",
          "Interfaced sensors, signal processing, and PWM motor control on a breadboard prototype."
        ]
      },
      {
        title: "8-Bit Arithmetic Logic Unit (ALU) Design & Simulation",
        subtitle: "Digital Logic Design | Logisim CPU Architecture Project",
        details: [
          "Designed and simulated an 8-bit Arithmetic Logic Unit (ALU) using combinational digital logic circuits.",
          "Implemented arithmetic operations (addition, subtraction) using cascaded full adders (ripple carry).",
          "Integrated logical operations (AND, OR, XOR, NOT) and shift operations via multiplexers and opcode control logic.",
          "Implemented status flags (Carry, Zero) for processor-style decision making."
        ]
      }
    ]
  }
};
