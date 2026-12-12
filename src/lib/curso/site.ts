/**
 * ─────────────────────────────────────────────────────────────
 *  TODOS LOS DATOS EDITABLES DE LA LANDING DEL CURSO
 * ─────────────────────────────────────────────────────────────
 *  · "REEMPLAZAR" = dato que no estaba disponible y debe confirmar
 *    la Fundación antes de publicar. Nunca se inventó.
 *  · Los textos de venta (titulares, temario, examen) son propuestas
 *    redactadas a partir del brief: conviene que Hugo los revise.
 */

export const site = {
	domain: 'https://www.casalegalbolivia.com',
	org: 'Fundación Casa Legal',
	orgUrl: 'https://www.casalegalbolivia.com/fundacion',
	instructor: 'Hugo Santos Quelca',
	instructorFull: 'Hugo Santos Quelca Quelca',
	instructorUrl: 'https://www.casalegalbolivia.com/hugosantosquelca',
	courseName: 'Derecho Propietario en Bolivia',
	courseTagline: 'Protege tu patrimonio antes de firmar',
	description:
		'Sesión en vivo y gratuita para toda Bolivia con Hugo Santos Quelca y Fundación Casa Legal: cómo comprar, vender, heredar o dar en anticrético sin caer en estafas. Lunes 21 de diciembre, 20:00 (hora de Bolivia).',

	contact: {
		/** WhatsApp de Fundación Casa Legal (botón "Asesoría Gratis" del sitio original) */
		whatsapp: '59179607574',
		phone: '+591 79607574',
		email: 'contacto@casalegal.com'
	},

	socials: [
		{ label: 'Facebook', href: 'https://www.facebook.com/casa.legal1' },
		{ label: 'Instagram', href: 'https://www.instagram.com/casalegalinmobiliaria1' },
		{ label: 'TikTok', href: 'https://www.tiktok.com/@casalegalinmobiliaria' }
	]
};

/* ───────────── EVENTO ───────────── */

export const event = {
	/** Lunes 21 de diciembre de 2026, 20:00 en Bolivia (UTC−4) = 22 dic 00:00 UTC */
	startISO: '2026-12-21T20:00:00-04:00',
	/** Duración estimada (para el calendario y el estado "en vivo") — REEMPLAZAR si cambia */
	durationMin: 120,
	dateLabel: 'Lunes 21 de diciembre',
	timeLabel: '20:00 hrs · hora de Bolivia',
	/** Plataforma de transmisión — REEMPLAZAR (Zoom, Facebook Live, YouTube…) */
	platform: 'REEMPLAZAR plataforma de transmisión',
	/** Enlace de la transmisión — REEMPLAZAR. Vacío = se envía por WhatsApp a quien reserve */
	liveUrl: '',
	/** ¿Habrá grabación? — REEMPLAZAR */
	recording: 'REEMPLAZAR: confirmar si habrá grabación y por cuánto tiempo',
	price: 'Gratis'
};

export const departments = ['La Paz', 'El Alto', 'Cochabamba', 'Santa Cruz', 'Oruro', 'Potosí', 'Chuquisaca', 'Tarija', 'Beni', 'Pando'];

/* ───────────── RIESGOS (aversión a la pérdida) ───────────── */

export const risks = [
	{
		icon: 'coins',
		title: 'El adelanto que se esfuma',
		how: 'Entregas arras o un adelanto “para separar” sin verificar quién es el verdadero titular.',
		fix: 'Aprenderás qué revisar y en qué orden antes de entregar un solo boliviano.'
	},
	{
		icon: 'copy',
		title: 'La doble venta',
		how: 'El mismo inmueble se ofrece a más de una persona y gana quien inscribe primero.',
		fix: 'Sabrás por qué la inscripción en Derechos Reales no es un trámite más: es tu escudo.'
	},
	{
		icon: 'lock',
		title: 'El gravamen escondido',
		how: 'Hipotecas, embargos o anotaciones que nadie te mencionó y que aparecen recién al transferir.',
		fix: 'Leerás el Folio Real como un profesional y detectarás lo que frena una operación.'
	},
	{
		icon: 'map',
		title: 'El lote que no existe en papel',
		how: 'Preventas en urbanizaciones sin aprobación, sin planimetría o con colindancias en conflicto.',
		fix: 'Identificarás las señales de una urbanización sin respaldo municipal ni registral.'
	},
	{
		icon: 'key',
		title: 'El anticrético sin respaldo',
		how: 'Entregas tus ahorros por un contrato privado sin registro, sobre un inmueble ya comprometido.',
		fix: 'Conocerás los pasos para que tu anticrético tenga respaldo real y sea oponible.'
	},
	{
		icon: 'document',
		title: 'La cláusula trampa',
		how: 'Penalidades desproporcionadas, plazos ambiguos o renuncias de derechos escondidas en la letra chica.',
		fix: 'Reconocerás las cláusulas abusivas más comunes antes de firmar.'
	}
];

