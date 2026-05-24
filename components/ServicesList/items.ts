import { CategoriesServices } from "@/constants/services";
import { Droplets, SprayCan, Wrench } from "lucide-react";

export const categories = [
  {
    id: CategoriesServices.water,
    title: "Agua y Saneamiento",
    icon: Droplets,
    description:
      "Perforación, tratamiento, limpieza y mantenimiento de sistemas de agua y saneamiento",
  },
  {
    id: CategoriesServices.sanitation,
    title: "Limpieza Especializada",
    icon: SprayCan,
    description:
      "Limpieza industrial especializada para ductos, tapizados, pisos, cristales y obras civiles",
  },
  {
    id: CategoriesServices.reforms,
    title: "Construcción y Adecuación",
    icon: Wrench,
    description:
      "Construcción, remodelación y adecuación de espacios comerciales e industriales",
  },
];

const WaterServices = [
  {
    title: "Perforación de pozos de agua y filtrantes",
    description:
      "Servicio profesional de perforación de pozos de agua y filtrantes, con equipos especializados para garantizar el acceso a agua subterránea de calidad.",
    image: "/assets/well-drilling-truck.jpg",
    imagePosition: "center",
    category: CategoriesServices.water,
  },
  {
    title: "Venta e instalación de equipos de tratamiento de agua",
    description:
      "Venta e instalación de equipos de tratamiento de agua, incluyendo sistemas de filtración, purificación y potabilización para uso residencial e industrial.",
    image: "/assets/water-treatment-system.jpg",
    imagePosition: "center",
    category: CategoriesServices.water,
  },
  {
    title: "Limpieza y desinfección de cisternas y aljibes",
    description:
      "Limpieza y desinfección profesional de cisternas y aljibes, garantizando agua potable segura y libre de contaminantes para su consumo.",
    image: "/assets/water-tank-cleaning-service.jpg",
    imagePosition: "center top",
    category: CategoriesServices.water,
  },
  {
    title: "Limpieza de pozo séptico y trampa de grasa",
    description:
      "Servicio de succión y mantenimiento preventivo de pozo séptico y trampa de grasa para evitar obstrucciones, malos olores y fallas en el sistema sanitario.",
    image: "/assets/water-storage-tank-maintenance.jpg",
    imagePosition: "center",
    category: CategoriesServices.water,
  },
  {
    title: "Limpieza y destape de tuberías a presión",
    description:
      "Desobstrucción eficiente mediante equipos de alta presión, restaurando el flujo adecuado en redes sanitarias y pluviales.",
    image: "/assets/water-treatment-facility-professional.jpg",
    imagePosition: "center",
    category: CategoriesServices.water,
  },
];
const SanitationServices = [
  {
    title: "Limpieza de ductos y campanas de grasa",
    description:
      "Servicio especializado de limpieza de ductos de ventilación y campanas de grasa para restaurantes, hoteles e industrias alimentarias.",
    image: "/assets/duct-cleaning-work.jpg",
    imagePosition: "center",
    category: CategoriesServices.sanitation,
  },
  {
    title: "Limpieza de tapizados industriales",
    description:
      "Limpieza profunda de mobiliarios y superficies textiles, removiendo manchas, polvo y agentes contaminantes.",
    image: "/assets/office-cleaning-professional.jpg",
    imagePosition: "center",
    category: CategoriesServices.sanitation,
  },
  {
    title: "Limpieza y pulido de pisos y revestimientos",
    description:
      "Restauración y mantenimiento de superficies, devolviendo brillo, uniformidad y prolongando su vida útil.",
    image: "/assets/floor-cleaning-machine.jpg",
    imagePosition: "center",
    category: CategoriesServices.sanitation,
  },
  {
    title: "Limpieza de cristales en altura",
    description:
      "Servicio especializado en fachadas y superficies elevadas, con personal capacitado y equipos de seguridad certificados.",
    image: "/assets/pressure-washing-floor.jpg",
    imagePosition: "center top",
    category: CategoriesServices.sanitation,
  },
  {
    title: "Limpieza gruesa y fina para entrega de obras civiles",
    description:
      "Limpieza gruesa y fina para entrega de obras civiles, preparando espacios nuevos para su inauguración con los más altos estándares.",
    image: "/assets/cleaning-crew-team.jpg",
    imagePosition: "center",
    category: CategoriesServices.sanitation,
  },
];
const ReformsServices = [
  {
    title: "Construcción, remodelación y adecuación de espacios",
    description:
      "Construcción, remodelación y adecuación de espacios comerciales e industriales, garantizando funcionalidad, cumplimiento normativo y durabilidad.",
    image: "/assets/building-renovation-construction.jpg",
    imagePosition: "center",
    category: CategoriesServices.reforms,
  },
];
export const services = [
  ...WaterServices,
  ...SanitationServices,
  ...ReformsServices,
];
