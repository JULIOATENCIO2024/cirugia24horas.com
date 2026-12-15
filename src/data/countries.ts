// Páginas por país para pacientes de habla hispana (15-dic-2026).
// Solo datos verificables: documento de ingreso (acuerdos CAN y Mercosur, publicados por Migraciones Perú),
// husos horarios oficiales y moneda. Los requisitos de visa cambian: cada página remite a la fuente oficial.
export type Country = {
  slug: string;
  name: string;
  de: string; // "de México", "de los Estados Unidos"
  demonym: string; // "mexicanos"
  cities: string[];
  currency: string;
  usesUsd?: boolean;
  /** Documento con el que ingresa un ciudadano de ese país como turista (null = pasaporte). */
  idDoc: string | null;
  /** Diferencia horaria con Lima (UTC-5, sin horario de verano). */
  time: string;
  /** Cómo llegar a Lima: solo rutas conocidas y permanentes. */
  travel: string;
  /** Párrafo propio del país. */
  note: string;
  faqs: { q: string; a: string }[];
};

const idText = (doc: string) => `Como ciudadano, puedes ingresar al Perú como turista con tu ${doc} vigente, gracias a los acuerdos de la Comunidad Andina y del Mercosur que aplica Migraciones Perú. También puedes viajar con pasaporte.`;