/* ───────────── TEMARIO (5 ejes del brief) ───────────── */

export const modules = [
	{
		n: '01',
		title: 'Comprar, vender o proteger un inmueble sin caer en estafas',
		learn: 'Qué revisar antes de entregar adelantos, arras o firmar cualquier documento, y en qué orden hacerlo.',
		solves: 'Evita perder el adelanto o comprar a quien no es el verdadero dueño.',
		tags: ['Arras', 'Minuta', 'Titularidad']
	},
	{
		n: '02',
		title: 'Lectura práctica del Folio Real y el historial legal',
		learn: 'Cómo identificar gravámenes, restricciones, anotaciones preventivas e inconsistencias en el historial del inmueble.',
		solves: 'Descubres a tiempo lo que bloquearía la transferencia o la inscripción.',
		tags: ['Derechos Reales', 'Gravámenes', 'Anotaciones']
	},
	{
		n: '03',
		title: 'Saneamiento, documentación municipal y catastro',
		learn: 'Planos, impuestos, colindancias y los puntos críticos que suelen trancar los trámites en Bolivia.',
		solves: 'Dejas de dar vueltas entre oficinas con papeles que no coinciden.',
		tags: ['Catastro', 'Planos', 'Impuestos']
	},
	{
		n: '04',
		title: 'Riesgos en lotes, preventas y anticréticos',
		learn: 'Cómo detectar promesas engañosas, cláusulas abusivas o la falta de respaldo real en una oferta.',
		solves: 'Proteges tus ahorros antes de comprometerlos en una operación de riesgo.',
		tags: ['Preventas', 'Lotes', 'Anticrético']
	},
	{
		n: '05',
		title: 'Ruta segura hacia la consolidación del derecho propietario',
		learn: 'Qué pasos seguir, con orden y respaldo legal, desde la firma hasta tener tu derecho inscrito.',
		solves: 'No te quedas a medias con un trámite que nunca termina de consolidarse.',
		tags: ['Inscripción', 'Herencias', 'Hoja de ruta']
	}
];

/* ───────────── CONTRASTE (neuro-conexión) ───────────── */

export const contrast = {
	blind: [
		'Entrega el adelanto “porque el vendedor parece de confianza”.',
		'Se guía por lo que dijo un conocido o por un rumor del barrio.',
		'Firma un contrato privado y lo guarda en un cajón.',
		'Cree que un plano bonito significa que el lote está saneado.',
		'Se entera del gravamen cuando ya es tarde.'
	],
	filter: [
		'Verifica titularidad y gravámenes antes de entregar un centavo.',
		'Decide con documentos y con un filtro legal claro.',
		'Inscribe su derecho para que sea oponible ante terceros.',
		'Contrasta planos, catastro e impuestos antes de comprometerse.',
		'Detecta la señal de alerta antes de firmar.'
	],
	pairs: [
		{ hidden: '“Ese papel es un simple trámite.”', master: 'Qué documento te protege de verdad y por qué.' },
		{ hidden: '“Todos hacen el anticrético así.”', master: 'Cómo darle respaldo legal real a tu anticrético.' },
		{ hidden: '“El lote ya va a estar saneado.”', master: 'Las señales de una preventa sin respaldo.' },
		{ hidden: '“Firme nomás, después lo arreglamos.”', master: 'Qué cláusulas no aceptar nunca.' }
	]
};

/* ───────────── AUTOEVALUACIÓN (micro-compromiso) ───────────── */

export const selfCheck = [
	'¿Sabes leer un Folio Real y encontrar un gravamen?',
	'¿Tu inmueble (o el que vas a comprar) está inscrito en Derechos Reales a nombre de quien dice ser el dueño?',
	'¿Los planos, el catastro y los impuestos coinciden entre sí?',
	'¿Tu anticrético o compra está respaldado por un documento inscrito y no solo por un papel privado?',
	'¿Sabrías detectar una cláusula abusiva en una preventa?',
	'¿Tu familia sabe qué pasos seguir para que una herencia no quede a medias?'
];

/* ───────────── INSTRUCTOR (datos del sitio original) ───────────── */

