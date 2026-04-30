import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "event-management-system",
    title: "Event Management System",
    description:
      "A full-stack Event Management Platform where users can browse event services (wedding, birthday, decoration, tent services) and book according to budget. Built with MERN Stack.",
    icon: "/skills/react.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/vashukyadav/EVENT_MANAGMENT_SYSTEM",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    id: "restaurant-management-system",
    title: "Restaurant Management System",
    description:
      "A terminal-based Restaurant Management System developed using Core Java and JDBC. Worked in a 4-member team to manage database operations for menu, orders, and billing modules.",
    icon: "/skills/java.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "#",
    tags: ["Java", "JDBC", "Database", "Team Project"],
  },
  {
    id: "skill-swap",
    title: "Skill Swap",
    description:
      "A full-stack Skill Exchange Platform built with MERN Stack where users can list their skills and request to swap with others. Features user authentication, skill listings, swap requests, and real-time notifications.",
    icon: "/skills/react.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/payal-meena/SwapSkill",
    url: "https://swap-skill-topaz.vercel.app/",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
];
export default projects;
