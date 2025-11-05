import project1 from "../assets/projects/project-1.webp";
import project2 from "../assets/projects/project-2.webp";
import project3 from "../assets/projects/project-3.webp";
import project4 from "../assets/projects/project-4.webp";


export const HERO_CONTENT = `Soy un apasionado del desarrollo de aplicaciones web enfocado tanto en la funcionalidad de la aplicacion como en las instrucciones claras de servidor. Trabajo especializandome en que una aplicacion web, no solo se vea bien sino que tambien exista una funcionalidad adecuada para los usuarios y que las peticiones hacia el servidor sean las correctas para optimizar y aprovechar mejor los recursos. Mi objetivo es desarrollar buenas habilidades como desarrollador de software, formar parte de proyectos innovadores y aportar soluciones lógicas y creativas a los distintos escenarios que se planteen al programar.`;

export const ABOUT_TEXT = `Acerca de mi`;

export const EXPERIENCES = [
  {
    year: "2025 - actualidad",
    role: "Junior FullStack Developer",
    company: "Proyecto Freelance",
    description: `Lidero un grupo de programadores para desarrollar un sistema de registro de trabajadores. Implemento autenticación en Front con ReactJS y en Backend con ExpressJS, en conjunto con base de datos MongoDB.`,
    technologies: ["ExpressJS", "React.js", "TailwindCSS", "mongoDB"],
  },
  {
    year: "2024 - 2025",
    role: "Junior FullStack Developer",
    company: "Proyecto Freelance",
    description: `Formé parte de un equipo que desarrolló una aplicación web para organizar un torneo de futbol local. Mi rol fue realizar componentes reutilizables con ReactJS y comunicarlos con la base de datos mediante instrucciones de servidor usando Python con Flask.`,
    technologies: ["React.js", "Figma", "Python", "Flask", "MySQL"],
  },
];

export const PROJECTS = [
  {
    title: "Controlador de presupuestos",
    image: project1,
    description:
      "Aplicacion web creada para administar presupuestos de corto plazo. Agrega gastos, categoriza y registra con fecha, para un mejor manejo de finanzas personales.",
    technologies: ["HTML", "TailwindCSS", "React", "Node.js"],
  },
  {
    title: "JobMatchAR",
    image: project2,
    description:
      "Sistema en el que empleadores y postulantes conectan para trabajar juntos.",
    technologies: ["Laravel", "TailwindCSS", "Livewire", "MySQL", "PHP"],
  },
  {
    title: "Crypto Cotizador",
    image: project3,
    description:
      "Cotizador de diez criptomonedas mejor valuadas del momento convirtiendo a Peso Argentino, Euro o Dolar.",
    technologies: ["React", "Typescript", "Zustand", "Zod", "API"],
  },
  {
    title: "Burgersly - Food App",
    image: project4,
    description:
      "Aplicacion web en la que usuarios realizan pedidos de confiteria, administracio recepciona y se muestra en pantalla el estado del pedido.",
    technologies: ["ExpressJS", "NextJS", "Prisma", "PostgreSQL", "Node.Js"],
  },
];

export const CONTACT = {
  address: "Provincia de Salta, Salta, Argentina",
  phoneNo: "+5493875113475",
  email: "walterjr1025@gmail.com",
};