export const instructor = {
	/** Foto profesional — REEMPLAZAR (ruta en /static o URL). Vacío = monograma HQ */
	portrait: '',
	role: 'Abogado · Fundador y CEO de Casa Legal Inmobiliaria',
	quote: 'La verdadera innovación nace en la intersección de la audacia y la precisión legal.',
	credentials: [
		{ k: 'Doctorado', v: 'Derecho Constitucional · Universidad Mayor de San Andrés (2018)' },
		{ k: 'Magíster', v: 'Derecho Civil y Corporativo · Universidad Andina Simón Bolívar (2015)' },
		{ k: 'Autor', v: 'Tratado de Derecho Urbano y Saneamiento' },
		{ k: 'Fundador', v: 'Casa Legal Inmobiliaria · oficinas en La Paz, Miraflores y El Alto' }
	],
	/** Años de ejercicio profesional — REEMPLAZAR (null = no se muestra) */
	years: null as number | null
};

export const foundation = {
	purpose:
		'Fundación Casa Legal nace para acercar el derecho a la gente: orientación legal gratuita, clara y humana para familias de toda Bolivia. Esta sesión es parte de esa misión: que nadie pierda su casa, su lote o sus ahorros por no saber qué revisar.',
	pillars: [
		{ k: 'Gratuito', v: 'La sesión en vivo es abierta y sin costo.' },
		{ k: 'Sin tecnicismos', v: 'Derecho explicado con ejemplos de la vida real.' },
		{ k: 'Para todo el país', v: 'Desde cualquier ciudad, con tu celular.' }
	]
};

export const audience = [
	'Vas a comprar tu primera casa, departamento o lote',
	'Vas a dar o tomar un inmueble en anticrético',
	'Heredaste un inmueble y no sabes por dónde empezar',
	'Tienes papeles “a medias” y quieres consolidar tu derecho',
	'Inviertes en preventas o lotes',
	'Eres estudiante, agente inmobiliario o profesional afín'
];

export const faq = [
	{ q: '¿La sesión en vivo tiene costo?', a: 'No. La sesión del lunes 21 de diciembre a las 20:00 es gratuita y abierta para toda Bolivia.' },
	{
		q: '¿Cómo me conecto?',
		a: 'Reserva tu lugar y te enviaremos el enlace por WhatsApp. Solo necesitas un celular o computadora con internet. (Plataforma: REEMPLAZAR).'
	},
	{
		q: '¿Qué es el Certificado de Valor?',
		a: 'Es opcional. Al terminar la sesión puedes rendir un examen de evaluación; si apruebas, puedes solicitar tu certificado respaldado por Fundación Casa Legal y Hugo Santos Quelca, pagando el monto de emisión.'
	},
	{ q: '¿Necesito saber derecho?', a: 'No. La sesión está pensada para cualquier persona: todo se explica con ejemplos prácticos y sin tecnicismos.' },
	{ q: '¿Habrá grabación?', a: 'REEMPLAZAR: confirmar si habrá grabación. Te recomendamos conectarte en vivo para poder hacer tus preguntas.' },
	{
		q: '¿Puedo hacer una consulta sobre mi caso?',
		a: 'Durante la sesión se responderán preguntas generales. Para revisar tu caso en particular, escribe a Fundación Casa Legal por WhatsApp.'
	}
];

/* ───────────── CERTIFICACIÓN ───────────── */

export const certification = {
	/** Monto de emisión del Certificado de Valor (editable) */
	amount: 120,
	currency: 'Bs.',
	/** Puntaje mínimo para aprobar (porcentaje) */
	passPct: 70,
	/**
	 * Modo de pago:
	 *  'demo'      → simula el pago confirmado (para presentar la landing). El certificado sale con marca de agua.
	 *  'whatsapp'  → el participante paga por QR/transferencia y envía su comprobante por WhatsApp;
	 *                la Fundación verifica y emite el certificado oficial.
	 *  Para pagos con tarjeta hace falta integrar una pasarela real (backend).
	 */
	paymentMode: 'demo' as 'demo' | 'whatsapp',
	/** Imagen del QR de cobro (ruta en /static) — REEMPLAZAR */
	qrImage: '',
	bank: {
		name: 'REEMPLAZAR banco',
		holder: 'REEMPLAZAR titular de la cuenta',
		account: 'REEMPLAZAR número de cuenta',
		nit: 'REEMPLAZAR NIT / CI'
	},
	/** Firma digitalizada de Hugo Santos Quelca (PNG transparente en /static) — REEMPLAZAR */
	signatureImage: '',
	/** Prefijo del código de verificación */
	codePrefix: 'FCL-DP'
};

export type Question = {
	q: string;
	options: string[];
	answer: number;
	why: string;
};

/**
 * Banco de preguntas — PROPUESTA: debe revisarlo Hugo Santos Quelca
 * antes de publicar. Casos prácticos, sin artículos citados.
 */
