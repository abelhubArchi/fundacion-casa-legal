/**
 * ÁREAS DE ASESORÍA — catálogo editable.
 * Cada área genera automáticamente su página en /areas/[slug].
 * El sitio original solo mencionaba "Áreas" sin detalle: esta lista es una
 * PROPUESTA con las ramas más frecuentes en asesoría gratuita en Bolivia.
 * Confirma, quita o agrega áreas según lo que la fundación atiende de verdad.
 */

export type Group = 'Personas y familia' | 'Patrimonio' | 'Trabajo y economía' | 'Protección';

export type Area = {
	slug: string;
	n: string;
	name: string;
	short: string;
	group: Group;
	/** Nombre del icono en Icon.svelte */
	icon: string;
	intro: string;
	problems: string[];
	services: string[];
	docs: string[];
	/** Maqueta: ficha de caso de ejemplo */
	mock: { title: string; steps: string[]; status: string };
	/** Normas de referencia (verificar vigencia) */
	laws: string[];
};

export const groups: Group[] = ['Personas y familia', 'Patrimonio', 'Trabajo y economía', 'Protección'];

export const areas: Area[] = [
	{
		slug: 'familia',
		n: '01',
		name: 'Familia y niñez',
		short: 'Asistencia familiar, divorcio, guarda y filiación.',
		group: 'Personas y familia',
		icon: 'family',
		intro:
			'Las decisiones de familia afectan lo que más quieres. Te ayudamos a entender tus derechos y los de tus hijos para resolver con calma, con acuerdos cuando se puede y con firmeza cuando hace falta.',
		problems: [
			'El padre o la madre no paga la asistencia familiar.',
			'Quieres divorciarte y no sabes por dónde empezar.',
			'Necesitas definir con quién viven los hijos y cómo son las visitas.',
			'Un hijo no fue reconocido y quieres establecer la filiación.',
			'Quieres actualizar el monto de una pensión.'
		],
		services: [
			'Orientación sobre asistencia familiar y su liquidación',
			'Explicación del divorcio de mutuo acuerdo o contencioso',
			'Revisión de acuerdos de guarda y régimen de visitas',
			'Redacción de memoriales sencillos',
			'Derivación a Defensorías de la Niñez cuando corresponde'
		],
		docs: ['Carnet de identidad', 'Certificados de nacimiento de los hijos', 'Certificado de matrimonio (si aplica)', 'Sentencias o acuerdos previos'],
		mock: { title: 'Caso: asistencia familiar', steps: ['Revisión de la sentencia', 'Cálculo de pensiones devengadas', 'Memorial de liquidación'], status: 'En orientación' },
		laws: ['Código de las Familias y del Proceso Familiar (Ley 603)', 'Código Niña, Niño y Adolescente (Ley 548)']
	},
	{
		slug: 'violencia',
		n: '02',
		name: 'Violencia y género',
		short: 'Orientación a víctimas, medidas de protección y denuncia.',
		group: 'Protección',
		icon: 'shield',
		intro:
			'Si vives violencia, no estás sola ni solo. Te explicamos cómo denunciar, qué medidas de protección existen y a qué instituciones acudir, con un trato que respeta tus tiempos y tu historia.',
		problems: [
			'Sufres violencia física, psicológica, económica o sexual.',
			'No sabes cómo denunciar ni qué pasará después.',
			'Necesitas medidas de protección para ti o tus hijos.',
			'Tu denuncia no avanza y no sabes por qué.'
		],
		services: [
			'Escucha confidencial y sin juicios',
			'Explicación de la ruta de denuncia paso a paso',
			'Orientación sobre medidas de protección',
			'Acompañamiento en la preparación de la denuncia',
			'Derivación a SLIM, FELCV y apoyo psicológico'
		],
		docs: ['Carnet de identidad', 'Certificados médicos (si existen)', 'Capturas de mensajes o pruebas', 'Copias de denuncias previas'],
		mock: { title: 'Ruta de protección', steps: ['Escucha y plan de seguridad', 'Preparación de la denuncia', 'Seguimiento de medidas'], status: 'Prioritario' },
		laws: ['Ley Integral para Garantizar a las Mujeres una Vida Libre de Violencia (Ley 348)']
	},
	{
		slug: 'trabajo',
		n: '03',
		name: 'Trabajo y beneficios sociales',
		short: 'Despidos, finiquitos, aguinaldo y derechos laborales.',
		group: 'Trabajo y economía',
		icon: 'briefcase',
		intro:
			'Tu trabajo tiene derechos aunque nadie te los haya explicado. Revisamos tu situación para que sepas qué te corresponde y cómo reclamarlo.',
		problems: [
			'Te despidieron sin causa y no te pagaron.',
			'No sabes cuánto debe ser tu finiquito.',
			'No te pagan aguinaldo, horas extra o vacaciones.',
			'Trabajas sin contrato y quieres saber tus derechos.'
		],
		services: [
			'Cálculo orientativo de beneficios sociales',
			'Revisión de contratos y finiquitos antes de firmar',
			'Orientación para reclamar ante la Jefatura de Trabajo',
			'Redacción de notas y reclamos',
			'Orientación para trabajadoras del hogar'
		],
		docs: ['Carnet de identidad', 'Contrato o memorando de contratación', 'Boletas de pago', 'Carta de despido o finiquito'],
		mock: { title: 'Caso: despido sin pago', steps: ['Cálculo de beneficios', 'Nota de reclamo', 'Audiencia en Jefatura de Trabajo'], status: 'Documentos revisados' },
		laws: ['Ley General del Trabajo', 'Normativa sobre beneficios sociales y aguinaldo']
	},
	{
		slug: 'vivienda',
		n: '04',
		name: 'Vivienda y propiedad',
		short: 'Alquiler, anticrético, derecho propietario y saneamiento.',
		group: 'Patrimonio',
		icon: 'house',
		intro:
			'Venimos del mundo inmobiliario y sabemos lo que está en juego: tu casa. Te ayudamos a revisar contratos, verificar documentos y proteger tu derecho propietario.',
		problems: [
			'Vas a firmar un anticrético o alquiler y no sabes si es seguro.',
			'El propietario no devuelve tu dinero de anticrético.',
			'Tu inmueble no está registrado en Derechos Reales.',
			'Hay un conflicto de linderos o de copropiedad.',
			'Compraste un lote y los papeles no están en orden.'
		],
		services: [
			'Revisión de contratos de alquiler, anticrético y compraventa',
			'Orientación para obtener folio real y certificados',
			'Explicación de procesos de saneamiento',
			'Detección de gravámenes e hipotecas antes de firmar',
			'Orientación en desalojos y devolución de garantías'
		],
		docs: ['Carnet de identidad', 'Contrato o minuta', 'Folio real o testimonio', 'Planos y pagos de impuestos'],
		mock: { title: 'Revisión de anticrético', steps: ['Verificación del folio real', 'Búsqueda de gravámenes', 'Observaciones al contrato'], status: 'Antes de firmar' },
		laws: ['Código Civil', 'Normativa de Derechos Reales']
	},
	{
		slug: 'herencias',
		n: '05',
		name: 'Herencias y sucesiones',
		short: 'Declaratoria de herederos, testamentos y división de bienes.',
		group: 'Patrimonio',
		icon: 'key',
		intro:
			'Perder a alguien ya es difícil. Te explicamos cómo funciona una herencia, quiénes son herederos y qué pasos seguir para que la familia no termine dividida por los papeles.',
		problems: [
			'Falleció un familiar y no sabes quién hereda.',
			'Necesitas una declaratoria de herederos.',
			'Hay desacuerdo entre hermanos por un inmueble.',
			'Quieres dejar tus bienes en orden con un testamento.'
		],
		services: [
			'Explicación del orden de herederos',
			'Orientación sobre declaratoria de herederos',
			'Mediación orientativa entre familiares',
			'Orientación sobre testamentos',
			'Lista de documentos para iniciar el trámite'
		],
		docs: ['Certificado de defunción', 'Certificados de nacimiento o matrimonio', 'Documentos de los bienes', 'Carnets de los herederos'],
		mock: { title: 'Declaratoria de herederos', steps: ['Árbol de herederos', 'Reunión de documentos', 'Inicio del trámite'], status: 'En curso' },
		laws: ['Código Civil — Libro de Sucesiones']
	},
	{
		slug: 'contratos',
		n: '06',
		name: 'Contratos y deudas',
		short: 'Préstamos, cobros, consumidores y contratos del día a día.',
		group: 'Trabajo y economía',
		icon: 'document',
		intro:
			'Un préstamo, un pagaré, una compra que salió mal. Te ayudamos a leer la letra chica y a entender qué puedes exigir y qué debes cumplir.',
		problems: [
			'Te prestaron dinero (o prestaste) y no hay forma de cobrar.',
			'Firmaste un pagaré o una letra y te están cobrando de más.',
			'Compraste un producto o servicio que no cumplió.',
			'Te piden firmar un contrato que no entiendes.'
		],
		services: [
			'Revisión de contratos y documentos de deuda',
			'Orientación sobre conciliación',
			'Redacción de cartas de reclamo',
			'Orientación sobre derechos del consumidor',
			'Explicación de plazos y prescripción'
		],
		docs: ['Carnet de identidad', 'Contrato, pagaré o recibos', 'Comprobantes de pago', 'Mensajes o correos relacionados'],
		mock: { title: 'Revisión de pagaré', steps: ['Análisis de intereses', 'Carta de reclamo', 'Propuesta de conciliación'], status: 'Orientado' },
		laws: ['Código Civil', 'Código de Comercio', 'Ley General de los Derechos de las Usuarias y los Usuarios y de las Consumidoras y los Consumidores (Ley 453)']
	},
	{
		slug: 'tramites',
		n: '07',
		name: 'Identidad y trámites',
		short: 'Rectificación de partidas, poderes y documentos personales.',
		group: 'Personas y familia',
		icon: 'id',
		intro:
			'Un nombre mal escrito puede bloquearte una herencia, un trabajo o un viaje. Te guiamos en los trámites que parecen pequeños pero frenan tu vida.',
		problems: [
			'Tu nombre o fecha está mal en el certificado de nacimiento.',
			'Necesitas un poder notarial y no sabes qué tipo.',
			'Te falta un documento para un trámite importante.',
			'Necesitas legalizar o apostillar documentos.'
		],
		services: [
			'Orientación para rectificar partidas',
			'Explicación de tipos de poder notarial',
			'Lista de requisitos por trámite',
			'Revisión de documentos antes de presentarlos',
			'Orientación sobre legalizaciones'
		],
		docs: ['Carnet de identidad', 'Certificado a corregir', 'Documentos que prueban el dato correcto'],
		mock: { title: 'Rectificación de partida', steps: ['Identificación del error', 'Prueba documental', 'Solicitud de rectificación'], status: 'Requisitos listos' },
		laws: ['Normativa del Servicio de Registro Cívico', 'Ley del Notariado Plurinacional (Ley 483)']
	},
	{
		slug: 'penal',
		n: '08',
		name: 'Orientación penal',
		short: 'Denuncias, derechos de la persona detenida y de la víctima.',
		group: 'Protección',
		icon: 'scale',
		intro:
			'Ser víctima de un delito o tener a un familiar detenido genera miedo y confusión. Te explicamos tus derechos y cómo funciona el proceso para que tomes decisiones informadas.',
		problems: [
			'Fuiste víctima de un robo, estafa u otro delito.',
			'Un familiar fue aprehendido y no sabes qué hacer.',
			'Recibiste una citación de la Fiscalía.',
			'Tu denuncia está paralizada.'
		],
		services: [
			'Explicación de la ruta de denuncia',
			'Orientación sobre derechos de la víctima y del imputado',
			'Lectura y explicación de citaciones',
			'Orientación para seguimiento de casos',
			'Derivación al Servicio Plurinacional de Defensa Pública o de Asistencia a la Víctima'
		],
		docs: ['Carnet de identidad', 'Denuncia o citación', 'Pruebas disponibles', 'Datos de testigos'],
		mock: { title: 'Orientación a víctima', steps: ['Lectura de la denuncia', 'Derechos de la víctima', 'Plan de seguimiento'], status: 'Orientado' },
		laws: ['Código Penal', 'Código de Procedimiento Penal']
	}
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
