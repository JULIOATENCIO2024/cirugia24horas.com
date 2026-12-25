// Procedimientos agregados con la Biblia de precios AQUINT del 8-dic-2026 (hoja «Cirugías que faltan», columna
// cirugia24horas.com = AGREGAR). No tienen paquete de 20 guías: el contenido va en `own` (ES + EN) y los precios por
// clínica en wp-procedures.json, con el mismo formato que los procedimientos migrados del WordPress.
// `variants` = precio por técnica o variante (columnas de la Biblia: Raimondi · Santa Lucía y marcas · Higuereta · Del Inca),
// también para procedimientos que ya existían (histerectomía, miomas, ectópico, tiroides, túnel carpiano, rodilla, várices…).
import type { Procedure } from './catalog';

const X = (
  id: string, specialty: string, es: string, en: string, slugEn: string, keywordEn: string,
  rest: Partial<Procedure> & { own: NonNullable<Procedure['own']> },
): Procedure => ({ id, specialty, es, en, slugEn, keywordEn, ...rest });

export const extraProcedures: Procedure[] = [
  // ---------- Cirugía general ----------
  X('cirugia-de-reflujo', 'cirugia-general', 'Cirugía de reflujo (funduplicatura laparoscópica)', 'Anti-reflux surgery (laparoscopic fundoplication)', 'anti-reflux-surgery', 'anti reflux surgery cost', {
    whatIs: { es: '¿Qué es la cirugía de reflujo (funduplicatura)?', en: 'What is anti-reflux surgery (fundoplication)?' },
    shortEs: 'Cirugía de reflujo', shortEn: 'Anti-reflux surgery', relGuide: 'hernia-hiatal',
    own: {
      es: {
        about: 'La cirugía de reflujo, o funduplicatura, trata la enfermedad por reflujo gastroesofágico (ERGE) reforzando la unión entre el esófago y el estómago. Se cierra la hernia hiatal si existe y se envuelve la parte alta del estómago alrededor del esófago para crear una válvula que limita el paso del ácido hacia arriba. La técnica más conocida es la de Nissen (envoltura completa); existen variantes parciales como la de Toupet.',
        how: 'Se realiza por laparoscopía, con anestesia general y pequeñas incisiones en el abdomen. Antes de operar se estudia el esófago con endoscopía alta, pH-metría y manometría, porque estos exámenes confirman el reflujo y ayudan a elegir el tipo de envoltura. En este precio se incluye 1 día de hospitalización.',
        when: 'Puede ser candidato quien tiene reflujo confirmado por estudios y síntomas que persisten pese al tratamiento con medicamentos, quien no tolera o no quiere tomarlos de forma indefinida, o quien tiene una hernia hiatal con regurgitación o complicaciones del reflujo. No todas las personas con acidez necesitan cirugía: la indicación la define el cirujano con los resultados de la endoscopía, la pH-metría y la manometría.',
        risks: 'Los riesgos incluyen sangrado, infección, lesión del esófago o del estómago y los propios de la anestesia. Después de la funduplicatura es frecuente tener dificultad para tragar sólidos durante las primeras semanas, sensación de llenura o gases, y en algunas personas menos capacidad para eructar o vomitar. Con los años el reflujo puede reaparecer y, en una minoría de casos, se necesita una nueva intervención.',
        recovery: 'La dieta se avanza por etapas: líquidos, luego papillas y blandos durante algunas semanas, con porciones pequeñas y masticando bien. Muchas personas retoman el trabajo de oficina en una a dos semanas; los esfuerzos y cargar peso se evitan hasta que el cirujano lo autorice.',
        includes: 'Material y medicación en sala, 1 día de hospitalización, alimentación, habitación compartida, honorarios del cirujano y del anestesiólogo, controles y kit de obsequio.',
        excludes: 'Exámenes preoperatorios, riesgo cardiológico, radiografía, ecografía y medias (aprox. S/ 520); pH-metría + manometría S/ 3,000 y endoscopía alta con sedación S/ 850. La pH-metría y la manometría se realizan en la Clínica Proctológica de Lima (Av. Javier Prado Este 1510).',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de reflujo en Lima?', a: 'La funduplicatura laparoscópica cuesta desde S/ 8,500 en Clínica Raimondi, S/ 9,000 en Clínica Santa Lucía, S/ 11,300 en Clínica Higuereta y S/ 13,300 en Clínica Del Inca. Los estudios del esófago (pH-metría, manometría y endoscopía) se pagan aparte, salvo que la clínica los incluya.' },
          { q: '¿Qué diferencia hay entre la cirugía de hernia hiatal y la de reflujo?', a: 'La reparación de la hernia hiatal cierra el orificio del diafragma por donde sube el estómago. La cirugía de reflujo agrega la funduplicatura, una envoltura del estómago alrededor del esófago que actúa como válvula. Cuando hay reflujo confirmado, ambas se hacen en la misma operación.' },
          { q: '¿Qué exámenes necesito antes de operarme de reflujo?', a: 'Normalmente endoscopía alta, pH-metría y manometría esofágica, además de los exámenes preoperatorios y el riesgo cardiológico. La manometría es importante porque permite ver cómo se mueve el esófago y ayuda a elegir el tipo de funduplicatura.' },
          { q: '¿Voy a dejar de tomar omeprazol después de la cirugía?', a: 'Muchas personas reducen o dejan los medicamentos para el reflujo después de la funduplicatura, pero no es igual en todos los casos y algunos pacientes vuelven a necesitarlos con el tiempo. El cirujano te explica qué esperar según tus estudios.' },
          { q: '¿Es normal tener dificultad para tragar después de la operación?', a: 'Sí, durante las primeras semanas es frecuente por la inflamación de la zona; por eso la dieta se avanza por etapas. Si la dificultad para tragar es intensa o no mejora con el tiempo, debes avisar al cirujano.' },
        ],
      },
      en: {
        about: 'Anti-reflux surgery, or fundoplication, treats gastroesophageal reflux disease (GERD) by reinforcing the junction between the esophagus and the stomach. Any hiatal hernia is closed and the upper part of the stomach is wrapped around the esophagus to create a valve that limits acid flowing back up. The best-known technique is the Nissen (full wrap); partial variants such as the Toupet also exist.',
        how: 'It is done laparoscopically, under general anesthesia, through small incisions in the abdomen. Before surgery the esophagus is studied with upper endoscopy, pH monitoring and manometry, because these tests confirm reflux and help choose the type of wrap. This price includes a 1-day hospital stay.',
        when: 'You may be a candidate if reflux is confirmed by testing and symptoms persist despite medication, if you cannot or do not want to take medication indefinitely, or if you have a hiatal hernia with regurgitation or reflux complications. Not everyone with heartburn needs surgery: the surgeon decides based on your endoscopy, pH monitoring and manometry results.',
        risks: 'Risks include bleeding, infection, injury to the esophagus or stomach and those of anesthesia. After fundoplication it is common to have difficulty swallowing solids for the first weeks, early fullness or bloating, and some people find it harder to belch or vomit. Reflux can return over the years and, in a minority of cases, a new operation is needed.',
        recovery: 'Your diet moves forward in stages: liquids, then purées and soft foods for a few weeks, in small portions and chewing well. Many people return to desk work within one to two weeks; heavy lifting and strenuous effort are avoided until the surgeon clears you.',
        includes: 'Operating room materials and medication, 1-day hospital stay, meals, shared room, surgeon and anesthesiologist fees, follow-up visits and a welcome kit.',
        excludes: 'Pre-operative tests, cardiac risk assessment, X-ray, ultrasound and compression stockings (about S/ 520); pH monitoring + manometry S/ 3,000 and upper endoscopy with sedation S/ 850. pH monitoring and manometry are done at Clínica Proctológica de Lima (Av. Javier Prado Este 1510).',
        faqs: [
          { q: 'How much does anti-reflux surgery cost in Peru?', a: 'Laparoscopic fundoplication costs from S/ 8,500 (about US$ 2,429) at Clínica Raimondi to S/ 13,300 (about US$ 3,800) at Clínica Del Inca. Esophageal studies (pH monitoring, manometry and endoscopy) are paid separately unless the clinic includes them.' },
          { q: 'What is the difference between hiatal hernia repair and anti-reflux surgery?', a: 'Hiatal hernia repair closes the opening in the diaphragm through which the stomach slides up. Anti-reflux surgery adds fundoplication, a wrap of the stomach around the esophagus that works as a valve. When reflux is confirmed, both are done in the same operation.' },
          { q: 'Which tests do I need before anti-reflux surgery?', a: 'Usually upper endoscopy, pH monitoring and esophageal manometry, plus standard pre-operative tests and a cardiac assessment. Manometry shows how the esophagus moves and helps choose the type of fundoplication.' },
          { q: 'Will I stop taking reflux medication after surgery?', a: 'Many people reduce or stop reflux medication after fundoplication, but results vary and some patients need it again over time. The surgeon explains what to expect based on your tests.' },
          { q: 'Is it normal to have trouble swallowing after the operation?', a: 'Yes, in the first weeks it is common because of swelling in the area, which is why the diet is advanced in stages. If swallowing difficulty is severe or does not improve, tell your surgeon.' },
        ],
      },
    },
  }),
  X('cirugia-de-quiste-simple-de-higado', 'cirugia-general', 'Cirugía de quiste simple de hígado', 'Simple liver cyst surgery', 'simple-liver-cyst-surgery', 'liver cyst surgery cost', {
    shortEs: 'Quiste simple de hígado', relGuide: 'quiste-hidatidico-hepatico',
    own: {
      es: {
        about: 'Un quiste simple de hígado es una cavidad con líquido claro, de pared delgada y sin relación con parásitos. Es un hallazgo frecuente en ecografías y, en la mayoría de personas, no da síntomas ni necesita tratamiento. Es distinto del quiste hidatídico, causado por un parásito, que tiene su propio manejo.',
        how: 'Cuando hay indicación, la técnica habitual es el destechamiento laparoscópico (fenestración): se retira la parte del quiste que sobresale del hígado para que el líquido no vuelva a acumularse. Se hace con anestesia general y pequeñas incisiones. La aspiración del líquido con aguja sola suele ser temporal, porque el quiste tiende a llenarse de nuevo.',
        when: 'Se considera la cirugía cuando el quiste es grande y causa síntomas (dolor o pesadez en el lado derecho del abdomen, llenura precoz, compresión de órganos vecinos), cuando crece en los controles, o cuando presenta complicaciones como sangrado o infección. Antes de operar, la ecografía, la tomografía o la resonancia deben confirmar que se trata de un quiste simple y no de un quiste hidatídico o de una lesión quística de otro tipo.',
        risks: 'Como toda cirugía abdominal, puede haber sangrado, infección, fuga de bilis por la superficie del hígado y los riesgos de la anestesia. El quiste puede volver a formarse con el tiempo, por eso se hacen controles con ecografía.',
        recovery: 'Por laparoscopía, la mayoría de pacientes camina el mismo día, recibe el alta en 24 a 48 horas según su evolución y retoma actividades ligeras en una a dos semanas. El cirujano indica cuándo volver a hacer esfuerzos.',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de quiste simple de hígado en Lima?', a: 'Cuesta desde S/ 5,000 en Clínica Raimondi, S/ 5,500 en Clínica Santa Lucía, S/ 7,800 en Clínica Higuereta y S/ 9,800 en Clínica Del Inca. El presupuesto final se confirma por escrito después de revisar tus imágenes.' },
          { q: '¿Todos los quistes de hígado se operan?', a: 'No. La mayoría de quistes simples son pequeños, no dan síntomas y solo se vigilan. La cirugía se reserva para quistes grandes con síntomas, que crecen o que se complican.' },
          { q: '¿Qué diferencia hay entre un quiste simple y un quiste hidatídico?', a: 'El quiste simple es una cavidad con líquido claro sin causa infecciosa. El quiste hidatídico lo produce un parásito (Echinococcus), requiere tratamiento con medicamentos y una cirugía distinta. Las imágenes y, en algunos casos, análisis de sangre ayudan a diferenciarlos.' },
          { q: '¿El quiste puede volver a aparecer?', a: 'Sí, puede reaparecer, sobre todo si solo se aspira el líquido. El destechamiento laparoscópico reduce esa posibilidad, pero se recomiendan controles con ecografía.' },
          { q: '¿Cuánto tiempo estaré hospitalizado?', a: 'Depende de tu evolución; por laparoscopía suele ser una estancia corta, de uno o dos días. El cirujano te lo confirma en la consulta.' },
        ],
      },
      en: {
        about: 'A simple liver cyst is a thin-walled cavity filled with clear fluid, unrelated to parasites. It is a common finding on ultrasound and, in most people, causes no symptoms and needs no treatment. It is different from a hydatid cyst, caused by a parasite, which has its own management.',
        how: 'When treatment is needed, the usual technique is laparoscopic unroofing (fenestration): the part of the cyst that bulges out of the liver is removed so fluid does not build up again. It is done under general anesthesia through small incisions. Needle aspiration alone is usually temporary, because the cyst tends to refill.',
        when: 'Surgery is considered when the cyst is large and causes symptoms (pain or heaviness in the right upper abdomen, early fullness, pressure on nearby organs), when it grows on follow-up, or when it bleeds or becomes infected. Before surgery, ultrasound, CT or MRI must confirm it is a simple cyst and not a hydatid cyst or another type of cystic lesion.',
        risks: 'As with any abdominal surgery, there may be bleeding, infection, bile leakage from the liver surface and anesthesia risks. The cyst can form again over time, so follow-up ultrasounds are done.',
        recovery: 'With laparoscopy, most patients walk the same day, are discharged within 24 to 48 hours depending on progress and return to light activities in one to two weeks. The surgeon tells you when you can resume strenuous effort.',
        faqs: [
          { q: 'How much does simple liver cyst surgery cost in Peru?', a: 'It costs from S/ 5,000 (about US$ 1,429) at Clínica Raimondi to S/ 9,800 (about US$ 2,800) at Clínica Del Inca. The final quote is confirmed in writing after reviewing your imaging.' },
          { q: 'Do all liver cysts need surgery?', a: 'No. Most simple cysts are small, cause no symptoms and are only monitored. Surgery is reserved for large symptomatic cysts, cysts that grow or cysts with complications.' },
          { q: 'What is the difference between a simple cyst and a hydatid cyst?', a: 'A simple cyst is a clear-fluid cavity with no infectious cause. A hydatid cyst is caused by a parasite (Echinococcus), needs medication and a different operation. Imaging and sometimes blood tests help tell them apart.' },
          { q: 'Can the cyst come back?', a: 'Yes, it can recur, especially if the fluid is only aspirated. Laparoscopic unroofing lowers that chance, but follow-up ultrasounds are recommended.' },
          { q: 'How long will I stay in hospital?', a: 'It depends on your progress; with laparoscopy the stay is usually short, one or two days. The surgeon confirms it at your consultation.' },
        ],
      },
    },
  }),

  // ---------- Bariátrica ----------
  X('bypass-gastrico', 'bariatrica', 'Bypass gástrico', 'Gastric bypass', 'gastric-bypass', 'gastric bypass surgery cost', {
    whatIs: { es: '¿Qué es el bypass gástrico?', en: 'What is gastric bypass?' },
    relGuide: 'bariatrica',
    own: {
      es: {
        about: 'El bypass gástrico (en Y de Roux) es una cirugía bariátrica que crea un estómago pequeño y lo conecta directamente con una parte más baja del intestino delgado. Así se come menos cantidad y se absorbe una parte menor de lo que se ingiere, además de cambios en las hormonas que regulan el apetito y el azúcar en la sangre.',
        how: 'Se realiza por laparoscopía con anestesia general, por cirujanos bariátricos y con equipo 4K. Antes de operar se hace una evaluación completa: exámenes de laboratorio, endoscopía, ecografías, riesgo cardiológico, psicología y nutrición, todos incluidos en el precio de Clínica Higuereta y Clínica Del Inca. El bypass solo se realiza en estas dos clínicas.',
        when: 'Según las guías vigentes, suele considerarse en personas con obesidad severa (IMC de 40 o más) o con IMC de 35 o más y enfermedades asociadas como diabetes tipo 2, hipertensión o apnea del sueño, que no lograron bajar de peso de forma sostenida con otros métodos. Frente a la manga gástrica, el bypass puede preferirse cuando hay reflujo importante o diabetes de difícil control. La indicación la define el equipo bariátrico tras la evaluación.',
        risks: 'Es una cirugía mayor. Puede haber fuga en las uniones, sangrado, trombosis, obstrucción intestinal, úlcera en la unión del estómago con el intestino (más probable si se fuma o se toman antiinflamatorios) y hernia interna. A largo plazo existe riesgo de déficit de hierro, vitamina B12, calcio y otras vitaminas, por lo que se toman suplementos de por vida y se hacen controles. Algunas personas presentan síndrome de dumping (malestar, sudoración o palpitaciones después de comer dulces).',
        recovery: 'La hospitalización incluida es de 1 día, según la evolución. La alimentación avanza por etapas durante varias semanas: líquidos, papillas, blandos y luego sólidos en porciones pequeñas. Muchas personas retoman el trabajo de oficina en dos a tres semanas. El seguimiento con nutrición y los controles médicos son parte del tratamiento.',
        includesAt: 'Clínica Higuereta y Clínica Del Inca',
        includes: 'Todo incluido: exámenes prequirúrgicos, medicamentos, 1 día de hospitalización, alimentación, autosuturas, honorarios de cirujanos bariátricos y anestesiólogo, equipo 4K y controles.',
        excludes: 'Nada adicional en Clínica Higuereta ni en Clínica Del Inca: el precio es todo incluido.',
        faqs: [
          { q: '¿Cuánto cuesta el bypass gástrico en Lima?', a: 'El bypass gástrico cuesta S/ 16,000 en Clínica Higuereta y S/ 20,000 en Clínica Del Inca, en ambos casos con paquete todo incluido (exámenes prequirúrgicos, hospitalización, autosuturas, honorarios y controles).' },
          { q: '¿Por qué el bypass no se ofrece en todas las clínicas de la red?', a: 'Por su complejidad, el bypass gástrico solo se realiza en Clínica Higuereta y Clínica Del Inca, que cuentan con UCI y el equipamiento para cirugía bariátrica.' },
          { q: '¿Qué diferencia hay entre el bypass y la manga gástrica?', a: 'La manga reduce el tamaño del estómago; el bypass además desvía el paso de los alimentos por el intestino. El bypass puede preferirse cuando hay reflujo importante o diabetes de difícil control, pero requiere suplementos de por vida. El equipo bariátrico recomienda la opción según tu caso.' },
          { q: '¿Tendré que tomar vitaminas después del bypass?', a: 'Sí. Después del bypass se necesitan suplementos de vitaminas y minerales de por vida y análisis de control periódicos, porque el intestino absorbe menos algunos nutrientes.' },
          { q: '¿Cuánto peso se pierde con el bypass gástrico?', a: 'La pérdida de peso varía según cada persona, su punto de partida y su adherencia a los cambios de alimentación y actividad. El equipo bariátrico te explica qué es realista esperar en tu caso, porque cada resultado es individual.' },
        ],
      },
      en: {
        about: 'Gastric bypass (Roux-en-Y) is a bariatric operation that creates a small stomach pouch and connects it directly to a lower part of the small intestine. You eat smaller amounts and absorb part of what you eat less, and hormones that regulate appetite and blood sugar also change.',
        how: 'It is done laparoscopically under general anesthesia, by bariatric surgeons with 4K equipment. Before surgery there is a full evaluation: lab tests, endoscopy, ultrasounds, cardiac assessment, psychology and nutrition, all included in the price at Clínica Higuereta and Clínica Del Inca. Gastric bypass is only performed at these two clinics.',
        when: 'Under current guidelines it is usually considered for people with severe obesity (BMI 40 or higher) or BMI 35 or higher with related conditions such as type 2 diabetes, high blood pressure or sleep apnea, who could not lose weight sustainably with other methods. Compared with the gastric sleeve, bypass may be preferred when there is significant reflux or hard-to-control diabetes. The bariatric team decides after the evaluation.',
        risks: 'It is major surgery. Possible complications include leaks at the connections, bleeding, blood clots, bowel obstruction, an ulcer where the stomach joins the intestine (more likely with smoking or anti-inflammatory drugs) and internal hernia. In the long term there is a risk of iron, vitamin B12, calcium and other deficiencies, so lifelong supplements and check-ups are needed. Some people have dumping syndrome (discomfort, sweating or palpitations after sweets).',
        recovery: 'The included hospital stay is 1 day, depending on progress. Eating advances in stages over several weeks: liquids, purées, soft foods and then solids in small portions. Many people return to desk work in two to three weeks. Nutrition follow-up and medical check-ups are part of the treatment.',
        includesAt: 'Clínica Higuereta and Clínica Del Inca',
        includes: 'All-inclusive: pre-surgical tests, medication, 1-day hospital stay, meals, staplers, bariatric surgeon and anesthesiologist fees, 4K equipment and follow-up visits.',
        excludes: 'Nothing extra at Clínica Higuereta or Clínica Del Inca: the price is all-inclusive.',
        faqs: [
          { q: 'How much does gastric bypass cost in Peru?', a: 'Gastric bypass costs S/ 16,000 (about US$ 4,571) at Clínica Higuereta and S/ 20,000 (about US$ 5,714) at Clínica Del Inca, both as all-inclusive packages (pre-surgical tests, hospital stay, staplers, fees and follow-up).' },
          { q: 'Why is gastric bypass not offered at every clinic in the network?', a: 'Because of its complexity, gastric bypass is only performed at Clínica Higuereta and Clínica Del Inca, which have an ICU and bariatric surgery equipment.' },
          { q: 'What is the difference between gastric bypass and gastric sleeve?', a: 'The sleeve reduces the size of the stomach; bypass also reroutes food through the intestine. Bypass may be preferred with significant reflux or hard-to-control diabetes, but requires lifelong supplements. The bariatric team recommends the option for your case.' },
          { q: 'Will I need vitamins after gastric bypass?', a: 'Yes. After bypass you need lifelong vitamin and mineral supplements and regular blood tests, because the intestine absorbs some nutrients less.' },
          { q: 'How long should I stay in Peru for gastric bypass?', a: 'It depends on your recovery; the specialist states the recommended stay in your written quote, including the pre-operative evaluation and the first post-operative check.' },
        ],
      },
    },
  }),

  // ---------- Gastroenterología ----------
  X('cpre-con-spyglass', 'gastroenterologia', 'CPRE con SpyGlass', 'ERCP with SpyGlass cholangioscopy', 'ercp-spyglass', 'spyglass cholangioscopy cost', {
    whatIs: { es: '¿Qué es la CPRE con SpyGlass?', en: 'What is ERCP with SpyGlass?' },
    shortEn: 'ERCP with SpyGlass', relGuide: 'cpre',
    own: {
      es: {
        about: 'La CPRE con SpyGlass combina la colangiopancreatografía retrógrada endoscópica con una colangioscopía digital: una cámara muy delgada que entra por el endoscopio hasta el interior de la vía biliar. Permite ver directamente los conductos, fragmentar cálculos grandes con láser y tomar biopsias dirigidas de zonas estrechas.',
        how: 'Se realiza con sedación o anestesia, a través de la boca, sin incisiones. El especialista llega al duodeno con el endoscopio, introduce el sistema SpyGlass en el conducto biliar y, si hay cálculos difíciles, los rompe con láser para extraerlos. En Clínica Santa Lucía el precio es todo incluido: exámenes preoperatorios, catéter SpyGlass, láser, anestesiólogo, medicamentos y 1 día de hospitalización.',
        when: 'Se indica sobre todo cuando hay cálculos grandes o impactados en el colédoco que no se pudieron retirar con una CPRE convencional, y para estudiar estrechamientos de la vía biliar de causa no aclarada mediante visión directa y biopsia. La indicación la define el gastroenterólogo con tus imágenes (ecografía, colangiorresonancia o tomografía) y tus análisis.',
        risks: 'Comparte los riesgos de la CPRE: pancreatitis, sangrado, infección de la vía biliar (colangitis) y, con menor frecuencia, perforación, además de los riesgos de la sedación. Por eso se realiza con monitoreo, antibióticos cuando corresponde y una noche de observación.',
        recovery: 'La mayoría de pacientes recibe el alta al día siguiente y retoma una dieta normal de forma progresiva. Debes acudir a emergencia si presentas dolor abdominal intenso, fiebre, vómitos persistentes o deposiciones negras después del procedimiento.',
        includes: 'Todo incluido en Clínica Santa Lucía: 1 día de hospitalización, catéter SpyGlass, láser, anestesiólogo, medicamentos y exámenes preoperatorios.',
        excludes: 'Nada adicional en Clínica Santa Lucía. En Clínica Raimondi la cirugía cuesta S/ 500 menos, pero los exámenes preoperatorios se pagan aparte en la clínica.',
        faqs: [
          { q: '¿Cuánto cuesta la CPRE con SpyGlass en Lima?', a: 'En Clínica Santa Lucía cuesta S/ 13,500 con paquete todo incluido (exámenes preoperatorios, catéter SpyGlass, láser, anestesiólogo, medicamentos y 1 día de hospitalización). En Clínica Higuereta cuesta S/ 15,800 y en Clínica Del Inca S/ 17,800, también con exámenes preoperatorios incluidos.' },
          { q: '¿Qué diferencia hay entre la CPRE convencional y la CPRE con SpyGlass?', a: 'La CPRE convencional trabaja con rayos X y extrae los cálculos con balones o canastillas. Con SpyGlass, además, una cámara entra en la vía biliar para ver los conductos, fragmentar con láser cálculos que no salen de otra forma y tomar biopsias dirigidas.' },
          { q: '¿Cuándo se necesita SpyGlass?', a: 'Sobre todo cuando hay cálculos grandes o impactados que no se pudieron extraer con CPRE convencional, o cuando hay un estrechamiento de la vía biliar que necesita verse de cerca y biopsiarse.' },
          { q: '¿La CPRE con SpyGlass requiere cortes?', a: 'No. Se realiza por vía endoscópica, a través de la boca, con sedación o anestesia, sin incisiones en la piel.' },
          { q: '¿Cuánto tiempo me quedo en la clínica?', a: 'El paquete incluye 1 día de hospitalización para observarte después del procedimiento. Si tu evolución lo requiere, el especialista puede indicar más tiempo.' },
        ],
      },
      en: {
        about: 'ERCP with SpyGlass combines endoscopic retrograde cholangiopancreatography with digital cholangioscopy: a very thin camera passed through the endoscope into the bile duct. It allows direct viewing of the ducts, laser fragmentation of large stones and targeted biopsies of narrowed areas.',
        how: 'It is done under sedation or anesthesia, through the mouth, with no incisions. The specialist reaches the duodenum with the endoscope, inserts the SpyGlass system into the bile duct and, if there are difficult stones, breaks them with a laser to remove them. At Clínica Santa Lucía the price is all-inclusive: pre-operative tests, SpyGlass catheter, laser, anesthesiologist, medication and a 1-day hospital stay.',
        when: 'It is mainly used for large or impacted bile duct stones that could not be removed with standard ERCP, and to investigate bile duct strictures of unclear cause with direct vision and biopsy. The gastroenterologist decides based on your imaging (ultrasound, MRCP or CT) and blood tests.',
        risks: 'It shares the risks of ERCP: pancreatitis, bleeding, bile duct infection (cholangitis) and, less often, perforation, plus sedation risks. That is why it is done with monitoring, antibiotics when appropriate and an overnight stay.',
        recovery: 'Most patients are discharged the next day and gradually return to a normal diet. Go to the emergency room if you have severe abdominal pain, fever, persistent vomiting or black stools after the procedure.',
        includes: 'All-inclusive at Clínica Santa Lucía: 1-day hospital stay, SpyGlass catheter, laser, anesthesiologist, medication and pre-operative tests.',
        excludes: 'Nothing extra at Clínica Santa Lucía. At Clínica Raimondi the procedure costs S/ 500 less, but pre-operative tests are paid separately at the clinic.',
        faqs: [
          { q: 'How much does ERCP with SpyGlass cost in Peru?', a: 'At Clínica Santa Lucía it costs S/ 13,500 (about US$ 3,857) as an all-inclusive package (pre-operative tests, SpyGlass catheter, laser, anesthesiologist, medication and a 1-day stay). At Clínica Higuereta it costs S/ 15,800 and at Clínica Del Inca S/ 17,800, also with pre-operative tests included.' },
          { q: 'What is the difference between standard ERCP and ERCP with SpyGlass?', a: 'Standard ERCP works with X-rays and removes stones with balloons or baskets. SpyGlass adds a camera inside the bile duct to see the ducts, laser-fragment stones that cannot be removed otherwise and take targeted biopsies.' },
          { q: 'When is SpyGlass needed?', a: 'Mainly for large or impacted stones that could not be removed with standard ERCP, or for a bile duct stricture that needs to be seen up close and biopsied.' },
          { q: 'Does ERCP with SpyGlass require incisions?', a: 'No. It is an endoscopic procedure through the mouth, under sedation or anesthesia, with no skin incisions.' },
          { q: 'How long will I stay at the clinic?', a: 'The package includes a 1-day hospital stay for observation after the procedure. If needed, the specialist may recommend a longer stay.' },
        ],
      },
    },
  }),

  // ---------- Urología ----------
  X('circuncision', 'urologia', 'Circuncisión', 'Circumcision', 'circumcision', 'adult circumcision cost', {
    whatIs: { es: '¿Qué es la circuncisión?', en: 'What is circumcision?' },
    relPosts: [
      'circuncision-en-adultos-guia-completa-de-costos-beneficios-y-cuidados', 'para-que-sirve-la-circuncision-y-que-beneficios-tiene-este-procedimiento',
      'es-buena-o-necesaria-la-circuncision-beneficios-riesgos-y-recomendaciones-medicas', 'a-que-edad-se-hace-la-circuncision-recomendaciones-medicas-segun-cada-etapa',
    ],
    own: {
      es: {
        about: 'La circuncisión es la cirugía que retira el prepucio, la piel que cubre el glande. En adultos se indica sobre todo por fimosis (prepucio estrecho que no deja descubrir el glande) o por infecciones e inflamaciones repetidas, y también puede hacerse por motivos personales o religiosos.',
        how: 'Es una cirugía ambulatoria: se realiza en sala de operaciones con anestesia y el paciente vuelve a casa el mismo día. El urólogo retira el prepucio y cierra la piel con puntos que se reabsorben solos. El procedimiento suele durar menos de una hora.',
        when: 'Puede ser candidato el adulto o adolescente con fimosis que no mejora con cremas, parafimosis (prepucio que queda atrapado detrás del glande), balanitis o balanopostitis repetidas, o lesiones del prepucio que el urólogo recomienda retirar. En niños pequeños, una fimosis leve puede ser normal y resolverse con el crecimiento: la indicación la define el especialista.',
        risks: 'Los riesgos más frecuentes son sangrado, hematoma, infección de la herida, dolor e hinchazón durante los primeros días. Con menor frecuencia puede haber un resultado estético que requiera retoque o cambios en la sensibilidad. Las complicaciones graves son poco frecuentes cuando la realiza un urólogo.',
        recovery: 'Se recomienda ropa interior ajustada, higiene suave y analgésicos según indicación. Muchas personas retoman el trabajo de oficina en pocos días. Las relaciones sexuales y la masturbación se evitan hasta que la herida cicatrice y el urólogo lo autorice, lo que suele tomar varias semanas.',
        includes: 'Material y medicación en sala, honorarios del urólogo y del anestesiólogo, y controles.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta la circuncisión en Lima?', a: 'La circuncisión en adultos cuesta desde S/ 2,500 en Clínica Raimondi, S/ 3,000 en Clínica Santa Lucía y en la Clínica Urológica, S/ 5,300 en Clínica Higuereta y S/ 7,300 en Clínica Del Inca.' },
          { q: '¿La circuncisión requiere hospitalización?', a: 'No. Es una cirugía ambulatoria: entras y sales de la clínica el mismo día.' },
          { q: '¿Cuándo puedo volver a tener relaciones sexuales?', a: 'Cuando la herida haya cicatrizado y el urólogo lo autorice. Suele tomar varias semanas; adelantarlo aumenta el riesgo de sangrado o de que se abran los puntos.' },
          { q: '¿Se puede tratar la fimosis sin cirugía?', a: 'En algunos casos, sobre todo en niños o fimosis leves, se usan cremas con corticoide indicadas por el médico. Si no hay mejoría o hay infecciones repetidas, el urólogo puede recomendar la circuncisión.' },
          { q: '¿La circuncisión afecta la erección?', a: 'No debería afectar la capacidad de erección. Algunas personas notan cambios en la sensibilidad del glande, que el urólogo te explica en la consulta.' },
        ],
      },
      en: {
        about: 'Circumcision is surgery to remove the foreskin, the skin that covers the head of the penis. In adults it is mainly done for phimosis (a tight foreskin that cannot be pulled back) or repeated infections and inflammation, and it can also be done for personal or religious reasons.',
        how: 'It is an outpatient operation: it is done in an operating room under anesthesia and you go home the same day. The urologist removes the foreskin and closes the skin with absorbable stitches. The procedure usually takes less than an hour.',
        when: 'You may be a candidate if you have phimosis that does not improve with creams, paraphimosis (a foreskin that gets trapped behind the head of the penis), repeated balanitis or balanoposthitis, or foreskin lesions the urologist recommends removing. In young children mild phimosis can be normal and resolve with growth: the specialist decides.',
        risks: 'The most common risks are bleeding, bruising, wound infection, pain and swelling in the first days. Less often the cosmetic result may need a touch-up, or sensitivity may change. Serious complications are uncommon when performed by a urologist.',
        recovery: 'Snug underwear, gentle hygiene and painkillers as prescribed are recommended. Many people return to desk work within a few days. Sex and masturbation are avoided until the wound heals and the urologist clears you, which usually takes several weeks.',
        includes: 'Operating room materials and medication, urologist and anesthesiologist fees, and follow-up visits.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk assessment S/ 100; chest X-ray S/ 70; stockings S/ 100.',
        faqs: [
          { q: 'How much does adult circumcision cost in Peru?', a: 'Adult circumcision costs from S/ 2,500 (about US$ 714) at Clínica Raimondi to S/ 7,300 (about US$ 2,086) at Clínica Del Inca, with Clínica Santa Lucía at S/ 3,000.' },
          { q: 'Does circumcision require a hospital stay?', a: 'No. It is an outpatient operation: you arrive and leave the clinic the same day.' },
          { q: 'When can I have sex again?', a: 'Once the wound has healed and the urologist clears you. It usually takes several weeks; resuming earlier raises the risk of bleeding or stitches opening.' },
          { q: 'Can phimosis be treated without surgery?', a: 'In some cases, especially in children or mild phimosis, steroid creams prescribed by a doctor are used. If there is no improvement or infections keep coming back, the urologist may recommend circumcision.' },
          { q: 'How long should I stay in Lima?', a: 'Because it is outpatient surgery, a short stay is often enough to include the procedure and the first check-up. The urologist confirms the recommended stay in your quote.' },
        ],
      },
    },
  }),
  X('orquiectomia', 'urologia', 'Orquiectomía', 'Orchiectomy', 'orchiectomy', 'orchiectomy cost', {
    whatIs: { es: '¿Qué es la orquiectomía?', en: 'What is an orchiectomy?' },
    own: {
      es: {
        about: 'La orquiectomía es la cirugía para extirpar uno o ambos testículos. Puede ser unilateral (un testículo) o bilateral (ambos), y la vía de acceso depende del motivo: por el escroto o por la ingle (vía inguinal), que es la que se usa cuando se sospecha un tumor testicular.',
        how: 'Se realiza en sala de operaciones con anestesia, por un urólogo. Si se sospecha cáncer de testículo, el testículo se retira por una incisión en la ingle y se envía a estudio anatomopatológico. En algunos casos puede colocarse una prótesis testicular en la misma cirugía o más adelante; esto se conversa en la consulta.',
        when: 'Se indica ante sospecha o diagnóstico de cáncer de testículo, torsión testicular con testículo no viable, traumatismo grave, infección o absceso que no responde al tratamiento, atrofia dolorosa y, en forma bilateral, como tratamiento hormonal de algunos casos de cáncer de próstata avanzado. La indicación la define el urólogo con el examen físico, la ecografía y los análisis.',
        risks: 'Puede haber sangrado o hematoma en el escroto, infección, dolor e hinchazón. Si se retira un solo testículo y el otro es sano, la producción de hormonas y la fertilidad suelen mantenerse. Si se retiran ambos, disminuye la testosterona y pueden aparecer sofocos, menos deseo sexual o cambios en el ánimo, que el especialista ayuda a manejar. Si deseas tener hijos, consulta antes sobre la conservación de semen.',
        recovery: 'Muchas personas retoman actividades ligeras en pocos días. Se recomienda suspensorio o ropa interior ajustada, frío local según indicación y evitar esfuerzos hasta el control. Si la cirugía fue por un tumor, el urólogo explica los siguientes pasos según el resultado del estudio.',
        faqs: [
          { q: '¿Cuánto cuesta la orquiectomía en Lima?', a: 'La orquiectomía cuesta desde S/ 4,000 en Clínica Raimondi, S/ 4,500 en Clínica Santa Lucía y en la Clínica Urológica, S/ 6,800 en Clínica Higuereta y S/ 8,800 en Clínica Del Inca. El presupuesto final se confirma por escrito tras la evaluación.' },
          { q: '¿Se puede vivir con un solo testículo?', a: 'Sí. Si el otro testículo es sano, normalmente mantiene la producción de testosterona y de espermatozoides.' },
          { q: '¿Me pueden poner una prótesis testicular?', a: 'En muchos casos es posible colocar una prótesis por motivos estéticos, en la misma cirugía o después. El urólogo te indica si es adecuado en tu caso y su costo.' },
          { q: '¿La orquiectomía afecta la erección?', a: 'Si se retira un solo testículo, no suele afectarla. La orquiectomía bilateral disminuye la testosterona y puede reducir el deseo sexual y la erección.' },
          { q: '¿Qué pasa si la cirugía es por un tumor?', a: 'El testículo se envía a estudio anatomopatológico. Con ese resultado, el urólogo y, si corresponde, el oncólogo definen si se necesitan controles u otros tratamientos.' },
        ],
      },
      en: {
        about: 'Orchiectomy is surgery to remove one or both testicles. It can be unilateral (one testicle) or bilateral (both), and the approach depends on the reason: through the scrotum or through the groin (inguinal approach), which is used when a testicular tumor is suspected.',
        how: 'It is done in an operating room under anesthesia by a urologist. If testicular cancer is suspected, the testicle is removed through an incision in the groin and sent for pathology. A testicular prosthesis can sometimes be placed during the same operation or later; this is discussed at the consultation.',
        when: 'It is indicated for suspected or confirmed testicular cancer, testicular torsion with a non-viable testicle, severe trauma, infection or abscess that does not respond to treatment, painful atrophy and, bilaterally, as hormonal treatment for some cases of advanced prostate cancer. The urologist decides based on examination, ultrasound and blood tests.',
        risks: 'There may be bleeding or bruising in the scrotum, infection, pain and swelling. If only one testicle is removed and the other is healthy, hormone production and fertility are usually preserved. If both are removed, testosterone falls and hot flashes, lower sex drive or mood changes may appear, which the specialist helps manage. If you want children, ask about sperm banking beforehand.',
        recovery: 'Many people return to light activities within a few days. Scrotal support or snug underwear, cold packs as directed and avoiding strenuous effort until the check-up are recommended. If surgery was for a tumor, the urologist explains next steps based on the pathology result.',
        faqs: [
          { q: 'How much does orchiectomy cost in Peru?', a: 'Orchiectomy costs from S/ 4,000 (about US$ 1,143) at Clínica Raimondi to S/ 8,800 (about US$ 2,514) at Clínica Del Inca. The final quote is confirmed in writing after the evaluation.' },
          { q: 'Can you live with one testicle?', a: 'Yes. If the other testicle is healthy, it normally keeps producing testosterone and sperm.' },
          { q: 'Can I get a testicular prosthesis?', a: 'In many cases a prosthesis can be placed for cosmetic reasons, during the same operation or later. The urologist tells you whether it suits your case and what it costs.' },
          { q: 'Does orchiectomy affect erections?', a: 'Removing one testicle does not usually affect them. Bilateral orchiectomy lowers testosterone and can reduce sex drive and erections.' },
          { q: 'What happens if surgery is for a tumor?', a: 'The testicle is sent for pathology. With that result, the urologist and, if needed, an oncologist decide whether follow-up or other treatments are required.' },
        ],
      },
    },
  }),

  // ---------- Ginecología ----------
  X('cirugia-de-quiste-de-ovario', 'ginecologia', 'Cirugía de quiste de ovario', 'Ovarian cyst surgery', 'ovarian-cyst-surgery', 'ovarian cyst removal cost', {
    relPosts: ['que-son-los-quistes-en-los-ovarios', 'cuanto-dura-una-operacion-de-quiste-de-ovario'],
    own: {
      es: {
        about: 'La cirugía de quiste de ovario retira un quiste del ovario. Siempre que es posible se hace una quistectomía, que extrae el quiste y conserva el ovario; si el ovario está muy comprometido, puede ser necesario retirarlo (ooforectomía). Muchos quistes funcionales desaparecen solos en pocos ciclos y no necesitan cirugía.',
        how: 'Hay dos técnicas: laparoscópica, con pequeñas incisiones y cámara, y convencional (abierta), con una incisión en el abdomen bajo, que se usa en quistes muy grandes o en algunos casos complejos. Ambas se hacen con anestesia e incluyen 1 día de hospitalización. El ginecólogo elige la técnica según el tamaño, el tipo de quiste y tus antecedentes.',
        when: 'Se considera la cirugía cuando el quiste persiste en ecografías de control, es grande, causa dolor o presión, tiene características que requieren estudio (partes sólidas, tabiques gruesos, marcadores alterados), o en quistes como el endometrioma o el dermoide que no desaparecen solos. La torsión de ovario es una urgencia y se opera sin demora.',
        risks: 'Los riesgos incluyen sangrado, infección, lesión de órganos vecinos (intestino, vejiga) y los de la anestesia. El quiste puede volver a aparecer, en especial los endometriomas. Retirar un quiste puede disminuir la reserva ovárica, algo que se conversa si deseas tener hijos.',
        recovery: 'Por laparoscopía, muchas mujeres retoman actividades ligeras en una a dos semanas; por técnica convencional la recuperación es más lenta, de varias semanas. Se evitan esfuerzos y relaciones sexuales hasta el control. El resultado del estudio del quiste se revisa en la consulta.',
        includes: 'Medicamentos, 1 día de hospitalización, alimentación, habitación compartida, honorarios del ginecólogo y del anestesiólogo, cuidados postoperatorios y kit de obsequio.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; CA 125 S/ 125; ecografía transvaginal S/ 120; CEA S/ 160; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de quiste de ovario en Lima?', a: 'Por técnica convencional cuesta desde S/ 4,500 en Clínica Raimondi y S/ 5,000 en Clínica Santa Lucía; por laparoscopía, S/ 6,500 en Raimondi y S/ 7,000 en Santa Lucía. En Clínica Higuereta va de S/ 7,300 a S/ 9,300 y en Clínica Del Inca de S/ 9,300 a S/ 11,300, con exámenes preoperatorios incluidos.' },
          { q: '¿Todos los quistes de ovario se operan?', a: 'No. Los quistes funcionales, los más frecuentes, suelen desaparecer solos en uno a tres ciclos. Se operan los que persisten, crecen, dan síntomas o tienen características que deben estudiarse.' },
          { q: '¿Es mejor la cirugía laparoscópica o la convencional?', a: 'La laparoscopía usa incisiones pequeñas y suele permitir una recuperación más corta. La convencional se reserva para quistes muy grandes o casos complejos. El ginecólogo indica la mejor opción para tu caso.' },
          { q: '¿Puedo quedar embarazada después de la cirugía?', a: 'En la mayoría de casos sí, sobre todo cuando se conserva el ovario. Si deseas tener hijos, coméntalo antes para que el plan quirúrgico proteja al máximo tu reserva ovárica.' },
          { q: '¿Qué exámenes necesito antes de operarme?', a: 'Normalmente ecografía transvaginal, marcadores como CA 125 y CEA, examen preoperatorio, riesgo cardiológico y radiografía de tórax. El ginecólogo puede pedir otros según tu caso.' },
        ],
      },
      en: {
        about: 'Ovarian cyst surgery removes a cyst from the ovary. Whenever possible a cystectomy is done, which removes the cyst and preserves the ovary; if the ovary is badly affected, it may need to be removed (oophorectomy). Many functional cysts disappear on their own within a few cycles and need no surgery.',
        how: 'There are two techniques: laparoscopic, with small incisions and a camera, and conventional (open), with an incision in the lower abdomen, used for very large cysts or some complex cases. Both are done under anesthesia and include a 1-day hospital stay. The gynecologist chooses the technique based on the size and type of cyst and your history.',
        when: 'Surgery is considered when the cyst persists on follow-up ultrasounds, is large, causes pain or pressure, has features that need investigation (solid parts, thick septa, abnormal markers), or for cysts such as endometriomas or dermoids that do not resolve on their own. Ovarian torsion is an emergency and is operated without delay.',
        risks: 'Risks include bleeding, infection, injury to nearby organs (bowel, bladder) and anesthesia risks. The cyst can come back, especially endometriomas. Removing a cyst may reduce ovarian reserve, which is discussed if you want children.',
        recovery: 'With laparoscopy, many women return to light activities in one to two weeks; with open surgery recovery is slower, several weeks. Strenuous effort and sex are avoided until the check-up. The cyst pathology result is reviewed at the consultation.',
        includes: 'Medication, 1-day hospital stay, meals, shared room, gynecologist and anesthesiologist fees, post-operative care and a welcome kit.',
        excludes: 'Consultation S/ 50; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70; CA 125 S/ 125; transvaginal ultrasound S/ 120; CEA S/ 160; stockings S/ 100.',
        faqs: [
          { q: 'How much does ovarian cyst surgery cost in Peru?', a: 'Open surgery costs from S/ 4,500 (about US$ 1,286) at Clínica Raimondi; laparoscopic surgery from S/ 6,500 (about US$ 1,857). At Clínica Del Inca it ranges from S/ 9,300 to S/ 11,300, with pre-operative tests included.' },
          { q: 'Do all ovarian cysts need surgery?', a: 'No. Functional cysts, the most common type, usually go away within one to three cycles. Cysts that persist, grow, cause symptoms or have features that need investigation are operated.' },
          { q: 'Is laparoscopic or open surgery better?', a: 'Laparoscopy uses small incisions and usually allows a shorter recovery. Open surgery is reserved for very large cysts or complex cases. The gynecologist recommends the best option for you.' },
          { q: 'Can I get pregnant after surgery?', a: 'In most cases yes, especially when the ovary is preserved. If you want children, say so beforehand so the surgical plan protects your ovarian reserve as much as possible.' },
          { q: 'Which tests do I need before surgery?', a: 'Usually a transvaginal ultrasound, markers such as CA 125 and CEA, a pre-operative test, cardiac assessment and chest X-ray. The gynecologist may request others for your case.' },
        ],
      },
    },
  }),

  // ---------- Traumatología ----------
  X('cirugia-de-ligamento-cruzado', 'traumatologia', 'Cirugía de ligamento cruzado', 'ACL reconstruction surgery', 'acl-reconstruction', 'acl surgery cost', {
    whatIs: { es: '¿Qué es la cirugía de ligamento cruzado?', en: 'What is ACL reconstruction?' },
    shortEs: 'Ligamento cruzado', shortEn: 'ACL reconstruction', relGuide: 'artroscopia',
    own: {
      es: {
        about: 'La cirugía de ligamento cruzado reconstruye el ligamento cruzado anterior (LCA) de la rodilla cuando está roto. Como este ligamento no cicatriza bien por sí solo, se reemplaza con un injerto, por lo general de tendones del propio paciente (isquiotibiales, tendón rotuliano o cuádriceps).',
        how: 'Se realiza por artroscopía, con pequeñas incisiones y una cámara, con anestesia. El traumatólogo prepara el injerto, lo pasa por túneles en el fémur y la tibia y lo fija con implantes. En la misma cirugía se pueden tratar lesiones asociadas del menisco o del cartílago. El tipo de injerto y de fijación se confirma en la consulta.',
        when: 'Suele indicarse en personas con rotura del LCA confirmada por resonancia que tienen inestabilidad (la rodilla "se va" o falla al girar), que practican deportes con saltos o cambios de dirección, que tienen trabajos físicos exigentes o lesiones asociadas del menisco. Algunas personas poco activas pueden manejarse con fisioterapia; el traumatólogo define la indicación.',
        risks: 'Los riesgos incluyen infección, sangrado, trombosis venosa, rigidez de la rodilla, dolor en la zona de donde se tomó el injerto, adormecimiento alrededor de la incisión y falla o nueva rotura del injerto. La rehabilitación constante reduce varios de estos riesgos.',
        recovery: 'La rehabilitación empieza en los primeros días con fisioterapia. Se usan muletas durante algunas semanas, según la indicación. Muchas personas retoman el trabajo de oficina en dos a tres semanas; volver a deportes con giros y saltos suele tomar varios meses, habitualmente de 9 a 12, según la evolución y la evaluación del especialista.',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de ligamento cruzado en Lima?', a: 'La reconstrucción del ligamento cruzado cuesta desde S/ 7,000 en Clínica Raimondi, S/ 7,500 en Clínica Santa Lucía y en la Clínica Traumatológica, S/ 9,800 en Clínica Higuereta y S/ 11,800 en Clínica Del Inca. El presupuesto final se confirma por escrito tras la evaluación y la resonancia.' },
          { q: '¿Siempre hay que operar una rotura de ligamento cruzado?', a: 'No siempre. En personas con poca actividad física y sin inestabilidad, la fisioterapia puede ser suficiente. Se recomienda la cirugía si la rodilla falla, si practicas deportes de giro o salto, o si hay lesión de menisco asociada.' },
          { q: '¿De dónde sale el injerto?', a: 'Lo más frecuente es usar tendones del propio paciente: isquiotibiales (parte posterior del muslo), tendón rotuliano o tendón del cuádriceps. El traumatólogo elige según tu edad, deporte y anatomía.' },
          { q: '¿Cuándo puedo volver a hacer deporte?', a: 'El regreso a deportes con giros y saltos suele tomar varios meses, habitualmente de 9 a 12, y depende de superar las pruebas de fuerza y estabilidad que indica el especialista.' },
          { q: '¿La cirugía de ligamento cruzado es por artroscopía?', a: 'Sí. Se realiza por artroscopía, con pequeñas incisiones y una cámara, lo que permite tratar en el mismo tiempo lesiones de menisco o cartílago.' },
        ],
      },
      en: {
        about: 'ACL surgery reconstructs the torn anterior cruciate ligament of the knee. Because this ligament does not heal well on its own, it is replaced with a graft, usually from your own tendons (hamstrings, patellar tendon or quadriceps).',
        how: 'It is done arthroscopically, through small incisions with a camera, under anesthesia. The orthopedic surgeon prepares the graft, passes it through tunnels in the femur and tibia and fixes it with implants. Associated meniscus or cartilage injuries can be treated in the same operation. The type of graft and fixation is confirmed at the consultation.',
        when: 'It is usually recommended for people with an ACL tear confirmed by MRI who have instability (the knee "gives way" when turning), who play sports with jumping or pivoting, who have physically demanding jobs or who have associated meniscus injuries. Some less active people can be managed with physical therapy; the orthopedic surgeon decides.',
        risks: 'Risks include infection, bleeding, blood clots, knee stiffness, pain where the graft was taken, numbness around the incision and graft failure or re-tear. Consistent rehabilitation lowers several of these risks.',
        recovery: 'Rehabilitation starts in the first days with physical therapy. Crutches are used for a few weeks as directed. Many people return to desk work in two to three weeks; returning to pivoting and jumping sports usually takes several months, typically 9 to 12, depending on progress and the specialist’s assessment.',
        faqs: [
          { q: 'How much does ACL reconstruction cost in Peru?', a: 'ACL reconstruction costs from S/ 7,000 (about US$ 2,000) at Clínica Raimondi to S/ 11,800 (about US$ 3,371) at Clínica Del Inca. The final quote is confirmed in writing after the evaluation and MRI.' },
          { q: 'Does every ACL tear need surgery?', a: 'Not always. In people with low physical activity and no instability, physical therapy can be enough. Surgery is recommended if the knee gives way, if you play pivoting or jumping sports, or if there is an associated meniscus tear.' },
          { q: 'Where does the graft come from?', a: 'Most often your own tendons are used: hamstrings (back of the thigh), patellar tendon or quadriceps tendon. The surgeon chooses based on your age, sport and anatomy.' },
          { q: 'When can I return to sports?', a: 'Returning to pivoting and jumping sports usually takes several months, typically 9 to 12, and depends on passing the strength and stability tests set by the specialist.' },
          { q: 'How long should I stay in Peru after ACL surgery?', a: 'The specialist states the recommended stay in your quote; it usually covers the surgery, the first days of rehabilitation and the first check-up, after which therapy can continue at home.' },
        ],
      },
    },
  }),
  X('cirugia-de-dedo-en-gatillo', 'traumatologia', 'Cirugía de dedo en gatillo', 'Trigger finger surgery', 'trigger-finger-surgery', 'trigger finger surgery cost', {
    relGuide: 'tunel-carpiano',
    own: {
      es: {
        about: 'El dedo en gatillo es una inflamación de la vaina del tendón flexor que hace que el dedo se trabe o "salte" al doblarlo o estirarlo, a veces con dolor en la palma. La cirugía libera la polea que comprime el tendón para que vuelva a deslizarse con normalidad.',
        how: 'Es una cirugía ambulatoria con anestesia local: se hace una pequeña incisión en la palma, a la altura de la base del dedo, y se abre la polea A1. El procedimiento es corto y vuelves a casa el mismo día. El precio corresponde a un dedo; si se operan varios dedos en la misma cirugía, cada dedo adicional cuesta S/ 1,000 más.',
        when: 'Se recomienda cuando el dedo sigue trabándose o doliendo pese a reposo, férula, medicamentos o infiltraciones con corticoide, cuando el dedo queda bloqueado en flexión, o cuando los síntomas interfieren con el trabajo o las actividades diarias. Es más frecuente en personas con diabetes o artritis reumatoide.',
        risks: 'Puede haber infección, dolor o sensibilidad en la cicatriz, rigidez transitoria, hinchazón y, con poca frecuencia, lesión de un nervio del dedo o que los síntomas reaparezcan.',
        recovery: 'Se pueden mover los dedos desde el primer día para evitar rigidez. Los puntos se retiran en el control, alrededor de las dos semanas. Muchas personas retoman tareas ligeras pronto; el agarre fuerte y cargar peso se evitan hasta que el especialista lo autorice.',
        includes: 'Medicamentos, honorarios del cirujano y del anestesiólogo, cuidados, monitoreo y kit.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70.',
        extra: 'Precio por un dedo. Cada dedo adicional en la misma cirugía: S/ 1,000 más (Raimondi y Santa Lucía).',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de dedo en gatillo en Lima?', a: 'Por un dedo cuesta desde S/ 3,000 en Clínica Raimondi, S/ 3,500 en Clínica Santa Lucía y en la Clínica Traumatológica, S/ 5,800 en Clínica Higuereta y S/ 7,800 en Clínica Del Inca. Cada dedo adicional en la misma cirugía cuesta S/ 1,000 más.' },
          { q: '¿La cirugía de dedo en gatillo es con anestesia general?', a: 'No suele serlo. Se realiza con anestesia local y es ambulatoria: vuelves a casa el mismo día.' },
          { q: '¿Hay tratamiento sin cirugía?', a: 'Sí. En etapas iniciales se usan reposo, férula, antiinflamatorios e infiltraciones con corticoide. Si el dedo sigue trabándose, la cirugía es una opción.' },
          { q: '¿Se pueden operar varios dedos a la vez?', a: 'Sí. Si varios dedos están afectados, pueden operarse en la misma cirugía; cada dedo adicional cuesta S/ 1,000 más.' },
          { q: '¿Cuándo puedo volver a usar la mano?', a: 'Puedes mover los dedos desde el primer día. Las tareas ligeras se retoman pronto y el esfuerzo con la mano, cuando lo indique el especialista, por lo general tras el retiro de puntos.' },
        ],
      },
      en: {
        about: 'Trigger finger is inflammation of the flexor tendon sheath that makes a finger catch or "snap" when bending or straightening it, sometimes with pain in the palm. Surgery releases the pulley that squeezes the tendon so it can glide normally again.',
        how: 'It is outpatient surgery under local anesthesia: a small incision is made in the palm at the base of the finger and the A1 pulley is opened. The procedure is short and you go home the same day. The price is for one finger; if several fingers are treated in the same operation, each additional finger costs S/ 1,000 more.',
        when: 'It is recommended when the finger keeps catching or hurting despite rest, splinting, medication or steroid injections, when the finger locks in a bent position, or when symptoms interfere with work or daily activities. It is more common in people with diabetes or rheumatoid arthritis.',
        risks: 'There may be infection, pain or tenderness in the scar, temporary stiffness, swelling and, uncommonly, injury to a finger nerve or return of symptoms.',
        recovery: 'You can move your fingers from day one to prevent stiffness. Stitches are removed at the check-up, around two weeks. Many people return to light tasks soon; strong gripping and lifting are avoided until the specialist clears you.',
        includes: 'Medication, surgeon and anesthesiologist fees, care, monitoring and a kit.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70.',
        extra: 'Price for one finger. Each additional finger in the same operation: S/ 1,000 more (Raimondi and Santa Lucía).',
        faqs: [
          { q: 'How much does trigger finger surgery cost in Peru?', a: 'For one finger it costs from S/ 3,000 (about US$ 857) at Clínica Raimondi to S/ 7,800 (about US$ 2,229) at Clínica Del Inca. Each additional finger in the same operation costs S/ 1,000 more.' },
          { q: 'Is trigger finger surgery done under general anesthesia?', a: 'Usually not. It is done under local anesthesia as outpatient surgery: you go home the same day.' },
          { q: 'Is there treatment without surgery?', a: 'Yes. In early stages rest, splinting, anti-inflammatories and steroid injections are used. If the finger keeps catching, surgery is an option.' },
          { q: 'Can several fingers be operated at once?', a: 'Yes. If several fingers are affected they can be treated in the same operation; each additional finger costs S/ 1,000 more.' },
          { q: 'When can I use my hand again?', a: 'You can move your fingers from day one. Light tasks resume soon and effort with the hand when the specialist says so, usually after the stitches are removed.' },
        ],
      },
    },
  }),

  // ---------- Cabeza y cuello ----------
  X('cirugia-de-paratiroides', 'cabeza-cuello', 'Cirugía de paratiroides (paratiroidectomía)', 'Parathyroid surgery (parathyroidectomy)', 'parathyroid-surgery', 'parathyroidectomy cost', {
    shortEs: 'Cirugía de paratiroides', shortEn: 'Parathyroid surgery', relGuide: 'tiroides',
    own: {
      es: {
        about: 'Las paratiroides son cuatro glándulas pequeñas ubicadas detrás de la tiroides que regulan el calcio en la sangre. La paratiroidectomía retira la glándula (o las glándulas) que produce hormona en exceso, la causa del hiperparatiroidismo. En la mayoría de casos de hiperparatiroidismo primario el problema es un adenoma en una sola glándula.',
        how: 'Se realiza con anestesia general, por una incisión en la parte baja del cuello. Cuando los estudios de localización (ecografía de cuello, gammagrafía con sestamibi o tomografía) identifican la glándula enferma, puede hacerse una cirugía focalizada con una incisión pequeña; si no, se exploran las glándulas de ambos lados. Los estudios de localización se solicitan según el caso.',
        when: 'Se indica en el hiperparatiroidismo primario con síntomas (cálculos renales, osteoporosis o fracturas, cansancio, alteraciones del ánimo) y en muchos casos sin síntomas, según el nivel de calcio, la función renal, la densidad ósea y la edad. También puede indicarse en el hiperparatiroidismo secundario o terciario de pacientes con enfermedad renal. La indicación la define el especialista con tus análisis de calcio y hormona paratiroidea (PTH).',
        risks: 'El riesgo más común es la baja transitoria de calcio (hormigueo en labios o dedos), que se trata con suplementos. Con menor frecuencia puede haber ronquera por lesión del nervio laríngeo, sangrado o hematoma en el cuello y persistencia del hiperparatiroidismo si existe otra glándula afectada.',
        recovery: 'La estancia suele ser corta y muchas personas retoman actividades ligeras en pocos días. Se controlan el calcio y la PTH después de la cirugía y en las semanas siguientes. La cicatriz se cuida según las indicaciones del cirujano.',
        faqs: [
          { q: '¿Cuánto cuesta la cirugía de paratiroides en Lima?', a: 'La paratiroidectomía cuesta desde S/ 5,500 en Clínica Raimondi, S/ 6,000 en Clínica Santa Lucía y en la Clínica de Cabeza y Cuello, S/ 8,300 en Clínica Higuereta y S/ 10,300 en Clínica Del Inca. El presupuesto final se confirma por escrito tras la evaluación.' },
          { q: '¿Qué es el hiperparatiroidismo?', a: 'Es la producción excesiva de hormona paratiroidea, que eleva el calcio en la sangre. Puede causar cálculos renales, pérdida de masa ósea, cansancio o pasar sin síntomas y detectarse en un análisis.' },
          { q: '¿Qué exámenes se necesitan antes de operar?', a: 'Análisis de calcio, PTH y función renal, y estudios para ubicar la glándula enferma, como la ecografía de cuello, la gammagrafía con sestamibi o la tomografía. El especialista los solicita según tu caso.' },
          { q: '¿Es lo mismo que la cirugía de tiroides?', a: 'No. Son glándulas distintas, aunque están juntas en el cuello. La cirugía de paratiroides retira solo la glándula paratiroidea enferma y suele ser más limitada que una tiroidectomía.' },
          { q: '¿Tendré que tomar calcio después?', a: 'Es frecuente tomar calcio por un tiempo corto, porque el calcio puede bajar transitoriamente tras la cirugía. El especialista ajusta la dosis según tus controles.' },
        ],
      },
      en: {
        about: 'The parathyroids are four small glands behind the thyroid that regulate blood calcium. Parathyroidectomy removes the gland (or glands) producing too much hormone, the cause of hyperparathyroidism. In most cases of primary hyperparathyroidism the problem is an adenoma in a single gland.',
        how: 'It is done under general anesthesia through an incision in the lower neck. When localization studies (neck ultrasound, sestamibi scan or CT) identify the abnormal gland, a focused operation through a small incision can be done; if not, the glands on both sides are explored. Localization studies are requested case by case.',
        when: 'It is indicated in primary hyperparathyroidism with symptoms (kidney stones, osteoporosis or fractures, fatigue, mood changes) and in many cases without symptoms, depending on calcium level, kidney function, bone density and age. It may also be indicated for secondary or tertiary hyperparathyroidism in patients with kidney disease. The specialist decides based on your calcium and parathyroid hormone (PTH) tests.',
        risks: 'The most common risk is temporarily low calcium (tingling in the lips or fingers), treated with supplements. Less often there may be hoarseness from laryngeal nerve injury, bleeding or a neck hematoma, and persistent hyperparathyroidism if another gland is affected.',
        recovery: 'The stay is usually short and many people return to light activities within a few days. Calcium and PTH are checked after surgery and in the following weeks. The scar is cared for as the surgeon directs.',
        faqs: [
          { q: 'How much does parathyroid surgery cost in Peru?', a: 'Parathyroidectomy costs from S/ 5,500 (about US$ 1,571) at Clínica Raimondi to S/ 10,300 (about US$ 2,943) at Clínica Del Inca. The final quote is confirmed in writing after the evaluation.' },
          { q: 'What is hyperparathyroidism?', a: 'It is excess production of parathyroid hormone, which raises blood calcium. It can cause kidney stones, bone loss and fatigue, or cause no symptoms and be found on a blood test.' },
          { q: 'Which tests are needed before surgery?', a: 'Calcium, PTH and kidney function tests, plus studies to locate the abnormal gland, such as neck ultrasound, sestamibi scan or CT. The specialist orders them for your case.' },
          { q: 'Is it the same as thyroid surgery?', a: 'No. They are different glands, although they sit together in the neck. Parathyroid surgery removes only the abnormal parathyroid gland and is usually more limited than a thyroidectomy.' },
          { q: 'Will I need calcium afterwards?', a: 'Taking calcium for a short time is common, because calcium can drop temporarily after surgery. The specialist adjusts the dose based on your tests.' },
        ],
      },
    },
  }),

  // ---------- Cirugía plástica ----------
  X('lipoescultura-con-lipotransferencia', 'cirugia-plastica', 'Lipoescultura con lipotransferencia', 'Liposuction with fat transfer', 'liposuction-with-fat-transfer', 'liposuction with fat transfer cost', {
    whatIs: { es: '¿Qué es la lipoescultura con lipotransferencia?', en: 'What is liposuction with fat transfer?' },
    shortEs: 'Lipo con lipotransferencia', relGuide: 'lipoescultura',
    own: {
      es: {
        about: 'La lipoescultura con lipotransferencia combina dos pasos: se extrae grasa de zonas como abdomen, cintura o espalda (lipoescultura) y, después de procesarla, se inyecta en otra zona para darle volumen o forma, con frecuencia en los glúteos y las caderas. Así se moldea el contorno con la grasa del propio paciente.',
        how: 'Se realiza en sala de operaciones con anestesia, por un cirujano plástico. La grasa se aspira con cánulas finas por pequeñas incisiones, se filtra y se transfiere por inyección en el plano que indica el cirujano. Por seguridad, en los glúteos la grasa se coloca por debajo de la piel y por encima del músculo. Se usa faja de compresión después de la cirugía.',
        when: 'Puede ser candidata la persona con peso estable y cercano a su peso ideal, con grasa localizada que no disminuye con dieta y ejercicio, buena salud general y expectativas realistas. Fumar, la obesidad, la diabetes no controlada o los problemas de coagulación aumentan los riesgos. No es un tratamiento para bajar de peso.',
        risks: 'Puede haber moretones, hinchazón, seroma (acumulación de líquido), irregularidades del contorno, asimetría, infección y cambios de sensibilidad. Parte de la grasa transferida se reabsorbe, por lo que el volumen final se ve después de algunos meses. Un riesgo grave aunque poco frecuente es la embolia grasa o la trombosis; por eso se cuidan la técnica, la hidratación, la caminata precoz y las medias de compresión.',
        recovery: 'Se usa faja varias semanas y, si se transfirió grasa a los glúteos, se evita sentarse directamente sobre ellos durante el tiempo que indique el cirujano. Muchas personas retoman el trabajo de oficina en una a dos semanas. El resultado se aprecia cuando baja la inflamación, en varios meses.',
        faqs: [
          { q: '¿Cuánto cuesta la lipoescultura con lipotransferencia en Lima?', a: 'Cuesta desde S/ 7,500 en Clínica Raimondi, S/ 8,000 en Clínica Santa Lucía y en la Clínica de Cirugía Plástica, S/ 10,300 en Clínica Higuereta y S/ 12,300 en Clínica Del Inca. El presupuesto final depende de las zonas a tratar y se confirma por escrito tras la evaluación.' },
          { q: '¿Qué diferencia hay con la lipoescultura sola?', a: 'La lipoescultura sola retira grasa. Con lipotransferencia, parte de esa grasa se reutiliza para dar volumen a otra zona, como glúteos o caderas.' },
          { q: '¿Toda la grasa transferida se queda?', a: 'No. Una parte se reabsorbe en los primeros meses; el resultado definitivo se ve cuando se estabiliza el volumen.' },
          { q: '¿Cuándo puedo sentarme después de la lipotransferencia glútea?', a: 'El cirujano indica cuánto tiempo evitar sentarte directamente sobre los glúteos; suele recomendarse usar cojines especiales durante las primeras semanas.' },
          { q: '¿Es una cirugía para bajar de peso?', a: 'No. Es una cirugía de contorno corporal para personas con peso estable. Para bajar de peso existen otros tratamientos.' },
        ],
      },
      en: {
        about: 'Liposuction with fat transfer combines two steps: fat is removed from areas such as the abdomen, waist or back (liposuction) and, after processing, injected into another area to add volume or shape, often the buttocks and hips. The body contour is reshaped with your own fat.',
        how: 'It is done in an operating room under anesthesia by a plastic surgeon. Fat is suctioned with fine cannulas through small incisions, filtered and transferred by injection into the plane the surgeon indicates. For safety, in the buttocks fat is placed under the skin and above the muscle. A compression garment is worn after surgery.',
        when: 'You may be a candidate if your weight is stable and close to your ideal, you have localized fat that does not respond to diet and exercise, good general health and realistic expectations. Smoking, obesity, uncontrolled diabetes or clotting problems increase risks. It is not a weight-loss treatment.',
        risks: 'There may be bruising, swelling, seroma (fluid build-up), contour irregularities, asymmetry, infection and changes in sensation. Part of the transferred fat is reabsorbed, so the final volume is seen after a few months. A serious but uncommon risk is fat embolism or blood clots, which is why technique, hydration, early walking and compression stockings matter.',
        recovery: 'A compression garment is worn for several weeks and, if fat was transferred to the buttocks, you avoid sitting directly on them for as long as the surgeon advises. Many people return to desk work in one to two weeks. The result is visible as swelling goes down, over several months.',
        faqs: [
          { q: 'How much does liposuction with fat transfer cost in Peru?', a: 'It costs from S/ 7,500 (about US$ 2,143) at Clínica Raimondi to S/ 12,300 (about US$ 3,514) at Clínica Del Inca. The final quote depends on the areas treated and is confirmed in writing after the evaluation.' },
          { q: 'How is it different from liposuction alone?', a: 'Liposuction alone removes fat. With fat transfer, part of that fat is reused to add volume to another area, such as the buttocks or hips.' },
          { q: 'Does all the transferred fat stay?', a: 'No. Part is reabsorbed in the first months; the final result is seen once the volume stabilizes.' },
          { q: 'When can I sit after a buttock fat transfer?', a: 'The surgeon tells you how long to avoid sitting directly on your buttocks; special cushions are usually recommended for the first weeks.' },
          { q: 'How long should I stay in Peru?', a: 'The surgeon states the recommended stay in your quote, usually enough for the first post-operative checks before flying, since long flights soon after surgery raise the risk of blood clots.' },
        ],
      },
    },
  }),
  X('aumento-de-mamas-con-lipoescultura', 'cirugia-plastica', 'Aumento de mamas con lipoescultura y lipotransferencia', 'Breast augmentation with liposuction and fat transfer', 'breast-augmentation-with-liposuction', 'breast augmentation and liposuction cost', {
    whatIs: { es: '¿En qué consiste el aumento de mamas con lipoescultura y lipotransferencia?', en: 'What is breast augmentation with liposuction and fat transfer?' },
    shortEs: 'Aumento de mamas con lipo', shortEn: 'Breast augmentation with lipo', relGuide: 'aumento-de-mamas',
    own: {
      es: {
        about: 'Es una cirugía combinada que, en un mismo tiempo quirúrgico, aumenta el volumen de las mamas con implantes, retira grasa localizada con lipoescultura y transfiere parte de esa grasa a otra zona (por ejemplo, glúteos o caderas) para mejorar el contorno.',
        how: 'Se realiza con anestesia general, por un cirujano plástico, e incluye hospitalización. Los implantes se colocan por una incisión pequeña (en el surco bajo la mama, alrededor de la areola o en la axila) por encima o por debajo del músculo; la grasa se aspira con cánulas finas, se procesa y se inyecta en la zona elegida. El tamaño y tipo de implante se definen en la consulta.',
        when: 'Puede ser candidata la mujer con buena salud, peso estable, que desea más volumen en las mamas y tiene grasa localizada en otras zonas, sin embarazos ni lactancia en curso y con expectativas realistas. Combinar procedimientos alarga la cirugía: si el riesgo es mayor (por ejemplo, por otras enfermedades), el cirujano puede recomendar hacerlos por separado.',
        risks: 'Se suman los riesgos de cada procedimiento: sangrado, hematoma, seroma, infección, cambios de sensibilidad en el pezón, asimetría, cicatrices visibles, contractura capsular o rotura del implante a largo plazo, irregularidades del contorno y reabsorción de parte de la grasa. La trombosis y la embolia son poco frecuentes pero graves; se previenen con caminata precoz, medias de compresión y la evaluación preoperatoria.',
        recovery: 'Se usan sostén postquirúrgico y faja durante varias semanas. Muchas pacientes retoman el trabajo de oficina en una a dos semanas; el ejercicio de brazos y el esfuerzo se evitan hasta que el cirujano lo autorice. El resultado final se aprecia en algunos meses, cuando baja la inflamación.',
        includes: 'Medicamentos, prótesis (si aplica), hospitalización, honorarios del cirujano y del anestesiólogo, monitoreo, cuidados y kit de obsequio.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta el aumento de mamas con lipoescultura y lipotransferencia en Lima?', a: 'Cuesta desde S/ 12,500 en Clínica Raimondi, S/ 13,000 en Clínica Santa Lucía y en la Clínica de Cirugía Plástica, S/ 15,300 en Clínica Higuereta y S/ 17,300 en Clínica Del Inca.' },
          { q: '¿Conviene hacer las dos cirugías juntas?', a: 'Combinarlas evita una segunda anestesia y una segunda recuperación, pero la cirugía es más larga. El cirujano evalúa si en tu caso es seguro hacerlas en un solo tiempo.' },
          { q: '¿Se puede aumentar el busto solo con grasa?', a: 'Sí, en algunos casos se usa la grasa propia para un aumento discreto. Para un cambio mayor de volumen se usan implantes; el cirujano te explica las opciones.' },
          { q: '¿Cuánto tiempo duran los implantes mamarios?', a: 'Los implantes no se consideran dispositivos de por vida: pueden necesitar recambio con los años. Se recomiendan controles periódicos con el cirujano y estudios de imagen según indicación.' },
          { q: '¿Cuándo puedo volver al gimnasio?', a: 'El ejercicio intenso y el trabajo de brazos se retoman de forma progresiva cuando el cirujano lo autoriza, por lo general después de varias semanas.' },
        ],
      },
      en: {
        about: 'This combined operation, in a single surgical session, enlarges the breasts with implants, removes localized fat with liposuction and transfers part of that fat to another area (for example the buttocks or hips) to improve the contour.',
        how: 'It is done under general anesthesia by a plastic surgeon and includes a hospital stay. Implants are placed through a small incision (in the breast fold, around the areola or in the armpit) above or below the muscle; fat is suctioned with fine cannulas, processed and injected into the chosen area. Implant size and type are decided at the consultation.',
        when: 'You may be a candidate if you are healthy, at a stable weight, want more breast volume and have localized fat elsewhere, are not pregnant or breastfeeding and have realistic expectations. Combining procedures makes surgery longer: if the risk is higher (for example due to other conditions), the surgeon may recommend doing them separately.',
        risks: 'The risks of each procedure add up: bleeding, hematoma, seroma, infection, nipple sensation changes, asymmetry, visible scars, capsular contracture or implant rupture in the long term, contour irregularities and reabsorption of part of the fat. Blood clots and embolism are uncommon but serious; they are prevented with early walking, compression stockings and the pre-operative evaluation.',
        recovery: 'A surgical bra and compression garment are worn for several weeks. Many patients return to desk work in one to two weeks; arm exercise and strenuous effort are avoided until the surgeon clears you. The final result is visible after a few months, once swelling goes down.',
        includes: 'Medication, implants (if applicable), hospital stay, surgeon and anesthesiologist fees, monitoring, care and a welcome kit.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70; stockings S/ 100.',
        faqs: [
          { q: 'How much does breast augmentation with liposuction and fat transfer cost in Peru?', a: 'It costs from S/ 12,500 (about US$ 3,571) at Clínica Raimondi to S/ 17,300 (about US$ 4,943) at Clínica Del Inca.' },
          { q: 'Is it a good idea to combine both operations?', a: 'Combining them avoids a second anesthesia and a second recovery, but surgery takes longer. The surgeon assesses whether it is safe in your case to do them in one session.' },
          { q: 'Can breasts be enlarged with fat alone?', a: 'Yes, in some cases your own fat is used for a modest increase. For a larger change in volume, implants are used; the surgeon explains the options.' },
          { q: 'How long do breast implants last?', a: 'Implants are not considered lifetime devices: they may need replacement over the years. Regular check-ups with the surgeon and imaging as advised are recommended.' },
          { q: 'How long should I stay in Peru?', a: 'The surgeon states the recommended stay in your quote, usually enough for the first post-operative checks before a long flight.' },
        ],
      },
    },
  }),
  X('abdominoplastia-con-lipoescultura', 'cirugia-plastica', 'Abdominoplastia con lipoescultura y lipotransferencia', 'Tummy tuck with liposuction and fat transfer', 'tummy-tuck-with-liposuction', 'tummy tuck with liposuction cost', {
    whatIs: { es: '¿Qué es la abdominoplastia con lipoescultura y lipotransferencia?', en: 'What is a tummy tuck with liposuction and fat transfer?' },
    shortEs: 'Abdominoplastia con lipo', shortEn: 'Tummy tuck with lipo', relGuide: 'lipoescultura',
    own: {
      es: {
        about: 'La abdominoplastia retira el exceso de piel y grasa del abdomen y, cuando es necesario, une los músculos rectos separados (diástasis). Combinada con lipoescultura y lipotransferencia, también se aspira grasa de cintura, flancos o espalda y parte de ella se transfiere a otra zona para mejorar el contorno.',
        how: 'Se realiza con anestesia general, por un cirujano plástico, e incluye hospitalización. Se hace una incisión baja, de cadera a cadera, que queda cubierta por la ropa interior; se tensa la pared muscular si hace falta, se retira la piel sobrante y se reubica el ombligo. La lipoescultura se hace con cánulas finas y la grasa se transfiere por inyección. Pueden dejarse drenes por algunos días.',
        when: 'Puede ser candidata la persona con piel abdominal sobrante o flácida, por ejemplo tras embarazos o una pérdida importante de peso, con peso estable, que no fuma (o deja de fumar con anticipación) y tiene expectativas realistas. Si planeas más embarazos, conviene esperar. No es un tratamiento para bajar de peso.',
        risks: 'Puede haber seroma, hematoma, infección, problemas de cicatrización (más frecuentes en quienes fuman o tienen diabetes), sufrimiento de la piel o del ombligo, cicatriz visible o ensanchada, asimetría, irregularidades y cambios de sensibilidad en el abdomen. La trombosis venosa y la embolia pulmonar son poco frecuentes pero graves; se previenen con caminata precoz, medias de compresión y la evaluación preoperatoria.',
        recovery: 'Los primeros días se camina ligeramente inclinado hacia adelante y se usa faja varias semanas. Muchas personas retoman el trabajo de oficina en dos a tres semanas; el ejercicio intenso y cargar peso se evitan hasta que el cirujano lo autorice, por lo general alrededor de las seis semanas. La cicatriz madura a lo largo de varios meses.',
        includes: 'Medicamentos, hospitalización, honorarios del cirujano y del anestesiólogo, monitoreo, cuidados y kit de obsequio.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta la abdominoplastia con lipoescultura en Lima?', a: 'La abdominoplastia con lipoescultura y lipotransferencia cuesta desde S/ 12,500 en Clínica Raimondi, S/ 13,000 en Clínica Santa Lucía y en la Clínica de Cirugía Plástica, S/ 15,300 en Clínica Higuereta y S/ 17,300 en Clínica Del Inca.' },
          { q: '¿Qué diferencia hay entre abdominoplastia y lipoescultura?', a: 'La lipoescultura retira grasa, pero no la piel sobrante. La abdominoplastia retira el exceso de piel y puede reparar los músculos; por eso se combinan cuando hay piel flácida y grasa localizada.' },
          { q: '¿La abdominoplastia corrige la diástasis de rectos?', a: 'Sí, durante la abdominoplastia se pueden unir los músculos rectos separados. Si solo tienes diástasis sin exceso de piel, existen otras opciones que el especialista puede explicarte.' },
          { q: '¿Cómo es la cicatriz?', a: 'Es una cicatriz baja, de cadera a cadera, que suele quedar cubierta por la ropa interior, además de una alrededor del ombligo. Con el tiempo se aclara, pero es permanente.' },
          { q: '¿Puedo embarazarme después?', a: 'Sí, pero un nuevo embarazo puede volver a estirar la piel y los músculos. Si planeas más embarazos, conviene esperar para operarte.' },
        ],
      },
      en: {
        about: 'A tummy tuck (abdominoplasty) removes excess skin and fat from the abdomen and, when needed, brings together separated rectus muscles (diastasis). Combined with liposuction and fat transfer, fat is also suctioned from the waist, flanks or back and part of it is transferred to another area to improve the contour.',
        how: 'It is done under general anesthesia by a plastic surgeon and includes a hospital stay. A low hip-to-hip incision is made that sits under underwear; the muscle wall is tightened if needed, excess skin is removed and the navel is repositioned. Liposuction is done with fine cannulas and fat is transferred by injection. Drains may be left for a few days.',
        when: 'You may be a candidate if you have loose or excess abdominal skin, for example after pregnancies or major weight loss, a stable weight, do not smoke (or quit well beforehand) and have realistic expectations. If you plan more pregnancies, it is better to wait. It is not a weight-loss treatment.',
        risks: 'There may be seroma, hematoma, infection, wound-healing problems (more common in smokers or people with diabetes), skin or navel compromise, a visible or widened scar, asymmetry, irregularities and changes in abdominal sensation. Deep vein thrombosis and pulmonary embolism are uncommon but serious; they are prevented with early walking, compression stockings and the pre-operative evaluation.',
        recovery: 'In the first days you walk slightly bent forward and wear a compression garment for several weeks. Many people return to desk work in two to three weeks; intense exercise and lifting are avoided until the surgeon clears you, usually around six weeks. The scar matures over several months.',
        includes: 'Medication, hospital stay, surgeon and anesthesiologist fees, monitoring, care and a welcome kit.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70; stockings S/ 100.',
        faqs: [
          { q: 'How much does a tummy tuck with liposuction cost in Peru?', a: 'A tummy tuck with liposuction and fat transfer costs from S/ 12,500 (about US$ 3,571) at Clínica Raimondi to S/ 17,300 (about US$ 4,943) at Clínica Del Inca.' },
          { q: 'What is the difference between a tummy tuck and liposuction?', a: 'Liposuction removes fat but not excess skin. A tummy tuck removes excess skin and can repair the muscles, so they are combined when there is loose skin and localized fat.' },
          { q: 'Does a tummy tuck fix diastasis recti?', a: 'Yes, the separated rectus muscles can be brought together during a tummy tuck. If you only have diastasis without excess skin, other options exist that the specialist can explain.' },
          { q: 'What does the scar look like?', a: 'It is a low hip-to-hip scar that usually sits under underwear, plus one around the navel. It fades over time but is permanent.' },
          { q: 'How long should I stay in Peru?', a: 'The surgeon states the recommended stay in your quote, usually enough for drain removal and the first checks before a long flight.' },
        ],
      },
    },
  }),
  X('abdominoplastia-con-reduccion-mamaria', 'cirugia-plastica', 'Abdominoplastia con reducción mamaria', 'Tummy tuck with breast reduction', 'tummy-tuck-with-breast-reduction', 'tummy tuck and breast reduction cost', {
    whatIs: { es: '¿Qué es la abdominoplastia con reducción mamaria?', en: 'What is a tummy tuck with breast reduction?' },
    shortEs: 'Abdominoplastia + mamoplastia', shortEn: 'Tummy tuck + breast reduction', relGuide: 'lipoescultura',
    own: {
      es: {
        about: 'Es una cirugía combinada que, en un mismo tiempo quirúrgico, retira el exceso de piel y grasa del abdomen (abdominoplastia) y disminuye el tamaño y el peso de las mamas, elevándolas a una posición más alta (reducción mamaria o mamoplastia de reducción).',
        how: 'Se realiza con anestesia general, por un cirujano plástico, e incluye hospitalización. En el abdomen se hace una incisión baja de cadera a cadera, se tensa la pared muscular si hace falta y se reubica el ombligo. En las mamas se retira tejido glandular, grasa y piel, y se reposiciona el pezón; las cicatrices suelen tener forma de ancla o vertical, según la técnica.',
        when: 'Puede ser candidata la mujer con piel abdominal sobrante y mamas grandes que causan dolor de espalda o cuello, marcas de los tirantes, irritación bajo la mama o limitación para la actividad física, con peso estable, buena salud y sin fumar. Combinar procedimientos alarga la cirugía: si el riesgo es mayor, el cirujano puede recomendar hacerlos por separado.',
        risks: 'Se suman los riesgos de ambas cirugías: seroma, hematoma, infección, problemas de cicatrización (más frecuentes en quienes fuman), cicatrices visibles, asimetría, cambios de sensibilidad del pezón y posible dificultad para la lactancia futura. La trombosis y la embolia son poco frecuentes pero graves; se previenen con caminata precoz, medias de compresión y la evaluación preoperatoria.',
        recovery: 'Se usan faja y sostén postquirúrgico durante varias semanas. Muchas pacientes retoman el trabajo de oficina en dos a tres semanas; el ejercicio intenso y cargar peso se evitan hasta que el cirujano lo autorice, por lo general alrededor de las seis semanas.',
        includes: 'Medicamentos, hospitalización, honorarios del cirujano y del anestesiólogo, monitoreo, cuidados y kit de obsequio.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta la abdominoplastia con reducción mamaria en Lima?', a: 'Cuesta desde S/ 15,000 en Clínica Raimondi, S/ 15,500 en Clínica Santa Lucía y en la Clínica de Cirugía Plástica, S/ 17,800 en Clínica Higuereta y S/ 19,800 en Clínica Del Inca.' },
          { q: '¿Es seguro hacer las dos cirugías juntas?', a: 'En personas sanas y bien evaluadas suele ser posible, y evita una segunda anestesia. Como la cirugía es más larga, el cirujano evalúa tu riesgo y puede recomendar hacerlas por separado.' },
          { q: '¿La reducción mamaria alivia el dolor de espalda?', a: 'Muchas mujeres con mamas muy grandes notan alivio del dolor de espalda y cuello tras la reducción, aunque el resultado depende de cada caso.' },
          { q: '¿Podré dar de lactar después de una reducción mamaria?', a: 'Algunas mujeres pueden hacerlo, pero la reducción puede disminuir la capacidad de lactancia. Si planeas tener hijos, coméntalo con el cirujano.' },
          { q: '¿Cómo son las cicatrices?', a: 'En el abdomen, una cicatriz baja de cadera a cadera; en las mamas, alrededor de la areola y vertical, a veces también en el surco. Se aclaran con el tiempo, pero son permanentes.' },
        ],
      },
      en: {
        about: 'This combined operation, in a single surgical session, removes excess skin and fat from the abdomen (tummy tuck) and reduces the size and weight of the breasts, lifting them to a higher position (breast reduction or reduction mammoplasty).',
        how: 'It is done under general anesthesia by a plastic surgeon and includes a hospital stay. On the abdomen a low hip-to-hip incision is made, the muscle wall is tightened if needed and the navel is repositioned. On the breasts, glandular tissue, fat and skin are removed and the nipple is repositioned; scars are usually anchor-shaped or vertical depending on the technique.',
        when: 'You may be a candidate if you have excess abdominal skin and large breasts that cause back or neck pain, bra-strap grooves, irritation under the breast or limit physical activity, with a stable weight, good health and no smoking. Combining procedures makes surgery longer: if the risk is higher, the surgeon may recommend doing them separately.',
        risks: 'The risks of both operations add up: seroma, hematoma, infection, wound-healing problems (more common in smokers), visible scars, asymmetry, nipple sensation changes and possible difficulty breastfeeding in the future. Blood clots and embolism are uncommon but serious; they are prevented with early walking, compression stockings and the pre-operative evaluation.',
        recovery: 'A compression garment and surgical bra are worn for several weeks. Many patients return to desk work in two to three weeks; intense exercise and lifting are avoided until the surgeon clears you, usually around six weeks.',
        includes: 'Medication, hospital stay, surgeon and anesthesiologist fees, monitoring, care and a welcome kit.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70; stockings S/ 100.',
        faqs: [
          { q: 'How much does a tummy tuck with breast reduction cost in Peru?', a: 'It costs from S/ 15,000 (about US$ 4,286) at Clínica Raimondi to S/ 19,800 (about US$ 5,657) at Clínica Del Inca.' },
          { q: 'Is it safe to have both operations together?', a: 'In healthy, well-evaluated people it is often possible and avoids a second anesthesia. Because surgery is longer, the surgeon assesses your risk and may recommend separate operations.' },
          { q: 'Does breast reduction relieve back pain?', a: 'Many women with very large breasts notice relief of back and neck pain after reduction, although results vary by case.' },
          { q: 'Will I be able to breastfeed after a breast reduction?', a: 'Some women can, but reduction may lower breastfeeding ability. If you plan to have children, discuss it with the surgeon.' },
          { q: 'How long should I stay in Peru?', a: 'The surgeon states the recommended stay in your quote, usually enough for drain removal and the first checks before a long flight.' },
        ],
      },
    },
  }),
  X('mommy-makeover', 'cirugia-plastica', 'Mommy makeover (aumento de mamas, abdominoplastia y lipoescultura)', 'Mommy makeover (breast augmentation, tummy tuck and liposuction)', 'mommy-makeover', 'mommy makeover cost', {
    whatIs: { es: '¿Qué es el mommy makeover?', en: 'What is a mommy makeover?' },
    shortEs: 'Mommy makeover', shortEn: 'Mommy makeover', relGuide: 'aumento-de-mamas',
    own: {
      es: {
        about: 'El mommy makeover es una combinación de cirugías pensada para los cambios del cuerpo después del embarazo y la lactancia. En este paquete se realizan en un mismo tiempo quirúrgico el aumento de mamas con implantes, la abdominoplastia (retiro de piel sobrante y reparación de los músculos si hace falta) y la lipoescultura de zonas con grasa localizada.',
        how: 'Se realiza con anestesia general, por un cirujano plástico, e incluye hospitalización. El cirujano define el orden de los procedimientos, el tamaño y tipo de implante y las zonas de lipoescultura en la consulta. Por ser una cirugía larga, la evaluación preoperatoria (exámenes y riesgo cardiológico) es clave para decidir si es seguro hacerlo todo en un solo tiempo.',
        when: 'Puede ser candidata la mujer que terminó sus embarazos y la lactancia (se suele recomendar esperar varios meses después), con peso estable, buena salud, sin fumar y con expectativas realistas. Si el riesgo quirúrgico es mayor o el plan es muy extenso, el cirujano puede recomendar dividirlo en dos cirugías.',
        risks: 'Se suman los riesgos de cada procedimiento: seroma, hematoma, infección, problemas de cicatrización, cicatrices visibles, asimetría, cambios de sensibilidad, contractura capsular o rotura del implante a largo plazo e irregularidades del contorno. La trombosis venosa y la embolia pulmonar son poco frecuentes pero graves y su riesgo aumenta en cirugías largas; se previenen con caminata precoz, medias de compresión y la evaluación preoperatoria.',
        recovery: 'Se usan faja y sostén postquirúrgico durante varias semanas, y conviene contar con ayuda en casa los primeros días, sobre todo si tienes hijos pequeños. Muchas pacientes retoman el trabajo de oficina en dos a tres semanas; cargar a los niños, el ejercicio intenso y los esfuerzos se evitan hasta que el cirujano lo autorice, por lo general alrededor de las seis semanas.',
        includes: 'Medicamentos, prótesis (si aplica), hospitalización, honorarios del cirujano y del anestesiólogo, monitoreo, cuidados y kit de obsequio.',
        excludes: 'Consulta S/ 100; examen preoperatorio S/ 150; riesgo cardiológico S/ 100; radiografía de tórax S/ 70; medias S/ 100.',
        faqs: [
          { q: '¿Cuánto cuesta el mommy makeover en Lima?', a: 'El combo de aumento de mamas, abdominoplastia y lipoescultura cuesta desde S/ 16,500 en Clínica Raimondi, S/ 17,000 en Clínica Santa Lucía y en la Clínica de Cirugía Plástica, S/ 19,300 en Clínica Higuereta y S/ 21,300 en Clínica Del Inca.' },
          { q: '¿Cuánto tiempo después del embarazo puedo hacerme un mommy makeover?', a: 'Se recomienda haber terminado la lactancia y esperar varios meses para que el cuerpo y el peso se estabilicen. El cirujano define el momento adecuado en la consulta.' },
          { q: '¿Se puede hacer todo en una sola cirugía?', a: 'En muchas pacientes sanas sí. Si la cirugía sería muy larga o tu riesgo es mayor, el cirujano puede recomendar dividirla en dos tiempos por seguridad.' },
          { q: '¿Qué pasa si vuelvo a embarazarme?', a: 'Un nuevo embarazo puede modificar los resultados del abdomen y de las mamas. Por eso se recomienda operarse cuando ya no se planean más embarazos.' },
          { q: '¿Cuánto tiempo necesito de reposo?', a: 'Muchas pacientes vuelven al trabajo de oficina en dos a tres semanas, pero cargar niños y hacer esfuerzos se evita por más tiempo, hasta que el cirujano lo autorice.' },
        ],
      },
      en: {
        about: 'A mommy makeover is a combination of operations designed for the body changes after pregnancy and breastfeeding. This package includes, in a single surgical session, breast augmentation with implants, a tummy tuck (removal of excess skin and muscle repair if needed) and liposuction of areas with localized fat.',
        how: 'It is done under general anesthesia by a plastic surgeon and includes a hospital stay. The surgeon sets the order of procedures, implant size and type and liposuction areas at the consultation. Because it is a long operation, the pre-operative evaluation (tests and cardiac assessment) is key to deciding whether it is safe to do everything in one session.',
        when: 'You may be a candidate if you have finished having children and breastfeeding (waiting several months afterwards is usually advised), have a stable weight, good health, do not smoke and have realistic expectations. If surgical risk is higher or the plan is very extensive, the surgeon may recommend splitting it into two operations.',
        risks: 'The risks of each procedure add up: seroma, hematoma, infection, wound-healing problems, visible scars, asymmetry, sensation changes, capsular contracture or implant rupture in the long term and contour irregularities. Deep vein thrombosis and pulmonary embolism are uncommon but serious, and the risk rises with long operations; they are prevented with early walking, compression stockings and the pre-operative evaluation.',
        recovery: 'A compression garment and surgical bra are worn for several weeks, and help at home in the first days is advisable, especially with young children. Many patients return to desk work in two to three weeks; lifting children, intense exercise and strenuous effort are avoided until the surgeon clears you, usually around six weeks.',
        includes: 'Medication, implants (if applicable), hospital stay, surgeon and anesthesiologist fees, monitoring, care and a welcome kit.',
        excludes: 'Consultation S/ 100; pre-operative test S/ 150; cardiac risk S/ 100; chest X-ray S/ 70; stockings S/ 100.',
        faqs: [
          { q: 'How much does a mommy makeover cost in Peru?', a: 'The breast augmentation, tummy tuck and liposuction package costs from S/ 16,500 (about US$ 4,714) at Clínica Raimondi to S/ 21,300 (about US$ 6,086) at Clínica Del Inca.' },
          { q: 'How long after pregnancy can I have a mommy makeover?', a: 'It is recommended to have finished breastfeeding and to wait several months for your body and weight to stabilize. The surgeon decides the right time at the consultation.' },
          { q: 'Can everything be done in one operation?', a: 'In many healthy patients, yes. If surgery would be very long or your risk is higher, the surgeon may recommend two stages for safety.' },
          { q: 'What if I get pregnant again?', a: 'A new pregnancy can change the results on the abdomen and breasts, which is why surgery is recommended once you no longer plan more pregnancies.' },
          { q: 'How long should I stay in Peru?', a: 'The surgeon states the recommended stay in your quote, usually enough for drain removal and the first checks before a long flight, since flying soon after long surgery raises the risk of blood clots.' },
        ],
      },
    },
  }),
];