export const exam: Question[] = [
	{
		q: 'Ana quiere entregar un adelanto para “separar” una casa. ¿Qué debería verificar primero?',
		options: [
			'Que el vendedor tenga la llave y viva en la casa',
			'En Derechos Reales: quién es el titular inscrito y si hay gravámenes o restricciones',
			'Que los vecinos confirmen que la casa es del vendedor',
			'Que el precio esté por debajo del mercado'
		],
		answer: 1,
		why: 'Vivir en el inmueble o tener la llave no prueba la propiedad. La información registral muestra quién es el titular inscrito y qué cargas pesan sobre el bien.'
	},
	{
		q: 'Al revisar el Folio Real aparece una hipoteca vigente. ¿Qué significa en la práctica?',
		options: [
			'Nada: es un dato histórico sin efecto',
			'Que el inmueble garantiza una deuda y esa carga debe resolverse o considerarse antes de comprar',
			'Que el vendedor ya no es el propietario',
			'Que el inmueble no puede venderse nunca'
		],
		answer: 1,
		why: 'Una hipoteca vigente es un gravamen: el inmueble respalda una deuda. Hay que exigir su cancelación o pactar cómo se resolverá antes de cerrar la operación.'
	},
	{
		q: 'Una misma casa fue vendida a dos personas distintas. En general, ¿quién tiene mejor posición?',
		options: [
			'Quien pagó más dinero',
			'Quien firmó primero el contrato privado',
			'Quien inscribió primero y de buena fe su título en Derechos Reales',
			'Quien vive actualmente en la casa'
		],
		answer: 2,
		why: 'Por eso la inscripción no es un trámite menor: frente a terceros, la inscripción oportuna y de buena fe es lo que protege tu derecho.'
	},
	{
		q: 'Te ofrecen un lote en preventa “a precio de oportunidad”. ¿Cuál es la señal de alerta más seria?',
		options: [
			'Que el lote esté lejos del centro',
			'Que te pidan el pago en cuotas',
			'Que la urbanización no tenga aprobación municipal ni el lote exista individualizado en el registro',
			'Que el vendedor tenga una oficina pequeña'
		],
		answer: 2,
		why: 'Sin aprobación ni individualización registral, el lote puede no llegar a inscribirse a tu nombre. Ubicación o forma de pago no son el problema de fondo.'
	},
	{
		q: 'Vas a entregar tus ahorros en anticrético. ¿Qué te da mayor respaldo?',
		options: [
			'Un recibo firmado por el propietario',
			'Un contrato de anticrético verificado contra el registro del inmueble e inscrito en Derechos Reales',
			'Un acuerdo verbal ante testigos',
			'Una foto de la cédula del propietario'
		],
		answer: 1,
		why: 'Verificar que el inmueble esté libre de cargas e inscribir el contrato hace que tu derecho sea oponible frente a terceros, no solo frente al propietario.'
	},
	{
		q: 'La superficie de tu título no coincide con la del plano catastral. ¿Qué conviene hacer?',
		options: [
			'Ignorarlo: la diferencia es normal',
			'Vender rápido antes de que alguien lo note',
			'Resolver la diferencia mediante el saneamiento o la rectificación correspondiente antes de transferir',
			'Usar solo el dato que más te convenga'
		],
		answer: 2,
		why: 'Las inconsistencias entre título, plano y catastro suelen trancar transferencias e inscripciones. Conviene sanearlas antes de operar.'
	},
	{
		q: 'Tres hermanos heredaron la casa de sus padres y quieren venderla. ¿Por dónde deberían empezar?',
		options: [
			'Firmar la venta entre los tres directamente',
			'Que el hermano mayor venda en nombre de todos',
			'Formalizar la sucesión (declaratoria de herederos) e inscribir el derecho a su nombre antes de vender',
			'Esperar a que el comprador haga los trámites'
		],
		answer: 2,
		why: 'Mientras el inmueble siga registrado a nombre de los padres, los herederos no pueden transferirlo con seguridad. Primero se consolida el derecho de los herederos.'
	},
	{
		q: 'Antes de firmar la minuta de compra, ¿qué documento municipal conviene revisar?',
		options: [
			'Que los impuestos a la propiedad del inmueble estén al día',
			'La factura de luz del último mes',
			'El certificado de nacimiento del vendedor',
			'Ninguno: lo municipal no afecta la compra'
		],
		answer: 0,
		why: 'Las deudas tributarias municipales pueden frenar la transferencia. Revisar que estén al día evita sorpresas al momento de registrar.'
	}
];

/** Arma un enlace de WhatsApp con mensaje pre-escrito */
export function waLink(message = `Hola Fundación Casa Legal, quiero reservar mi lugar en la sesión en vivo "${site.courseName}" del ${event.dateLabel}.`) {
	return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
