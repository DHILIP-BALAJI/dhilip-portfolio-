import {
  FaJs,
  FaJava,
  FaDatabase,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaPython,
} from "react-icons/fa";
import { SiC, SiAndroidstudio, SiArduino, SiCanva, SiFlutter, SiFirebase, SiFastapi } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Flutter", icon: SiFlutter, color: "#02569B" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Java", icon: FaJava, color: "#007396" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "FastAPI", icon: SiFastapi, color: "#009485" },
      { name: "C Programming", icon: SiC, color: "#A8B9CC" },
    ],
  },
  {
    category: "Database & Cloud",
    skills: [
      { name: "SQL", icon: FaDatabase, color: "#336791" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "Android Studio", icon: SiAndroidstudio, color: "#3DDC84" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Arduino IDE", icon: SiArduino, color: "#00979D" },
      { name: "Canva", icon: SiCanva, color: "#00C4CC" },
    ],
  },
];
