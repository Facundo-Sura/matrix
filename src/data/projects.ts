export interface Project {
  id: number;
  name: string;
  description: string;
  demoUrl: string;
  codeUrl: string;
  year: number;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "E-commerce Pinturería Casco Viejo",
    description:
      "Tienda online completa con carrito de compras, pasarela de pagos integrada y gestión de inventario en tiempo real.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2025,
  },
  {
    id: 2,
    name: "Portafolio Aby Doro",
    description:
      "Sitio portfolio para creadora UGC especializado en estrategia de contenido y marketing digital.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2025,
  },
  {
    id: 3,
    name: "Business Inmobiliaria Scotto",
    description:
      "Plataforma inmobiliaria con listados dinámicos, filtros avanzados y sistema de contacto directo.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2024,
  },
  {
    id: 4,
    name: "Titanium Team",
    description:
      "Landing page para escuela de Muay Thai y Kickboxing con horarios, ubicación y formulario de inscripción.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2024,
  },
  {
    id: 5,
    name: "Estudio Jurídico Sura",
    description:
      "Sitio profesional para estudio jurídico con secciones de servicios, equipo y formulario de consulta.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2023,
  },
  {
    id: 6,
    name: "Profesora de Abogacía",
    description:
      "Landing page académica para profesora universitaria de derecho con información de cátedras y publicaciones.",
    demoUrl: "#",
    codeUrl: "#",
    year: 2023,
  },
];

export const technologies = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Redux",
    "Axios",
    "Vite",
    "Next.js",
    "Tailwind",
    "Bootstrap",
    "Bulma",
  ],
  backend: [
    "Node.js",
    "Express",
    "Nodemon",
    "Java",
    "Spring",
    "Sequelize",
    "JDBC",
    "JPA",
    "PostgreSQL",
    "MySQL Workbench",
  ],
};
