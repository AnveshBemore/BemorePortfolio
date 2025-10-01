import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  csharp,
  aspdotnet,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  angular,
  bootstrap,
  cplusplus,
  java,
  jquery,
  python,
  sass,
  sql,
  meta,
  starbucks,
  motorola,
  prepMaestro,
  tesla,
  shopify,
  dummyPortfolio,
  vikramRecipes,
  guessGame,
  backRoads,
  dicegame,
  dogtinder,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Front-end Developer",
    icon: mobile,
  },
  {
    title: "Software Engineer",
    icon: backend,
  },
  {
    title: "React Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Angular",
    icon: angular,
  },
  {
    name: "Asp .Net",
    icon: aspdotnet,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "C++",
    icon: cplusplus,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "SQL",
    icon: sql,
  },
];

const experiences = [
  {
    title: "Associate Software Engineer",
    company_name: "Opentext",
    icon: motorola,
    iconBg: "#E6DEDD",
    date: "June 2022 - August 2024",
    points: [
      "2.5 years of experience at OpenText, developing and debugging Windows desktop applications using C# and C++ for real-time data processing in cell image analysis tools.",
      "Developed and maintained web applications using Angular, HTML, CSS, and TypeScript, ensuring high performance and timely project delivery.",
      "Created and maintained ASP.NET APIs, integrating them with frontend components to ensure seamless data flow and robust backend functionality.",
      "Collaborated with cross-functional teams using Azure DevOps and Jira for version control, task tracking, CI/CD pipelines, and agile planning.",
      "Optimized system performance, resolved complex frontend and backend issues, and automated deployment processes to enhance reliability and scalability.",
      "Contributed to code reviews, documented technical designs, implemented security best practices, and supported ML and data pipeline projects using Azure tools.",
    ],
  },
];

const projects = [
  {
    name: "Template Portfolio",
    description:
      "A portfolio website featuring grid and flexbox layouts, serving as a template for over 50 job-seeking students, enabling customization and utilization for individual purposes.",
    tags: [
      {
        name: "C#",
        color: "blue-text-gradient",
      },
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "Javascript",
        color: "pink-text-gradient",
      },
    ],
    image: dummyPortfolio,
    source_code_link: "https://portfolio-grid-website.netlify.app",
  },
  {
    name: "Anvesh's Recipes",
    description:
      "A web app showcasing million+ RESTful API-fetched cooking recipes. Resulting in a solution catering to 50+ dormitory students by providing a user-friendly platform for accessing and personalizing recipes.",
    tags: [
      {
        name: "ES6 javascript",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: vikramRecipes,
    source_code_link: "https://vikramsrecipes.netlify.app",
  },
  {
    name: "Guess Game",
    description:
      "A retro web game offering friends a fun and nostalgic way to unwind and connect. Featuring classic arcade-style gameplay and pixel-art graphics. Perfect for leisure, friendly challenges, and reliving the charm of old-school gaming!",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: guessGame,
    source_code_link: "https://guess-number-javascript.netlify.app",
  },
  {
    name: "BackRoads travellers",
    description:
      "A responsive web application showcasing tours and destinations, optimized for all screen sizes. Features include trip details and newsletter sign-ups for an engaging user experience.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: backRoads,
    source_code_link: "https://backroads-travellers-flexbox.netlify.app/",
  },
  {
    name: "Dice Game",
    description:
      "An engaging two-player dice game where players race to reach a target score by rolling dice and strategically holding points. Built using modern JavaScript (ES6) and featuring a responsive design, it ensures smooth gameplay across all devices.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: dicegame,
    source_code_link: "https://pigs-game-js.netlify.app",
  },
  {
    name: "Dog Tinder",
    description:
      "Dog Tinder is a sleek and playful platform built with Bootstrap, designed to connect dog lovers with nearby canines and their owners. With an intuitive design, elite clientele, and guaranteed matchmaking, TinDog ensures your furry friend finds their perfect match.",
    tags: [
      {
        name: "bootstrap",
        color: "blue-text-gradient",
      },
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
    ],
    image: dogtinder,
    source_code_link: "https://tindog-bootstrap-website.netlify.app",
  },
];

export { services, technologies, experiences, projects };
