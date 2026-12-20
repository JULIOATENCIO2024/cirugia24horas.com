// Evidencia científica por procedimiento (GEO): revisiones y ensayos con DOI, buscados en Consensus (20-dic-2026).
export type Ev = { es: string; en: string; cite: string; doi: string };
export type EvBlock = { items: Ev[]; note: { es: string; en: string } };

const ACT = { es: 'La indicación y la técnica las define el cirujano según tu caso.', en: 'The surgeon decides the indication and technique for your case.' };

export const evidence: Record<string, EvBlock> = {
  vesicula: { items: [
    { es: 'En 38 ensayos con 2 338 pacientes, la colecistectomía laparoscópica tuvo una mortalidad y complicaciones similares a la abierta, con unos 3 días menos de hospitalización y una convalecencia más corta.', en: 'Across 38 trials with 2,338 patients, laparoscopic cholecystectomy had similar mortality and complications to open surgery, with about 3 fewer days in hospital and a shorter convalescence.', cite: 'Keus et al., Cochrane 2006', doi: '10.1002/14651858.cd006231' },
  ], note: ACT },
  apendice: { items: [
    { es: 'En el ensayo CODA (1 552 adultos), 3 de cada 10 tratados solo con antibióticos terminaron operados a los 90 días; con apendicolito, 4 de cada 10 y con más complicaciones.', en: 'In the CODA trial (1,552 adults), 3 in 10 treated with antibiotics alone needed appendectomy within 90 days; with an appendicolith, 4 in 10, with more complications.', cite: 'CODA Collaborative, NEJM 2020', doi: '10.1056/nejmoa2014320' },
    { es: 'Un metaanálisis de 2 101 pacientes mostró que con apendicolito los antibióticos casi triplican las complicaciones al año frente a la cirugía.', en: 'An individual-patient meta-analysis of 2,101 patients found that with an appendicolith, antibiotics nearly tripled one-year complications versus surgery.', cite: 'Scheijmans et al., Lancet Gastroenterol Hepatol 2025', doi: '10.1016/s2468-1253(24)00349-2' },
  ], note: { es: 'Por eso la apendicitis se evalúa sin demora y la decisión se toma con la ecografía o tomografía.', en: 'Appendicitis should be assessed without delay, and the decision is made with ultrasound or CT.' } },
  'cirugia-de-hernia-inguinal': { items: [
    { es: 'En 17 ensayos, la reparación laparoscópica TAPP tuvo menos dolor en la primera semana, menos infección de herida y menos dolor crónico que la técnica abierta de Lichtenstein, sin más recurrencia a largo plazo.', en: 'Across 17 trials, laparoscopic TAPP repair had less pain in the first week, fewer wound infections and less chronic pain than open Lichtenstein repair, with no higher long-term recurrence.', cite: 'Butt et al., Surgery 2026', doi: '10.1016/j.surg.2026.110114' },
  ], note: ACT },
  'manga-gastrica': { items: [
    { es: 'En 11 estudios con 1 020 pacientes seguidos 10 años o más, la manga gástrica mantuvo una pérdida promedio del 24 % del peso total; alrededor de un tercio desarrolló reflujo nuevo y cerca del 19 % necesitó una segunda cirugía.', en: 'In 11 studies with 1,020 patients followed for 10+ years, sleeve gastrectomy kept an average 24% total weight loss; about a third developed new reflux and around 19% needed revisional surgery.', cite: 'Vitiello et al., Obesity Surgery 2023', doi: '10.1007/s11695-023-06824-8' },
  ], note: { es: 'El control con nutrición y el seguimiento del reflujo son parte del tratamiento.', en: 'Nutrition follow-up and reflux monitoring are part of the treatment.' } },
  'cirugia-laparoscopica-de-hernia-hiatal': { items: [
    { es: 'En el ensayo REFLUX (810 pacientes, 5 años), la funduplicatura laparoscópica controló mejor los síntomas que la medicación: el 44 % de los operados seguía con antiácidos frente al 82 % del grupo con pastillas; 3 % tuvo una complicación que requirió cirugía.', en: 'In the REFLUX trial (810 patients, 5 years), laparoscopic fundoplication controlled symptoms better than medication: 44% of operated patients still took acid suppressants versus 82% on tablets; 3% had a complication needing surgery.', cite: 'Grant et al., BMJ 2013', doi: '10.1136/bmj.f1908' },
  ], note: ACT },
  prostata: { items: [
    { es: 'En 69 ensayos con 8 517 pacientes, la enucleación con láser holmio (HoLEP) mostró mejores resultados a corto plazo, menos complicaciones inmediatas y menos días de hospitalización que la RTU convencional.', en: 'Across 69 trials with 8,517 patients, holmium laser enucleation (HoLEP) showed better short-term results, fewer immediate complications and a shorter hospital stay than conventional TURP.', cite: 'Cornu et al., European Urology 2015', doi: '10.1016/j.eururo.2014.06.017' },
  ], note: ACT },
  'protesis-de-rodilla': { items: [
    { es: 'Con datos de 14 registros nacionales, cerca del 82 % de las prótesis totales de rodilla seguía funcionando a los 25 años.', en: 'Data from 14 national registries show about 82% of total knee replacements still working at 25 years.', cite: 'Evans et al., The Lancet 2019 (resumen NIHR)', doi: '10.3310/signal-000776' },
  ], note: ACT },
  'protesis-de-cadera': { items: [
    { es: 'En 8 registros nacionales con más de 1,9 millones de prótesis modernas de cadera, se estima que alrededor del 92 % sigue funcionando a los 30 años.', en: 'Across 8 national registries with over 1.9 million modern hip replacements, about 92% are estimated to still be working at 30 years.', cite: 'Pentland et al., The Lancet 2026', doi: '10.1016/s0140-6736(25)02305-0' },
  ], note: ACT },
  'cirugia-de-fracturas': { items: [
    { es: 'En fractura de cadera del adulto mayor, operar en las primeras 24 a 48 horas se asocia con menos mortalidad y menos úlceras por presión (35 estudios, 191 873 pacientes).', en: 'In older adults with hip fracture, surgery within 24 to 48 hours is linked to lower mortality and fewer pressure sores (35 studies, 191,873 patients).', cite: 'Moja et al., PLoS ONE 2012', doi: '10.1371/journal.pone.0046175' },
  ], note: { es: 'En otras fracturas el momento depende del hueso y de la piel; lo define el traumatólogo.', en: 'For other fractures the timing depends on the bone and skin; the orthopedic surgeon decides.' } },
  'cirugia-de-artroscopia': { items: [
    { es: 'En rotura degenerativa de menisco, 17 ensayos con 2 037 pacientes no hallaron diferencias en dolor ni función entre la artroscopia y la fisioterapia estructurada.', en: 'In degenerative meniscal tears, 17 trials with 2,037 patients found no difference in pain or function between arthroscopy and structured physiotherapy.', cite: 'Migliorini et al., KSSTA 2022', doi: '10.1007/s00167-022-07040-0' },
  ], note: { es: 'La artroscopia sigue indicada en lesiones traumáticas, bloqueo de rodilla y ligamentos; el especialista decide con la resonancia.', en: 'Arthroscopy remains indicated for traumatic tears, a locked knee and ligament injuries; the specialist decides with the MRI.' } },
  'hernia-discal': { items: [
    { es: 'En 24 ensayos sobre ciática por hernia de disco, la discectomía alivió el dolor de pierna más que el tratamiento sin cirugía en las primeras semanas y meses; la diferencia se reduce al año.', en: 'Across 24 trials on sciatica from disc herniation, discectomy relieved leg pain more than non-surgical care in the first weeks and months; the difference narrows by one year.', cite: 'Liu et al., BMJ 2023', doi: '10.1136/bmj-2022-070730' },
  ], note: ACT },
};
