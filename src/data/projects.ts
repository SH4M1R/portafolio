import type { ImageMetadata } from 'astro';
import botica from '../assets/Botica.webp';
import mass from '../assets/Mass.webp';
import miahorro from '../assets/Miahorro.webp';
import microservicios from '../assets/Microservicios.webp';

export interface Project {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  image: ImageMetadata;
  tags: string[];
  demo?: string;
  repos: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    title: 'Botica',
    subtitle: 'Intranet de gestión para botica',
    period: 'Agosto – Octubre 2026',
    description:
      'Sistema integral para la operación de una botica que cubre compras, ventas y administración, además de la gestión de productos, inventario y usuarios con control de accesos.',
    image: botica,
    tags: [],
    demo: 'https://botica-front.onrender.com',
    repos: [
      { label: 'Backend', url: 'https://github.com/SH4M1R/botica_back' },
      { label: 'Frontend', url: 'https://github.com/SH4M1R/botica_front' },
    ],
  },
  {
    title: 'Tiendas Mass',
    subtitle: 'E-commerce con asistente de IA',
    period: 'Mayo – Junio 2026',
    description:
      'E-commerce de tiendas con un asistente de inteligencia artificial que analiza el carrito de compras del usuario y le recomienda productos acordes a lo que ya eligió.',
    image: mass,
    tags: [],
    demo: 'https://ihm-front.onrender.com',
    repos: [
      { label: 'Frontend', url: 'https://github.com/SH4M1R/IHM-front' },
      { label: 'Backend', url: 'https://github.com/SH4M1R/IHM-back' },
      { label: 'Agente IA', url: 'https://github.com/SH4M1R/IHM-ia' },
    ],
  },
  {
    title: 'Mi Ahorro Pharma',
    subtitle: 'Catálogo web responsive',
    period: 'Marzo – Abril 2026',
    description:
      'Desarrollo completo del frontend de un catálogo farmacéutico, con filtros, cards de producto y un sistema visual dinámico. Todos los datos conectados a google Sheets para no requerir de backend',
    image: miahorro,
    tags: ['React', 'TailwindCSS'],
    demo: 'https://miahorropharma.onrender.com',
    repos: [{ label: 'Repositorio', url: 'https://github.com/SH4M1R/Catalogo' }],
  },
  {
    title: 'Microservicios Java',
    subtitle: 'Backend de usuarios y productos',
    period: 'Noviembre 2026',
    description:
      'Backend con dos microservicios independientes (usuarios y productos) en Java 21 y Spring Boot, con arquitectura por capas, autenticación JWT con control de acceso por roles, validaciones y manejo global de excepciones. API REST lista para probar con Postman.',
    image: microservicios,
    tags: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'Maven'],
    repos: [{ label: 'Repositorio', url: 'https://github.com/SH4M1R/microservicios-prueba' }],
  },
];
