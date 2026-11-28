export interface NavItem {
	label: string;
	href: string;
}

export type SocialIcon = 'linkedin' | 'github' | 'mail' | 'whatsapp';

const whatsappNumber = '595984056232';

export interface SocialLink {
	label: string;
	href: string;
	icon: SocialIcon;
}

export interface Metric {
	value: string;
	label: string;
}

export interface ProjectLink {
	label: string;
	href: string;
}

export type ProjectPreview = 'dashboard' | 'backend' | 'music';
export type Accent = 'blue' | 'amber';

export interface Project {
	index: string;
	name: string;
	description: string;
	tags: string[];
	metrics: Metric[];
	links: ProjectLink[];
	preview: ProjectPreview;
	accent: Accent;
	image?: string;
}

export interface Experience {
	role: string;
	company: string;
	period: string;
	description: string;
	link?: ProjectLink;
}

export const site = {
	brand: 'carlos.lezcano',
	navigation: [
		{ label: 'Proyectos', href: '#proyectos' },
		{ label: 'Experiencia', href: '#experiencia' },
		{ label: 'Contacto', href: '#contacto' },
	] satisfies NavItem[],
	socials: [
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/carlos-lezcano-755837207/', icon: 'linkedin' },
		{ label: 'GitHub', href: 'https://github.com/carlos-lezcano-dev', icon: 'github' },
		{ label: 'Email', href: 'mailto:carlos-lezcano-dev@gmail.com', icon: 'mail' },
		{ label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}`, icon: 'whatsapp' },
	] satisfies SocialLink[],
} as const;

export const profile = {
	availability: 'Disponible para trabajar',
	greeting: 'Hey, soy',
	name: 'Carlos Lezcano',
	years: '+5 años como programador full stack',
	roles: ['Programador Full Stack', 'Web & Mobile', '.NET / Node.js'],
	location: 'Paraguay',
	photo: '/profile.jpg',
	summary: `Ingeniero Fullstack orientado a resultados con más de 5 años de experiencia diseñando, desarrollando y escalando aplicaciones web. Sólidos conocimientos tanto en ecosistemas modernos de TypeScript (React.js, Next.js, React Native, Node.js) como en soluciones backend corporativas (.NET Core, C#, Laravel y bases de datos relacionales). Trayectoria comprobable optimizando el rendimiento de bases de datos y construyendo APIs REST robustas en entornos ágiles.`,
} as const;

export const projects: Project[] = [
	{
		index: '01',
		name: 'Musify',
		description:
			'Plataforma de música y reproductor de audio desarrollada en React Native. Utiliza Supabase como base de datos y para almacenar los archivos de audio en buckets. Cuenta con una versión web desplegada públicamente.',
		tags: ['React Native', 'Supabase', 'Storage'],
		metrics: [
			{ value: 'React Native', label: 'app' },
			{ value: 'Supabase', label: 'backend' },
		],
		links: [
			{ label: 'Code', href: 'https://github.com/carlos-lezcano-dev/musify' },
			{ label: 'Preview', href: 'https://musifypy.vercel.app' },
		],
		preview: 'music',
		accent: 'amber',
		image: '/musify-preview.png',
	},
	{
		index: '02',
		name: 'Box',
		description:
			'Panel administrativo web para un box de Crossfit desarrollado con Next.js. Incluye registro de usuarios, gestión de turnos y reservas, pago de membresías y administración de planes.',
		tags: ['Next.js', 'React'],
		metrics: [
			{ value: 'Turnos', label: 'reservas' },
			{ value: 'Membresías', label: 'pagos y planes' },
		],
		links: [
			{ label: 'Code', href: 'https://github.com/code-loop-py/box' },
			{ label: 'Preview', href: 'https://box.carlos-lezcano-dev.workers.dev' },
		],
		preview: 'dashboard',
		accent: 'blue',
		image: '/box-preview.png',
	},
	{
		index: '03',
		name: 'Box Core',
		description:
			'Backend del panel administrativo de Crossfit construido con NestJS sobre Node.js. Implementa registro de usuarios, gestión de turnos y reservas, pagos de membresías y administración de planes.',
		tags: ['NestJS', 'Node.js', 'API'],
		metrics: [
			{ value: 'Reservas', label: 'turnos' },
			{ value: 'Pagos', label: 'membresías' },
		],
		links: [
			{ label: 'Code', href: 'https://github.com/code-loop-py/box-core' },
		],
		preview: 'backend',
		accent: 'blue',
	},
];

export const experience: Experience[] = [
	{
		role: 'Desarrollador Frontend',
		company: 'ITTI S.A.E.C.A',
		period: '3 años',
		description:
			'Diseño y desarrollo de arquitecturas frontend modernas utilizando React.js, Next.js y React Native. Implementación de servicios y lógica en entornos de servidor con Node.js y NestJS para asegurar la correcta integración de la plataforma. Colaboración en equipos ágiles enfocados en la escalabilidad y la optimización continua de la experiencia de usuario',
	},
	{
		role: 'Desarrollador Backend',
		company: 'CLT S.A',
		period: '2 años',
		description:
			'Desarrollo de aplicaciones corporativas robustas utilizando .NET Core, .NET Framework y C#. Diseño, optimización y mantenimiento de base de datos relacionales programando lógicas complejas en PL/SQL y SQL. Construcción y documentación de APIs web con ASP.NET y Postman para asegurar la interoperabilidad de sistemas críticos.',
	},
	{
		role: 'Desarrollador Backend',
		company: 'Biggie Express',
		period: '8 meses',
		description:
			'Desarrollo, mantenimiento y soporte de aplicaciones y plataformas web internas bajo el ecosistema de Laravel y PHP, optimizando la gestión de datos y flujos del negocio.',
	},
];

export const contact = {
	eyebrow: '03 / Contacto',
	titleLead: 'Tu próximo producto',
	titleTail: 'empieza con un hola.',
	description: '¿Tienes un proyecto en mente? Me encantará conocerlo.',
	email: 'carlos-lezcano-dev@gmail.com',
	phone: '+595 984 056 232',
	whatsapp: `https://wa.me/${whatsappNumber}`,
	footerNote: 'Tu intención, convertida en producto.',
	builtWith: 'Desarrollado con Astro + Tailwind',
} as const;
