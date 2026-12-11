/**
 * "Derechos en claro" — glosario y fichas educativas.
 * Contenido divulgativo y general (no reemplaza una asesoría).
 * Revisar con el equipo legal antes de publicar.
 */

export type Term = { term: string; area: string; def: string };

export const glossary: Term[] = [
	{ term: 'Asistencia familiar', area: 'familia', def: 'Lo que comúnmente se llama "pensión": el aporte para alimentación, educación, salud, vivienda y vestimenta de hijas e hijos u otros familiares que lo necesitan.' },
	{ term: 'Guarda', area: 'familia', def: 'Decisión sobre con quién viven las hijas e hijos menores de edad tras una separación, siempre pensando en su interés superior.' },
	{ term: 'Filiación', area: 'familia', def: 'El vínculo legal entre una persona y su madre o padre. Se puede reconocer voluntariamente o establecer judicialmente.' },
	{ term: 'Medidas de protección', area: 'violencia', def: 'Órdenes que dicta la autoridad para resguardar a una víctima de violencia, por ejemplo prohibir que el agresor se acerque.' },
	{ term: 'Revictimización', area: 'violencia', def: 'Cuando el sistema hace revivir el daño a la víctima: preguntas repetidas, culpas o demoras innecesarias. Tienes derecho a evitarla.' },
	{ term: 'Beneficios sociales', area: 'trabajo', def: 'Montos que corresponden a una persona trabajadora al terminar la relación laboral, como indemnización, aguinaldo y vacaciones, según cada caso.' },
	{ term: 'Finiquito', area: 'trabajo', def: 'Documento que liquida lo que el empleador debe al trabajador al finalizar la relación laboral. Conviene revisarlo antes de firmar.' },
	{ term: 'Desahucio', area: 'trabajo', def: 'Aviso previo de despido; si no se da, puede corresponder un pago equivalente.' },
	{ term: 'Anticrético', area: 'vivienda', def: 'Contrato muy usado en Bolivia: entregas una suma de dinero al propietario a cambio de usar el inmueble, y al final te devuelve la suma.' },
	{ term: 'Folio real', area: 'vivienda', def: 'La "hoja de vida" registral de un inmueble en Derechos Reales: quién es el dueño y si tiene hipotecas u otros gravámenes.' },
	{ term: 'Gravamen', area: 'vivienda', def: 'Carga que pesa sobre un bien, como una hipoteca o un embargo. Debe revisarse antes de comprar o dar anticrético.' },
	{ term: 'Saneamiento', area: 'vivienda', def: 'Proceso para regularizar el derecho propietario de un inmueble cuyos documentos no están en orden.' },
	{ term: 'Declaratoria de herederos', area: 'herencias', def: 'Trámite que reconoce legalmente quiénes son los herederos de una persona fallecida.' },
	{ term: 'Testamento', area: 'herencias', def: 'Documento en el que una persona dispone cómo se distribuirán sus bienes, dentro de los límites que fija la ley.' },
	{ term: 'Pagaré', area: 'contratos', def: 'Documento por el que una persona se compromete a pagar una suma en una fecha. Tiene fuerza para iniciar un cobro.' },
	{ term: 'Conciliación', area: 'contratos', def: 'Forma de resolver un conflicto mediante un acuerdo con ayuda de un tercero, sin llegar a juicio.' },
	{ term: 'Prescripción', area: 'contratos', def: 'Pérdida del derecho a reclamar algo por haber dejado pasar el plazo que fija la ley.' },
	{ term: 'Poder notarial', area: 'tramites', def: 'Documento ante notario por el que autorizas a otra persona a actuar en tu nombre en ciertos actos.' },
	{ term: 'Rectificación', area: 'tramites', def: 'Corrección de un dato erróneo en un registro, como un nombre o una fecha en un certificado.' },
	{ term: 'Imputación', area: 'penal', def: 'Acto por el que la Fiscalía atribuye formalmente a una persona la posible participación en un delito.' },
	{ term: 'Aprehensión', area: 'penal', def: 'Privación temporal de libertad de una persona para ponerla ante la autoridad. Tiene plazos y derechos.' },
	{ term: 'Querella', area: 'penal', def: 'Acusación que presenta la víctima para participar activamente en el proceso penal.' }
];

export const rightsCards = [
	{ title: 'Derecho a entender', text: 'Puedes pedir que te expliquen cualquier documento antes de firmarlo. Firmar sin entender nunca es obligatorio.' },
	{ title: 'Derecho a una copia', text: 'Pide siempre copia de lo que firmas o presentas: contratos, denuncias, memoriales.' },
	{ title: 'Derecho a no declarar contra ti', text: 'En un proceso penal nadie puede obligarte a declarar contra ti mismo.' },
	{ title: 'Derecho a un trato digno', text: 'Ninguna autoridad puede humillarte ni discriminarte por tu origen, idioma, género o condición.' },
	{ title: 'Derecho a defensa', text: 'Si no puedes pagar un abogado en materia penal, existe la Defensa Pública.' },
	{ title: 'Derecho a preguntar', text: 'En la fundación no existen preguntas tontas. Si no lo entendiste, lo volvemos a explicar.' }
];
