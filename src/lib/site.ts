/**
 * ============================================================
 *  DATOS EDITABLES DEL SITIO — Fundación Casa Legal
 * ============================================================
 *  Todo lo que dice "REEMPLAZAR" es un dato que no figuraba en
 *  el sitio original y que debe confirmar la fundación.
 *  Los textos marcados como "propuesta" son redacción nueva
 *  basada en el lema real: revísalos antes de publicar.
 */

export const site = {
	name: 'Fundación Casa Legal',
	shortName: 'Casa Legal',
	legalName: 'Fundación Casa Legal — REEMPLAZAR razón social y personería jurídica',
	/** Lema real tomado de casalegalbolivia.com/fundacion */
	motto: 'Transformando vidas a través de la justicia accesible para todos.',
	/** Eslogan del hero (propuesta) */
	slogan: ['La justicia', 'también es', 'una casa abierta.'],
	subtitle:
		'Asesoría legal gratuita para personas y familias en Bolivia. Te escuchamos, te explicamos tus derechos en palabras claras y te acompañamos a dar el siguiente paso.',
	description:
		'Fundación Casa Legal: asesoría legal gratuita en Bolivia. Familia, violencia, trabajo, vivienda, herencias, contratos, trámites y orientación penal. Escríbenos por WhatsApp.',

	/** URL pública (sin barra final). Se combina con BASE_PATH de vite.config.ts */
	domain: 'https://www.casalegalbolivia.com',

	contact: {
		/** WhatsApp del botón "Asesoría Gratis" del sitio original */
		whatsapp: '59179607574',
		whatsappDisplay: '+591 796 07574',
		phone: '+591 79607574',
		email: 'contacto@casalegal.com',
		address: 'Av. Federico Zuazo y Calle Reyes Ortiz Nº 73, Edificio Gundlach, Piso 10, Of. 1001',
		/** La dirección corresponde a La Paz — confirmar */
		city: 'La Paz',
		country: 'Bolivia',
		/** REEMPLAZAR con el horario real de atención */
		hours: 'Lunes a viernes · REEMPLAZAR horario',
		mapsUrl:
			'https://www.google.com/maps/search/?api=1&query=Edificio+Gundlach+Av+Federico+Zuazo+La+Paz+Bolivia'
	},

	/** Redes (compartidas con Casa Legal Inmobiliaria en el sitio original) */
	socials: [
		{ label: 'Facebook', href: 'https://www.facebook.com/casa.legal1' },
		{ label: 'Instagram', href: 'https://www.instagram.com/casalegalinmobiliaria1' },
		{ label: 'TikTok', href: 'https://www.tiktok.com/@casalegalinmobiliaria' }
	],

	/** Historia del nombre (propuesta basada en el origen jurídico de Casa Legal) */
	nameStory: {
		title: 'Por qué "Casa Legal"',
		text: 'Casa Legal nació como firma jurídica y creció acompañando a familias en lo más importante que tienen: su hogar. La fundación toma ese nombre al pie de la letra. Una casa es un lugar al que puedes entrar sin pedir permiso, donde te escuchan y donde nadie te habla en un idioma que no entiendes. Eso queremos que sea la ley para cada persona en Bolivia.'
	},

	mission:
		'Acercar la justicia a quienes más la necesitan, con asesoría legal gratuita, humana y en lenguaje claro, para que ninguna persona pierda un derecho por no poder pagar a un abogado. (Propuesta — revisar)',
	vision:
		'Una Bolivia donde conocer y defender tus derechos no dependa de tu bolsillo, tu idioma ni tu código postal. (Propuesta — revisar)',

	values: [
		{ k: 'Dignidad', v: 'Cada consulta es una persona, no un expediente.' },
		{ k: 'Claridad', v: 'Explicamos la ley sin jerga, hasta que se entienda.' },
		{ k: 'Confidencialidad', v: 'Lo que nos cuentas se queda entre nosotros.' },
		{ k: 'Independencia', v: 'Orientamos según tu derecho, no según intereses.' },
		{ k: 'Cercanía', v: 'Presencial, por WhatsApp o donde haga falta.' }
	],

	manifesto:
		'Creemos que la ley no debería ser un lujo. Que una madre no debería perder la pensión de sus hijos por no entender un formulario. Que un trabajador merece saber cuánto le corresponde. Que una familia puede defender su casa. Por eso abrimos nuestras puertas: para escuchar, explicar y acompañar. Gratis. Con rigor. Con respeto.',

	/** Sección estrella: preguntas frecuentes por área → la maqueta de chat cambia con cada una */
	consultas: [
		{
			area: 'familia',
			tag: 'Familia',
			q: 'Dejaron de pagar la pensión de mis hijos.',
			chat: [
				{ me: true, t: 'Hola, el papá de mis hijos dejó de pagar la asistencia familiar hace 5 meses. ¿Qué hago?' },
				{ me: false, t: 'Hola 👋 Te orientamos sin costo. ¿Hay una sentencia o acuerdo que fije el monto?' },
				{ me: true, t: 'Sí, tengo la sentencia. Te mando foto 📄' },
				{ me: false, t: 'Perfecto. Con eso se pueden liquidar las pensiones devengadas. Te explico el paso a paso 👇' }
			]
		},
		{
			area: 'trabajo',
			tag: 'Trabajo',
			q: 'Me despidieron y no me pagaron nada.',
			chat: [
				{ me: true, t: 'Trabajé 3 años y me despidieron sin aviso. No me dieron finiquito.' },
				{ me: false, t: 'Lo sentimos. Puede corresponderte indemnización, aguinaldo y vacaciones. ¿Tienes boletas de pago?' },
				{ me: true, t: 'Tengo algunas, y mi contrato.' },
				{ me: false, t: 'Con eso hacemos un cálculo orientativo y preparamos tu reclamo ✍️' }
			]
		},
		{
			area: 'vivienda',
			tag: 'Vivienda',
			q: '¿Es seguro el anticrético que voy a firmar?',
			chat: [
				{ me: true, t: 'Voy a dar mis ahorros en anticrético. ¿Pueden revisar el contrato antes?' },
				{ me: false, t: '¡Claro! Envíanos el contrato y pide el folio real del inmueble 🏠' },
				{ me: false, t: 'Ojo: el folio muestra una hipoteca vigente. Hablemos antes de que firmes.' },
				{ me: true, t: 'Menos mal que pregunté 🙏' }
			]
		},
		{
			area: 'violencia',
			tag: 'Protección',
			q: 'Quiero denunciar, pero tengo miedo.',
			chat: [
				{ me: true, t: 'Mi pareja me amenaza. Quiero denunciar pero tengo miedo.' },
				{ me: false, t: 'Gracias por confiar en nosotros. Si estás en peligro ahora, llama al 110.' },
				{ me: false, t: 'Podemos explicarte la ruta de denuncia y las medidas de protección, a tu ritmo y en reserva 💛' },
				{ me: true, t: 'Gracias. ¿Puedo ir mañana?' }
			]
		},
		{
			area: 'herencias',
			tag: 'Herencias',
			q: 'Falleció mi padre y no sabemos qué hacer con la casa.',
			chat: [
				{ me: true, t: 'Mi papá falleció y con mis hermanos no sabemos cómo repartir la casa.' },
				{ me: false, t: 'Te acompañamos. El primer paso suele ser la declaratoria de herederos.' },
				{ me: false, t: 'Te dejamos la lista de documentos para empezar 📋' },
				{ me: true, t: '¡Qué claro! Gracias.' }
			]
		}
	],
	consultasNote: 'Conversaciones de EJEMPLO para ilustrar el servicio. No corresponden a casos reales.',

	/** Método de trabajo C·A·S·A */
	process: [
		{ l: 'C', title: 'Conversar', text: 'Escuchamos tu historia completa, sin apuro y en confianza.' },
		{ l: 'A', title: 'Analizar', text: 'Revisamos documentos, plazos y normas que aplican a tu caso.' },
		{ l: 'S', title: 'Señalar el camino', text: 'Te explicamos tus opciones, sus costos y riesgos, en palabras claras.' },
		{ l: 'A', title: 'Acompañar', text: 'Redactamos, derivamos o te guiamos en el siguiente paso.' }
	],

	/** Mosaico de compromisos (bento) */
	bento: [
		{ k: 'gratis', title: 'Gratuita, de verdad', text: 'La orientación no tiene costo. Ni consulta, ni "primera cita", ni letra chica.', big: true },
		{ k: 'claro', title: 'Lenguaje claro', text: 'Te explicamos la ley como se la explicarías a tu familia.' },
		{ k: 'secreto', title: 'Confidencial', text: 'Secreto profesional en cada conversación.' },
		{ k: 'genero', title: 'Enfoque de género', text: 'Atención sensible a víctimas de violencia, sin revictimizar.', tall: true },
		{ k: 'whatsapp', title: 'Por WhatsApp', text: 'Empieza desde tu celular, donde estés.' },
		{ k: 'red', title: 'Red de derivación', text: 'Si tu caso necesita otra institución, te decimos cuál y cómo llegar.' },
		{ k: 'docs', title: 'Escritos y revisión', text: 'Revisamos contratos y documentos antes de que firmes.', wide: true }
	],

	/** Cifras: solo datos verificables por diseño del servicio, o marcados como META */
	stats: [
		{ value: 0, prefix: 'Bs ', suffix: '', label: 'cuesta tu primera orientación', note: '' },
		{ value: 8, prefix: '', suffix: '', label: 'áreas del derecho que orientamos', note: '' },
		{ value: 100, prefix: '', suffix: '%', label: 'confidencial, siempre', note: '' },
		{ value: 24, prefix: '<', suffix: ' h', label: 'para responder tu primer mensaje', note: 'META' }
	],

	/** Escenario antes / después (ilustrativo) */
	beforeAfter: {
		before: {
			title: 'Sin orientación',
			items: [
				'Firma un contrato de anticrético sin verificar el folio real.',
				'No sabe que el inmueble tiene una hipoteca vigente.',
				'Entrega sus ahorros y descubre el problema meses después.'
			]
		},
		after: {
			title: 'Con Casa Legal',
			items: [
				'Nos envía el contrato por WhatsApp antes de firmar.',
				'Le enseñamos a pedir el folio real y detectamos el gravamen.',
				'Negocia con información o se retira a tiempo. Sus ahorros, a salvo.'
			]
		},
		note: 'ESCENARIO ILUSTRATIVO — no es un caso real.'
	},

	faqs: [
		{
			q: '¿La asesoría realmente es gratis?',
			a: 'Sí. La orientación legal de la fundación no tiene costo. Si tu caso requiere un proceso judicial completo, te explicamos con transparencia las opciones disponibles antes de cualquier decisión. (REEMPLAZAR con la política exacta de la fundación)'
		},
		{
			q: '¿Quién puede pedir asesoría?',
			a: 'Cualquier persona que necesite orientación legal en Bolivia, con prioridad para quienes no pueden costear un abogado, mujeres en situación de violencia, personas adultas mayores y familias vulnerables. (REEMPLAZAR con los criterios oficiales)'
		},
		{
			q: '¿Tengo que ir a la oficina?',
			a: 'No necesariamente. Puedes empezar por WhatsApp. Si hace falta revisar documentos originales o firmar algo, te citamos en nuestra oficina de la Av. Federico Zuazo.'
		},
		{
			q: '¿Qué documentos llevo?',
			a: 'Tu carnet de identidad y todo papel relacionado: contratos, sentencias, notificaciones, boletas, mensajes. En cada área te dejamos una lista orientativa.'
		},
		{
			q: '¿Lo que cuento es confidencial?',
			a: 'Sí. Todo lo que compartas está protegido por el secreto profesional y no se comparte con terceros sin tu autorización.'
		},
		{
			q: '¿Me representan en juicio?',
			a: 'La fundación se enfoca en orientación, revisión de documentos, redacción de escritos y derivación. La representación judicial depende de cada caso y de la disponibilidad. (REEMPLAZAR con la política real)'
		},
		{
			q: '¿Es una emergencia?',
			a: 'Si tu vida o la de alguien corre peligro, llama primero a la Policía al 110. Después escríbenos y te orientamos sobre los pasos legales.'
		}
	],

	/** Navegación principal */
	nav: [
		{ href: '/areas', label: 'Áreas' },
		{ href: '/orientador', label: 'Orientador' },
		{ href: '/derechos', label: 'Derechos en claro' },
		{ href: '/nosotros', label: 'Nosotros' },
		{ href: '/sumate', label: 'Súmate' },
		{ href: '/contacto', label: 'Contacto' }
	]
} as const;

/** Arma un enlace de WhatsApp con mensaje pre-escrito */
export function waLink(message = 'Hola, quisiera asesoría legal gratuita.') {
	return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ───────────── PRÓXIMO CURSO EN VIVO ───────────── */

/**
 * Curso que se anuncia en la portada. Al terminar el evento, cambia estos datos
 * (o pon `course.show = false` para ocultar el apartado).
 */
export const course = {
	show: true,
	title: 'Derecho Propietario en Bolivia',
	tagline: 'Protege lo que te costó toda una vida.',
	instructor: 'Hugo Santos Quelca',
	startISO: '2026-12-21T20:00:00-04:00',
	dateLabel: 'Lunes 21 de diciembre',
	timeLabel: '20:00 hrs · hora de Bolivia',
	/** Landing del curso (proyecto aparte). En desarrollo apunta al servidor local. */
	url: import.meta.env.DEV ? 'http://localhost:5191/fundacion/derecho-propietario/' : `${import.meta.env.BASE_PATH_PUBLIC ?? ''}/derecho-propietario/`,
	topics: ['Folio Real y gravámenes', 'Saneamiento y catastro', 'Lotes, preventas y anticréticos', 'Ruta segura al título'],
	certificate: 'Examen opcional y Certificado de Valor'
};