export const countries: Country[] = [
  {
    slug: 'mexico', name: 'México', de: 'de México', demonym: 'mexicanos', cities: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Cancún'],
    currency: 'peso mexicano (MXN)', idDoc: null,
    time: 'La Ciudad de México está en UTC-6 todo el año, así que Lima va una hora adelante. Si tu videollamada con el cirujano es a las 10:00 en Lima, en la Ciudad de México son las 9:00.',
    travel: 'Lima tiene vuelos desde la Ciudad de México y conexiones desde otras ciudades del país. Al aeropuerto Jorge Chávez (LIM) llegan los vuelos internacionales; desde ahí coordinamos tu traslado al alojamiento.',
    note: 'Muchos pacientes mexicanos comparan el costo de una cirugía programada en un hospital privado de su ciudad con el de Lima. Para que la comparación sea justa, pide en ambos lados el mismo detalle: honorarios del cirujano, anestesia, sala de operaciones, días de hospitalización y exámenes previos. En nuestra cotización cada uno de esos puntos aparece por escrito y en dólares.',
    faqs: [
      { q: '¿Qué documento necesito para viajar de México a Perú?', a: 'Necesitas pasaporte vigente. Antes de comprar tus pasajes, revisa en el portal del Ministerio de Relaciones Exteriores del Perú (gob.pe/rree) o con el consulado peruano si tu nacionalidad requiere visa y cuánto tiempo de estadía se otorga como turista.' },
      { q: '¿Puedo pagar con tarjeta emitida en México?', a: 'Las clínicas suelen aceptar tarjetas internacionales y transferencias. Tu banco convierte de pesos a dólares o soles con su propio tipo de cambio y comisiones; consulta con él antes del viaje. La forma de pago se confirma por escrito con la clínica.' },
      { q: '¿Mis estudios hechos en México sirven en Lima?', a: 'Sí, el especialista revisa tus informes, análisis e imágenes recientes para la evaluación a distancia. Antes de la cirugía puede pedir que algunos exámenes preoperatorios se repitan en Lima, según el procedimiento y la fecha en que se hicieron.' },
      { q: '¿Cuánto tiempo debo quedarme en Lima?', a: 'Depende de la cirugía. El cirujano te indica en la cotización los días antes y después de la operación que necesitas en Lima, contando la consulta presencial, la cirugía y los primeros controles.' },
      { q: '¿Quién me controla cuando regrese a México?', a: 'Mantienes contacto con tu cirujano por videollamada y te llevas un informe médico para tu médico en México, con el procedimiento realizado y las indicaciones de seguimiento.' },
    ],
  },
  {
    slug: 'colombia', name: 'Colombia', de: 'de Colombia', demonym: 'colombianos', cities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla'],
    currency: 'peso colombiano (COP)', idDoc: 'cédula de ciudadanía',
    time: 'Colombia y Perú tienen la misma hora (UTC-5) todo el año, lo que facilita coordinar videollamadas y mensajes con el equipo médico.',
    travel: 'Bogotá tiene vuelos a Lima y otras ciudades conectan a través de ella. El viaje es corto en comparación con otros destinos de turismo médico, lo que ayuda en el regreso después de la cirugía.',
    note: 'Colombia tiene su propia oferta de cirugía privada, así que lo habitual es que el paciente compare. Te sugerimos comparar precio total, días de estadía, si los exámenes previos están incluidos y quién te controla al volver. Nuestra cotización detalla cada punto por clínica y en dólares.',
    faqs: [
      { q: '¿Puedo viajar de Colombia a Perú solo con la cédula?', a: 'Sí. Los ciudadanos colombianos pueden ingresar al Perú como turistas con su cédula de ciudadanía vigente, por los acuerdos de la Comunidad Andina. Verifica las condiciones vigentes antes de viajar en el portal de Migraciones Perú (gob.pe/migraciones).' },
      { q: '¿Hay diferencia horaria entre Colombia y Lima?', a: 'No. Ambos países están en UTC-5 todo el año.' },
      { q: '¿En qué moneda pago?', a: 'Te mostramos el precio en dólares (US$) como referencia y el precio oficial de la clínica en soles. La moneda y la forma de pago se confirman por escrito antes de programar la cirugía; tu banco aplica su tipo de cambio desde pesos.' },
      { q: '¿Me sirve mi EPS o mi prepagada colombiana?', a: 'Por lo general, los planes de salud colombianos no cubren una cirugía programada en el extranjero. Consulta con tu aseguradora. Te recomendamos un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿Puedo viajar con un acompañante?', a: 'Sí, y lo recomendamos. Te indicamos en la cotización qué clínicas tienen habitación con espacio para acompañante.' },
    ],
  },
  {
    slug: 'ecuador', name: 'Ecuador', de: 'de Ecuador', demonym: 'ecuatorianos', cities: ['Quito', 'Guayaquil', 'Cuenca', 'Loja'],
    currency: 'dólar estadounidense (USD), la moneda oficial de Ecuador', usesUsd: true, idDoc: 'cédula de ciudadanía',
    time: 'Ecuador continental y Perú tienen la misma hora (UTC-5). Galápagos está una hora detrás.',
    travel: 'Quito y Guayaquil tienen vuelos a Lima. También se puede llegar por tierra por la frontera de Huaquillas–Aguas Verdes (Tumbes), pero para el regreso después de una cirugía te recomendamos el avión, por la duración del viaje por carretera.',
    note: 'Para un paciente ecuatoriano la comparación es directa, porque Ecuador usa el dólar: el precio en US$ que ves en cada tabla se lee sin conversión. Recuerda que es referencial (S/ 3.50 por US$ 1) y que el monto final se confirma por escrito.',
    faqs: [
      { q: '¿Puedo ingresar al Perú con la cédula ecuatoriana?', a: 'Sí. Los ciudadanos ecuatorianos pueden ingresar al Perú como turistas con su cédula de ciudadanía vigente, por los acuerdos de la Comunidad Andina. Verifica las condiciones vigentes en gob.pe/migraciones antes de viajar.' },
      { q: '¿Puedo pagar en dólares?', a: 'Te enviamos la cotización en dólares y en soles. Si la clínica recibe dólares o solo soles, y por qué medio, se confirma por escrito antes de programar la cirugía.' },
      { q: '¿Conviene viajar por tierra?', a: 'Para llegar puede ser una opción, pero el viaje por carretera desde la frontera hasta Lima es largo. Después de una cirugía, el cirujano suele recomendar evitar trayectos largos sentado; consulta con él cómo y cuándo regresar.' },
      { q: '¿Qué exámenes debo enviar?', a: 'Tu diagnóstico, informes médicos y las imágenes que tengas (ecografía, tomografía, resonancia). Con eso el especialista hace la evaluación a distancia y te dice si faltan exámenes.' },
      { q: '¿Cuántos días me quedo en Lima?', a: 'Lo define el cirujano según el procedimiento y te lo indicamos en la cotización.' },
    ],
  },
  {
    slug: 'bolivia', name: 'Bolivia', de: 'de Bolivia', demonym: 'bolivianos', cities: ['La Paz', 'Santa Cruz de la Sierra', 'Cochabamba', 'El Alto'],
    currency: 'boliviano (BOB)', idDoc: 'cédula de identidad',
    time: 'Bolivia está en UTC-4, así que Lima va una hora detrás. Si tu videollamada es a las 10:00 en Lima, en La Paz son las 11:00.',
    travel: 'La Paz y Santa Cruz tienen vuelos a Lima. Por tierra se cruza por Desaguadero (Puno), pero después de una cirugía te recomendamos volver en avión.',
    note: 'Si vienes de La Paz o El Alto, vives a gran altura y Lima está a nivel del mar. Cuéntaselo al cirujano en la evaluación: ayuda a planificar la anestesia, la recuperación y el regreso a la altura después de la operación.',
    faqs: [
      { q: '¿Puedo viajar de Bolivia a Perú con mi cédula de identidad?', a: 'Sí. Los ciudadanos bolivianos pueden ingresar al Perú como turistas con su cédula de identidad vigente, por los acuerdos de la Comunidad Andina. Verifica las condiciones vigentes en gob.pe/migraciones.' },
      { q: '¿Es un problema volver a La Paz después de la cirugía?', a: 'Depende del procedimiento y de tu evolución. Coméntale al cirujano que vives en altura: él decide cuándo es seguro volver y qué cuidados tener.' },
      { q: '¿En qué moneda veo los precios?', a: 'En dólares (US$) como referencia y en soles, el precio oficial de cada clínica. Tu banco convierte desde bolivianos con su propio tipo de cambio.' },
      { q: '¿Puedo hacer la evaluación sin viajar?', a: 'Sí. El especialista revisa tus exámenes y te atiende por videollamada. Viajas cuando la cirugía está indicada y tienes la cotización por escrito.' },
      { q: '¿Quién me controla al volver a Bolivia?', a: 'Tu cirujano te controla por videollamada y te llevas un informe para tu médico en Bolivia.' },
    ],
  },
  {
    slug: 'chile', name: 'Chile', de: 'de Chile', demonym: 'chilenos', cities: ['Santiago', 'Arica', 'Antofagasta', 'Concepción'],
    currency: 'peso chileno (CLP)', idDoc: 'cédula de identidad',
    time: 'Chile continental está en UTC-4 en invierno y UTC-3 en verano, así que Lima va entre una y dos horas detrás según la época del año.',
    travel: 'Santiago tiene vuelos a Lima. Desde Arica se cruza por tierra a Tacna por el paso de Chacalluta–Santa Rosa, y de Tacna hay vuelos a Lima.',
    note: 'Si vives en el norte de Chile, Tacna queda al otro lado de la frontera y desde ahí puedes volar a Lima. Para pacientes de Santiago lo más práctico es el vuelo directo. En ambos casos la cotización indica los días que debes quedarte en Lima.',
    faqs: [
      { q: '¿Puedo ingresar al Perú con la cédula chilena?', a: 'Sí. Los ciudadanos chilenos pueden ingresar al Perú como turistas con su cédula de identidad vigente, según los acuerdos aplicados por Migraciones Perú. Verifica las condiciones vigentes en gob.pe/migraciones.' },
      { q: '¿Me cubre mi Isapre o Fonasa?', a: 'En general, los planes de salud chilenos no cubren una cirugía programada en el extranjero. Consulta con tu Isapre o Fonasa y contrata un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿En qué moneda están los precios?', a: 'En dólares (US$) como referencia y en soles, el precio oficial de cada clínica. La moneda de pago se confirma por escrito con la clínica.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va una hora detrás de Chile continental en invierno y dos horas detrás en verano, porque el Perú no cambia la hora.' },
      { q: '¿Cuánto tiempo debo quedarme?', a: 'Lo indica el cirujano según la cirugía, en la cotización por escrito.' },
    ],
  },
  {
    slug: 'argentina', name: 'Argentina', de: 'de Argentina', demonym: 'argentinos', cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza'],
    currency: 'peso argentino (ARS)', idDoc: 'DNI',
    time: 'Argentina está en UTC-3, así que Lima va dos horas detrás. Si tu videollamada es a las 10:00 en Lima, en Buenos Aires son las 12:00.',
    travel: 'Buenos Aires tiene vuelos a Lima y desde otras ciudades se conecta por Buenos Aires o Santiago.',
    note: 'Para pacientes argentinos el precio en dólares es la referencia más estable para comparar, porque el tipo de cambio del peso varía. Tu banco o tarjeta aplica su propio tipo de cambio y recargos; consúltalo antes de pagar.',
    faqs: [
      { q: '¿Puedo viajar a Perú con el DNI argentino?', a: 'Sí. Los ciudadanos argentinos pueden ingresar al Perú como turistas con su DNI vigente, según los acuerdos del Mercosur aplicados por Migraciones Perú. Verifica las condiciones vigentes en gob.pe/migraciones.' },
      { q: '¿Cómo pago desde Argentina?', a: 'Las formas de pago se confirman por escrito con la clínica. Si pagas con tarjeta argentina, tu banco aplica su tipo de cambio y los recargos vigentes en Argentina; consúltalo antes.' },
      { q: '¿Mi prepaga u obra social cubre la cirugía en Perú?', a: 'En general no cubren una cirugía programada en el extranjero. Consulta con tu prepaga u obra social y contrata un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va dos horas detrás de Argentina todo el año.' },
      { q: '¿Quién me hace los controles al volver?', a: 'Tu cirujano por videollamada, con un informe médico para tu médico en Argentina.' },
    ],
  },
  {
    slug: 'venezuela', name: 'Venezuela', de: 'de Venezuela', demonym: 'venezolanos', cities: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto'],
    currency: 'bolívar (VES)', idDoc: null,
    time: 'Venezuela está en UTC-4, así que Lima va una hora detrás.',
    travel: 'La conectividad aérea entre Venezuela y el Perú cambia con frecuencia. Revisa con tu aerolínea las rutas vigentes antes de planificar las fechas de tu cirugía.',
    note: 'Si eres venezolano y ya vives en el Perú con carné de extranjería u otro permiso de residencia, no necesitas viajar: te atendemos como a cualquier paciente en Lima. Si vienes desde Venezuela, revisa primero los requisitos de ingreso vigentes, porque cambian con frecuencia.',
    faqs: [
      { q: '¿Qué necesito para viajar de Venezuela a Perú?', a: 'Los requisitos de ingreso para ciudadanos venezolanos han cambiado varias veces. Antes de comprar tus pasajes, revísalos en el portal del Ministerio de Relaciones Exteriores del Perú (gob.pe/rree) o con el consulado peruano.' },
      { q: 'Vivo en Perú, ¿puedo operarme con ustedes?', a: 'Sí. Si resides en el Perú te atendemos en Lima como a cualquier paciente. Los precios de cada clínica son los mismos.' },
      { q: '¿En qué moneda están los precios?', a: 'En dólares (US$) como referencia y en soles, el precio oficial de cada clínica. La forma de pago se confirma por escrito.' },
      { q: '¿Puedo hacer la evaluación por videollamada?', a: 'Sí. Envía tus exámenes por WhatsApp y el especialista revisa tu caso a distancia.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va una hora detrás de Venezuela.' },
    ],
  },
  {
    slug: 'paraguay', name: 'Paraguay', de: 'de Paraguay', demonym: 'paraguayos', cities: ['Asunción', 'Ciudad del Este', 'Encarnación'],
    currency: 'guaraní (PYG)', idDoc: 'cédula de identidad',
    time: 'Paraguay está en UTC-3 todo el año, así que Lima va dos horas detrás.',
    travel: 'Desde Asunción se llega a Lima en vuelo directo o con conexión en Buenos Aires, São Paulo o Santiago, según la temporada.',
    note: 'Para pacientes paraguayos el precio en dólares es la mejor base para comparar con las cotizaciones de Asunción. Pide en ambos lados el detalle de lo que incluye el precio: cirujano, anestesia, sala, hospitalización y exámenes previos.',
    faqs: [
      { q: '¿Puedo ingresar al Perú con la cédula paraguaya?', a: 'Sí. Los ciudadanos paraguayos pueden ingresar al Perú como turistas con su cédula de identidad vigente, según los acuerdos del Mercosur. Verifica las condiciones vigentes en gob.pe/migraciones.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va dos horas detrás de Paraguay.' },
      { q: '¿En qué moneda pago?', a: 'Te mostramos el precio en dólares y en soles. La moneda y la forma de pago se confirman por escrito con la clínica.' },
      { q: '¿Puedo viajar acompañado?', a: 'Sí, lo recomendamos. Te indicamos qué clínicas tienen habitación con espacio para acompañante.' },
      { q: '¿Cómo sigo mi recuperación al volver?', a: 'Con controles por videollamada con tu cirujano y un informe para tu médico en Paraguay.' },
    ],
  },
  {
    slug: 'uruguay', name: 'Uruguay', de: 'de Uruguay', demonym: 'uruguayos', cities: ['Montevideo', 'Salto', 'Punta del Este'],
    currency: 'peso uruguayo (UYU)', idDoc: 'cédula de identidad',
    time: 'Uruguay está en UTC-3 todo el año, así que Lima va dos horas detrás.',
    travel: 'Montevideo tiene vuelos a Lima o conexiones por Buenos Aires, São Paulo o Santiago, según la temporada.',
    note: 'Si tu mutualista o tu seguro te ofrece la cirugía con lista de espera, la cotización en Lima te permite comparar el costo de operarte en una fecha que elijas. Revisa siempre qué incluye cada precio y cuántos días debes quedarte.',
    faqs: [
      { q: '¿Puedo ingresar al Perú con la cédula uruguaya?', a: 'Sí. Los ciudadanos uruguayos pueden ingresar al Perú como turistas con su cédula de identidad vigente, según los acuerdos del Mercosur. Verifica las condiciones vigentes en gob.pe/migraciones.' },
      { q: '¿Mi mutualista cubre la cirugía en Perú?', a: 'En general no cubre una cirugía programada en el extranjero. Consúltalo y contrata un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va dos horas detrás de Uruguay.' },
      { q: '¿En qué moneda están los precios?', a: 'En dólares (US$) como referencia y en soles, el precio oficial de cada clínica.' },
      { q: '¿Cuántos días me quedo en Lima?', a: 'Lo define el cirujano según la cirugía y te lo indicamos en la cotización.' },
    ],
  },
  {
    slug: 'panama', name: 'Panamá', de: 'de Panamá', demonym: 'panameños', cities: ['Ciudad de Panamá', 'Colón', 'David'],
    currency: 'balboa, a la par del dólar estadounidense, que circula como moneda de uso legal', usesUsd: true, idDoc: null,
    time: 'Panamá y Perú tienen la misma hora (UTC-5) todo el año.',
    travel: 'Ciudad de Panamá tiene vuelos a Lima y es además un punto de conexión para pacientes de Centroamérica y el Caribe.',
    note: 'Como en Panamá se usa el dólar, el precio en US$ de cada tabla se compara de forma directa con las cotizaciones que tengas. Si vives en Centroamérica o el Caribe y conectas por Panamá, la cotización te indica cuántos días quedarte en Lima para planificar ambos vuelos.',
    faqs: [
      { q: '¿Qué documento necesito para viajar de Panamá a Perú?', a: 'Necesitas pasaporte vigente. Revisa en gob.pe/rree o con el consulado peruano si tu nacionalidad requiere visa y cuánto tiempo de estadía se otorga.' },
      { q: '¿Hay diferencia horaria?', a: 'No. Panamá y Lima tienen la misma hora todo el año.' },
      { q: '¿Puedo pagar en dólares?', a: 'Te enviamos la cotización en dólares y en soles. Si la clínica recibe dólares y por qué medio se confirma por escrito antes de la cirugía.' },
      { q: '¿Atienden a pacientes de otros países de Centroamérica?', a: 'Sí. Atendemos a pacientes de toda Centroamérica y el Caribe; muchos conectan por Panamá para llegar a Lima.' },
      { q: '¿Cómo sigo mi recuperación al volver?', a: 'Con controles por videollamada con tu cirujano y un informe médico para tu médico local.' },
    ],
  },
  {
    slug: 'costa-rica', name: 'Costa Rica', de: 'de Costa Rica', demonym: 'costarricenses', cities: ['San José', 'Alajuela', 'Liberia'],
    currency: 'colón costarricense (CRC)', idDoc: null,
    time: 'Costa Rica está en UTC-6 todo el año, así que Lima va una hora adelante.',
    travel: 'Desde San José se llega a Lima en vuelo directo o con conexión en Panamá, según la temporada.',
    note: 'Si estás en lista de espera para una cirugía programada, una cotización en Lima te permite comparar el costo de operarte en la fecha que elijas. Pide en ambos lados el detalle de lo incluido y considera los días de estadía en Lima.',
    faqs: [
      { q: '¿Qué documento necesito para viajar de Costa Rica a Perú?', a: 'Necesitas pasaporte vigente. Revisa en gob.pe/rree o con el consulado peruano si tu nacionalidad requiere visa.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va una hora adelante de Costa Rica todo el año.' },
      { q: '¿En qué moneda pago?', a: 'Te mostramos el precio en dólares y en soles. La moneda y la forma de pago se confirman por escrito con la clínica.' },
      { q: '¿La Caja o mi seguro cubren la cirugía en Perú?', a: 'En general no cubren una cirugía programada en el extranjero. Consúltalo y contrata un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿Puedo hacer la evaluación a distancia?', a: 'Sí, por videollamada, con los exámenes que nos envíes por WhatsApp.' },
    ],
  },
  {
    slug: 'estados-unidos', name: 'Estados Unidos', de: 'de los Estados Unidos', demonym: 'hispanos en los Estados Unidos', cities: ['Miami', 'Nueva York', 'Houston', 'Los Ángeles'],
    currency: 'dólar estadounidense (USD)', usesUsd: true, idDoc: null,
    time: 'En el este de los Estados Unidos (Nueva York, Miami) la hora es la misma que en Lima en invierno y una hora adelante en verano. En el Pacífico (Los Ángeles) son dos o tres horas menos que en Lima.',
    travel: 'Miami, Nueva York, Houston, Atlanta y Los Ángeles tienen vuelos a Lima.',
    note: 'Si vives en los Estados Unidos y prefieres que te atiendan en español, todo el proceso con nosotros es en tu idioma: la evaluación, la cotización, la consulta y los controles. Si tus informes están en inglés no hace falta traducirlos; el equipo los revisa así.',
    faqs: [
      { q: '¿Qué documento necesito para viajar a Perú desde Estados Unidos?', a: 'Pasaporte vigente. Los requisitos de visa dependen de tu nacionalidad, no del país donde vives: revísalos en gob.pe/rree o con el consulado peruano. Si tu estatus migratorio en EE. UU. depende de un permiso, confirma con un abogado que puedes salir y volver a entrar.' },
      { q: '¿Mi seguro de salud de EE. UU. cubre la cirugía en Perú?', a: 'En general, los planes de salud de EE. UU. no cubren una cirugía programada en el extranjero. Consulta con tu aseguradora y contrata un seguro de viaje que cubra complicaciones médicas.' },
      { q: '¿Los precios están en dólares?', a: 'Sí. Cada precio aparece en dólares como referencia (S/ 3.50 por US$ 1) junto al precio oficial en soles de la clínica. El monto final se confirma por escrito.' },
      { q: '¿Mis exámenes en inglés sirven?', a: 'Sí. El equipo revisa informes en inglés y en español.' },
      { q: '¿Quién me controla al volver?', a: 'Tu cirujano por videollamada, con un informe médico para tu médico en EE. UU.' },
    ],
  },
  {
    slug: 'espana', name: 'España', de: 'de España', demonym: 'españoles y latinoamericanos que viven en España', cities: ['Madrid', 'Barcelona', 'Valencia', 'Sevilla'],
    currency: 'euro (EUR)', idDoc: null,
    time: 'España peninsular está en UTC+1 en invierno y UTC+2 en verano, así que Lima va seis horas detrás en invierno y siete en verano. Coordinamos las videollamadas en la mañana de Lima, que es la tarde en España.',
    travel: 'Madrid tiene vuelos directos a Lima. Es un viaje largo: el cirujano te indicará cuántos días esperar después de la operación antes del vuelo de regreso.',
    note: 'Muchos pacientes que viven en España son latinoamericanos y aprovechan un viaje a la región para operarse. Por la duración del vuelo de regreso, el cirujano revisa contigo el riesgo de trombosis y las medidas para prevenirla.',
    faqs: [
      { q: '¿Qué documento necesito para viajar de España a Perú?', a: 'Pasaporte vigente. Los requisitos de visa dependen de tu nacionalidad: revísalos en gob.pe/rree o con el consulado peruano.' },
      { q: '¿Cuándo puedo volar de vuelta a España?', a: 'Lo decide el cirujano según la cirugía y tu evolución. En un vuelo largo hay riesgo de trombosis; te indicará cuántos días esperar y qué medidas tomar.' },
      { q: '¿En qué moneda están los precios?', a: 'En dólares (US$) como referencia y en soles, el precio oficial de cada clínica. Tu banco convierte desde euros con su tipo de cambio.' },
      { q: '¿Qué diferencia horaria hay?', a: 'Lima va seis horas detrás de España peninsular en invierno y siete en verano.' },
      { q: '¿Me cubre la sanidad pública o mi seguro?', a: 'En general no cubren una cirugía programada fuera de España. Consúltalo y contrata un seguro de viaje con cobertura de complicaciones médicas.' },
    ],
  },
];

export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug)!;
export const idDocText = (c: Country) => (c.idDoc ? idText(c.idDoc) : 'Necesitas pasaporte vigente. Los requisitos de visa dependen de tu nacionalidad y cambian: revísalos antes de comprar tus pasajes en el portal del Ministerio de Relaciones Exteriores del Perú (gob.pe/rree) o con el consulado peruano.');
