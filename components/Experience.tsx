import { Stack, Heading, HStack, Text } from "@chakra-ui/react";
import Paragraph from "work/components/Paragraph";

type Exp = {
  name: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  summary: string;
};

const EXPERIENCES: Exp[] = [
  {
    name: "FloraRepo",
    position: "Fundador y Desarrollador Full Stack",
    startDate: "01-01-2026",
    endDate: null,
    summary:
      "Plataforma para el sector florícola del Ecuador con Next.js, PostgreSQL y Drizzle. Incluye un bot de WhatsApp que convierte mensajes en publicaciones con IA.",
  },
  {
    name: "Terna",
    position: "Fundador y Desarrollador Full Stack",
    startDate: "01-01-2025",
    endDate: null,
    summary:
      "App para designar árbitros sin errores ni planillas: designación automática, permisos y avisos por WhatsApp, conectada a TorneoPro.",
  },
  {
    name: "TorneoPro",
    position: "Fundador y Desarrollador Full Stack",
    startDate: "08-01-2023",
    endDate: null,
    summary:
      "SaaS para gestionar torneos deportivos con más de 15 000 visitas mensuales orgánicas, pagos, tiempo real y un agente de WhatsApp con IA.",
  },
  {
    name: "Spaciart Ecuador",
    position: "Desarrollador Frontend",
    startDate: "03-08-2021",
    endDate: "03-10-2021",
    summary:
      "Desarrollo de su aplicación web, con el objetivo de que los clientes puedan comprar sus productos.",
  },
  {
    name: "Complejo turístico El Rincón del Cuy",
    position: "Desarrollador Frontend",
    startDate: "06-03-2022",
    endDate: "06-05-2022",
    summary:
      "Desarrollo de su aplicación web, con el objetivo de que los clientes puedan conocer todos los servicios que ofrece el complejo.",
  },
];

export default function Component() {
  return (
    <Stack>
      <Stack spacing={8}>
        {EXPERIENCES.map(({ endDate, name, position, startDate, summary }) => {
          const startYear = new Date(startDate).getFullYear();
          const endYear = endDate != null ? new Date(endDate).getFullYear() : "Actual";
          return (
            <Stack spacing={2} key={name}>
              <Heading fontWeight={500} color={"primary"} fontSize={"md"}>
                {name}
              </Heading>
              <HStack color={"experience"} spacing={2} fontSize="sm">
                <Text>{position}</Text>
                <Text>•</Text>
                <div>
                  <time dateTime={startDate} data-title={startDate}>
                    {startYear}
                  </time>
                  {" - "}
                  <time dateTime={endDate ? endDate : ""} data-title={endDate}>
                    {endYear}
                  </time>
                </div>
              </HStack>
              <Paragraph size={15} line={1.5} weight={500}>
                {summary}
              </Paragraph>
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
}
