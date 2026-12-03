import GoRivo from "../assits/GoRivo.png";
import Prajanya from "../assits/Prajnaya.png";
import TrueBook from "../assits/TrueBook.png";
import ReadMitra from "../assits/ReadMitra.png";

const projectsData = [
  {
    id: 1,
    title: "TrueBook",
    status: "In progress",
    note: "Frontend done, backend next",
    desc: "A Tally-inspired accounting app for day-to-day business bookkeeping, with a clean and simple interface.",
    tech: ["React.js", "Tailwind CSS"],
    video: "",
    image:  TrueBook,
    github: "https://github.com/vansh-verma-dev/Truebook",
    live: "https://truebook-one.vercel.app",
  },

{
  id: 2,
  title: "ReadMitra",
  status: "In Progress",
  note: "Document scanning and accessibility platform",
  desc: "A full-stack document accessibility platform that allows users to scan documents, extract text, select their preferred language, and listen to document content.",
  tech: [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Multer",
    "GoogleGenAI"
  ],
  video: "",
  image:  ReadMitra,
  github: "https://github.com/vansh-verma-dev/readmitra",
  live: "https://readmitra.vercel.app",
},

 
  {
    id: 3,
    title: "GoRivo",
    status: "Completed",
    note: "Currently building",
    desc: "An Uber-style ride booking app. I'm building it to learn how real-world apps handle users, rides and locations.",
    tech: ["React.js", "Node.js", "MongoDB"],
    video: "",
    image: GoRivo,
    github: "https://github.com/vansh-verma-dev/GoRivo",
    live: "https://go-rivo.vercel.app",
  },
    {
    id: 4,
    title: "Prajanya Healthcare",
    status: "Completed",
    note: "Frontend + backend",
    desc: "A medicine e-commerce website with user login, product listing and an admin page where orders can be viewed and products managed.",
    tech: ["React.js", "Tailwind CSS", "Admin Panel"],
    video: "",
    image: Prajanya,
    github: "https://github.com/vansh-verma-dev/Prajanya-Healthcare",
    live: "https://prajanya-healthcares.onrender.com",
  },
];

export default projectsData;