// ---------- Precio por técnica o variante (Biblia de precios 8-dic-2026) ----------
type ClinicKey = 'raimondi' | 'santa-lucia' | 'higuereta' | 'inca';
export type Variant = { es: string; en: string; prices: Partial<Record<ClinicKey, number>>; /** id del procedimiento con página propia */ href?: string };
export type VariantSet = { items: Variant[]; note?: { es: string; en: string } };

const v = (es: string, en: string, sl: number, href?: string, raimondi = sl - 500): Variant =>
  ({ es, en, href, prices: { raimondi, 'santa-lucia': sl, higuereta: sl + 2300, inca: sl + 4300 } });

/** Cirugía plástica: mismo menú de opciones en cada página (con enlace a las demás). */
const plastic = (self: string): VariantSet => ({ items: ([
  ['lipoescultura', 'Lipoescultura regional', 'Regional liposculpture', 4000],
  ['lipoescultura-con-lipotransferencia', 'Lipoescultura con lipotransferencia', 'Liposuction with fat transfer', 8000],
  ['cirugia-de-aumento-de-mamas', 'Aumento de mamas', 'Breast augmentation', 9000],
  ['abdominoplastia-con-lipoescultura', 'Abdominoplastia + lipoescultura + lipotransferencia', 'Tummy tuck + liposuction + fat transfer', 13000],
  ['aumento-de-mamas-con-lipoescultura', 'Aumento de mamas + lipoescultura + lipotransferencia', 'Breast augmentation + liposuction + fat transfer', 13000],
  ['abdominoplastia-con-reduccion-mamaria', 'Abdominoplastia + reducción mamaria', 'Tummy tuck + breast reduction', 15500],
  ['mommy-makeover', 'Mommy makeover: implantes + abdominoplastia + lipo', 'Mommy makeover: implants + tummy tuck + lipo', 17000],
] as const).map(([id, es, en, sl]) => v(es, en, sl, id === self ? undefined : id)) });

