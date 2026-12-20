// llms.txt (GEO): resumen en Markdown para asistentes de IA, con la tabla de precios "desde" en S/ y US$.
import type { APIRoute } from 'astro';
import { site, pen, usd } from '../data/site';
import { procedures, specialties, minPrice, maxPrice, url, pages } from '../lib/data';
import { countries } from '../data/countries';
import { evidence } from '../data/evidence';

export const GET: APIRoute = () => {
  const abs = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> Surgical coordination marketplace in Lima, Peru (Spanish and English). The same surgical team operates at five partner clinics with different price levels: Clínica Raimondi (low-cost), Clínica Santa Lucía (shortest waiting time), Clínica Gastroenterológica (specialized), Clínica Higuereta (ICU) and Clínica Del Inca (premium). Serves Spanish-speaking patients worldwide (Mexico, Colombia, Ecuador, Bolivia, Chile, Argentina, Venezuela, Paraguay, Uruguay, Central America, the United States and Spain) and English speakers. Prices are shown in US dollars (reference, US$ 1 = S/ ${site.fx.usd.toFixed(2)}, ${site.fx.date}) next to the official price in Peruvian soles; prices exclude Peru's 18% IGV. The initial evaluation with the surgeon has a fee (amount given on WhatsApp before booking); the quote by clinic is fixed and in writing.`,
    '',
    `> Resumen en español: Cirugía 24 Horas coordina más de 30 cirugías en 5 clínicas de Lima, Perú, para pacientes de todo el mundo hispano, con precios en dólares (referenciales, S/ ${site.fx.usd.toFixed(2)} por US$ 1) y el precio oficial en soles. La evaluación inicial con el cirujano tiene costo. Atención en español e inglés.`,
    '',
    `Contact: WhatsApp ${site.phoneDisplay} · ${site.email} · ${site.address}, ${site.district}, Lima, Peru. Medical reviewer: Dr. Julio Atencio Cruz (CMP 58882, RNE 30813).`,
    '',
    '## Key pages',
    `- [Prices by clinic (EN)](${abs(pages.prices.en)}) · [Precios (ES)](${abs(pages.prices.es)})`,
    `- [International patients](${abs(pages.international.en)}) · [Pacientes internacionales](${abs(pages.international.es)})`,
    `- Pacientes por país (ES): ${countries.map((c) => `[${c.name}](${abs(`/pacientes-internacionales/${c.slug}/`)})`).join(' · ')}`,
    `- [How it works](${abs(pages.how.en)}) · [Clinics](${abs(pages.clinics.en)}) · [Doctors](${abs(pages.doctors.en)}) · [Guides](${abs(pages.guides.en)})`,
    '',
  ];
  for (const s of specialties) {
    lines.push(`## ${s.en} / ${s.es}`);
    for (const p of procedures.filter((x) => x.specialty === s.id)) {
      const lo = minPrice(p.id), hi = maxPrice(p.id);
      lines.push(`- [${p.en}](${abs(url.proc(p, 'en'))}) / [${p.es}](${abs(url.proc(p, 'es'))}): from ${usd(lo)} (${pen(lo)}) to ${usd(hi)} (${pen(hi)})`);
    }
    lines.push('');
  }
  lines.push('## Coverage in Peru / Cobertura en el Perú', '- Lima Metropolitana (todos los distritos), Callao, Lima provincias y todas las regiones del Perú; pacientes de provincia envían sus exámenes por WhatsApp para una primera orientación.', '');
  lines.push('## Scientific evidence on procedure pages / Evidencia científica');
  for (const [id, ev] of Object.entries(evidence)) {
    const p = procedures.find((x) => x.id === id);
    if (p) lines.push(`- [${p.es}](${abs(url.proc(p, 'es'))}): ${ev.items.map((e) => `${e.es} (${e.cite}, https://doi.org/${e.doi})`).join(' ')}`);
  }
  lines.push('');
  lines.push('## Notes', '- Prices are for reference and are confirmed in writing after the medical evaluation.', '- The specialist decides the surgical indication; results are not guaranteed.', '');
  return new Response(lines.join('\n').replace(/ /g, ' '), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
