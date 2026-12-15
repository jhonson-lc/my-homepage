import Html from "ui/icons/Html";
import NextJS from "ui/icons/Next";
import ChakraUI from "ui/icons/Chakra";
import CSS from "ui/icons/Css";
import Javascript from "ui/icons/Javascript";
import ReactIcon from "ui/icons/React";
import StyledComponents from "ui/icons/StyledComponents";
import Typescript from "ui/icons/Typescript";
import Java from "ui/icons/Java";
import Php from "ui/icons/Php";
import Prisma from "ui/icons/Prisma";
import Sql from "ui/icons/Sql";

import {
  SiNodedotjs,
  SiPostgresql,
  SiTailwindcss,
  SiDrizzle,
  SiPlaywright,
  SiDocker,
  SiTrpc,
  SiSupabase,
} from "react-icons/si";

export const skills = [
  { stack: "Typescript", image: <Typescript /> },
  { stack: "Javascript", image: <Javascript /> },
  { stack: "React", image: <ReactIcon /> },
  { stack: "Next.js", image: <NextJS /> },
  { stack: "Node.js", image: <SiNodedotjs size={32} /> },
  { stack: "PostgreSQL", image: <SiPostgresql size={32} /> },
  { stack: "SQL", image: <Sql /> },
  { stack: "Prisma ORM", image: <Prisma /> },
  { stack: "Drizzle ORM", image: <SiDrizzle size={32} /> },
  { stack: "tRPC", image: <SiTrpc size={32} /> },
  { stack: "TailwindCSS", image: <SiTailwindcss size={32} /> },
  { stack: "Chakra-UI", image: <ChakraUI /> },
  { stack: "Playwright", image: <SiPlaywright size={32} /> },
  { stack: "Docker", image: <SiDocker size={32} /> },
  { stack: "HTML5", image: <Html /> },
  { stack: "CSS3", image: <CSS /> },
  { stack: "PHP", image: <Php /> },
  { stack: "Java", image: <Java /> },
  { stack: "Styled Components", image: <StyledComponents /> },
];

export const latestSkills = [
  { stack: "Typescript", image: <Typescript /> },
  { stack: "Next.js", image: <NextJS /> },
  { stack: "Node.js", image: <SiNodedotjs size={32} /> },
  { stack: "PostgreSQL", image: <SiPostgresql size={32} /> },
  { stack: "Drizzle ORM", image: <SiDrizzle size={32} /> },
  { stack: "tRPC", image: <SiTrpc size={32} /> },
  { stack: "TailwindCSS", image: <SiTailwindcss size={32} /> },
  { stack: "Supabase", image: <SiSupabase size={32} /> },
  { stack: "Playwright", image: <SiPlaywright size={32} /> },
];