/** Bariátrica (Biblia): manga y bypass solo Higuereta / Del Inca (todo incluido); balón solo Santa Lucía. */
const bariatric = (self: string): VariantSet => ({
  items: ([
    ['manga-gastrica', 'Manga gástrica (todo incluido)', 'Gastric sleeve (all-inclusive)', { higuereta: 12000, inca: 16000 }],
    ['bypass-gastrico', 'Bypass gástrico (todo incluido)', 'Gastric bypass (all-inclusive)', { higuereta: 16000, inca: 20000 }],
    ['balon-gastrico', 'Balón gástrico (12 meses)', 'Gastric balloon (12 months)', { 'santa-lucia': 7500 }],
  ] as const).map(([id, es, en, prices]) => ({ es, en, prices: { ...prices }, href: id === self ? undefined : id })),
  note: { es: 'Manga y bypass solo se realizan en Clínica Higuereta y Clínica Del Inca; el balón gástrico, solo en Clínica Santa Lucía.', en: 'Sleeve and bypass are only performed at Clínica Higuereta and Clínica Del Inca; the gastric balloon only at Clínica Santa Lucía.' },
});

export const variants: Record<string, VariantSet> = {
  'cirugia-laparoscopica-de-hernia-hiatal': { items: [
    v('Hernia hiatal (laparoscópica)', 'Hiatal hernia repair (laparoscopic)', 7000),
    v('Hernia hiatal + funduplicatura (cirugía de reflujo)', 'Hiatal hernia + fundoplication (anti-reflux surgery)', 9000, 'cirugia-de-reflujo'),
  ] },
  'cirugia-de-reflujo': { items: [
    v('Hernia hiatal sin funduplicatura', 'Hiatal hernia repair without fundoplication', 7000, 'cirugia-laparoscopica-de-hernia-hiatal'),
    v('Hernia hiatal + funduplicatura (reflujo)', 'Hiatal hernia + fundoplication (reflux)', 9000),
  ] },
  'cirugia-de-quiste-simple-de-higado': { items: [
    v('Quiste simple de hígado', 'Simple liver cyst', 5500),
    v('Quiste hidatídico hepático', 'Hydatid liver cyst', 6500, 'cirugia-de-quiste-hidatidico-hepatico'),
  ] },
  cpre: { items: [
    v('CPRE convencional (menor de 60 años)', 'Standard ERCP (under 60)', 3400),
    v('CPRE con SpyGlass (todo incluido en Santa Lucía)', 'ERCP with SpyGlass (all-inclusive at Santa Lucía)', 13500, 'cpre-con-spyglass'),
  ] },
  'cpre-con-spyglass': { items: [
    v('CPRE convencional (menor de 60 años)', 'Standard ERCP (under 60)', 3400, 'cpre'),
    v('CPRE con SpyGlass (todo incluido en Santa Lucía)', 'ERCP with SpyGlass (all-inclusive at Santa Lucía)', 13500),
  ] },
  'cirugia-de-quiste-de-ovario': { items: [
    v('Quiste de ovario convencional', 'Ovarian cyst, open surgery', 5000),
    v('Quiste de ovario laparoscópico', 'Ovarian cyst, laparoscopic', 7000),
  ] },
  histerectomia: { items: [
    v('Histerectomía convencional', 'Abdominal (open) hysterectomy', 6000),
    v('Histerectomía laparoscópica', 'Laparoscopic hysterectomy', 7500),
  ] },
  'clinica-de-miomas-uterinos': { items: [
    v('Miomectomía convencional', 'Open myomectomy', 5500),
    v('Miomectomía laparoscópica', 'Laparoscopic myomectomy', 7000),
  ] },
  'cirugia-de-embarazo-ectopico': { items: [
    v('Embarazo ectópico convencional', 'Ectopic pregnancy, open surgery', 5000),
    v('Embarazo ectópico laparoscópico', 'Ectopic pregnancy, laparoscopic', 6500),
  ] },
  'cirugia-de-tiroides': { items: [
    v('Tiroidectomía parcial (unilateral)', 'Partial thyroidectomy (one side)', 6000),
    v('Tiroidectomía total (bilateral)', 'Total thyroidectomy (both sides)', 9000),
    v('Paratiroidectomía', 'Parathyroidectomy', 6000, 'cirugia-de-paratiroides'),
  ] },
  'cirugia-de-paratiroides': { items: [
    v('Paratiroidectomía', 'Parathyroidectomy', 6000),
    v('Tiroidectomía parcial (unilateral)', 'Partial thyroidectomy (one side)', 6000, 'cirugia-de-tiroides'),
    v('Tiroidectomía total (bilateral)', 'Total thyroidectomy (both sides)', 9000, 'cirugia-de-tiroides'),
  ] },
  'cirugia-de-tunel-del-carpio': { items: [
    v('Túnel carpiano, una mano (ambulatoria)', 'Carpal tunnel, one hand (outpatient)', 3500),
    v('Túnel carpiano, ambas manos (con hospitalización)', 'Carpal tunnel, both hands (with hospital stay)', 6000),
    v('Dedo en gatillo, un dedo', 'Trigger finger, one finger', 3500, 'cirugia-de-dedo-en-gatillo'),
  ] },
  'cirugia-de-dedo-en-gatillo': {
    items: [
      v('Dedo en gatillo, un dedo', 'Trigger finger, one finger', 3500),
      v('Túnel carpiano, una mano', 'Carpal tunnel, one hand', 3500, 'cirugia-de-tunel-del-carpio'),
    ],
    note: { es: 'Cada dedo adicional en la misma cirugía: S/ 1,000 más (Raimondi y Santa Lucía).', en: 'Each additional finger in the same operation: S/ 1,000 more (Raimondi and Santa Lucía).' },
  },
  'protesis-de-rodilla': {
    items: [
      v('Prótesis de rodilla de cromo-cobalto', 'Cobalt-chrome knee replacement', 13500),
      v('Prótesis de rodilla de titanio', 'Titanium knee replacement', 15000),
    ],
    note: { es: 'En Clínica Santa Lucía ambas prótesis son todo incluido (exámenes preoperatorios, 2 días de hospitalización y ambulancia de ida y vuelta). En Clínica Raimondi los exámenes preoperatorios se pagan aparte.', en: 'At Clínica Santa Lucía both implants are all-inclusive (pre-operative tests, 2-day stay and round-trip ambulance). At Clínica Raimondi pre-operative tests are paid separately.' },
  },
  'cirugia-de-artroscopia': { items: [
    v('Artroscopia de rodilla (menisco)', 'Knee arthroscopy (meniscus)', 5500),
    v('Reconstrucción de ligamento cruzado', 'ACL reconstruction', 7500, 'cirugia-de-ligamento-cruzado'),
  ] },
  'cirugia-de-ligamento-cruzado': { items: [
    v('Reconstrucción de ligamento cruzado', 'ACL reconstruction', 7500),
    v('Artroscopia de rodilla (menisco)', 'Knee arthroscopy (meniscus)', 5500, 'cirugia-de-artroscopia'),
  ] },
  'cirugia-de-varices-bilateral': { items: [
    v('Várices, una pierna (ambulatoria)', 'Varicose veins, one leg (outpatient)', 5000),
    v('Várices, ambas piernas (1 día de hospitalización)', 'Varicose veins, both legs (1-day stay)', 7500),
  ] },
  lipoescultura: plastic('lipoescultura'),
  'cirugia-de-aumento-de-mamas': plastic('cirugia-de-aumento-de-mamas'),
  'lipoescultura-con-lipotransferencia': plastic('lipoescultura-con-lipotransferencia'),
  'aumento-de-mamas-con-lipoescultura': plastic('aumento-de-mamas-con-lipoescultura'),
  'abdominoplastia-con-lipoescultura': plastic('abdominoplastia-con-lipoescultura'),
  'abdominoplastia-con-reduccion-mamaria': plastic('abdominoplastia-con-reduccion-mamaria'),
  'mommy-makeover': plastic('mommy-makeover'),
  'manga-gastrica': bariatric('manga-gastrica'),
  'balon-gastrico': bariatric('balon-gastrico'),
  'bypass-gastrico': bariatric('bypass-gastrico'),
};
