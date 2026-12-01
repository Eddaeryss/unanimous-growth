// llms.txt — resumen del negocio en texto simple para asistentes de IA (formato llmstxt.org).
// Se genera desde src/data/services.ts para que siempre coincida con la página.
import { SITE, EMAIL, WHATSAPP, services, serviceUrl, generalFaqs } from '../data/services';

export function GET() {
    const lines: string[] = [];
    lines.push('# Unanimous Growth');
    lines.push('');
    lines.push('> Agencia digital en Saltillo, Coahuila, México. Ayudamos a negocios a crecer con páginas web, automatización con inteligencia artificial, marketing digital, publicidad en Meta Ads y Google Ads, branding y cobros digitales con control de caja.');
    lines.push('');
    lines.push(`- Sitio: ${SITE}`);
    lines.push(`- Ubicación: Saltillo, Coahuila, México`);
    lines.push(`- WhatsApp: +${WHATSAPP} (https://wa.me/${WHATSAPP})`);
    lines.push(`- Correo: ${EMAIL}`);
    lines.push('- Precios en pesos mexicanos (MXN).');
    lines.push('');
    lines.push('## Servicios');
    lines.push('');
    for (const s of services) {
        lines.push(`- [${s.name}](${SITE}${serviceUrl(s)}): ${s.summary}`);
    }
    for (const s of services) {
        lines.push('');
        lines.push(`## ${s.name}`);
        lines.push('');
        lines.push(s.intro);
        lines.push('');
        for (const f of s.features) lines.push(`- ${f.name}: ${f.price}`);
        if (s.note) lines.push(`- Nota: ${s.note}`);
        lines.push(`- Más información: ${SITE}${serviceUrl(s)}`);
    }
    lines.push('');
    lines.push('## Paquetes');
    lines.push('');
    lines.push('- Salto Digital: instalación $4,500 + mensualidad desde $350. Terminal configurada, cobros con QR/link/transferencia, app Caja Digital, reporte mensual y capacitación.');
    lines.push('- Piloto Automático: instalación $4,900 + mensualidad desde $600. Página web completa, atención 24/7 por WhatsApp y automatización inteligente.');
    lines.push('- Paquete Presencia: $2,500–$3,500 + mensualidad desde $400. Landing page, dominio, hosting y botón directo a WhatsApp.');
    lines.push('- The Growth: $7,500–$11,500 al mes. Meta Ads, manejo de redes sociales, automatización de ventas y branding.');
    lines.push('- Unanimous Enterprise: $25,000–$35,000. Branding de alta gama, web avanzada con SEO, recepcionista telefónica IA y cerrador inteligente con CRM.');
    lines.push('- Ecosistema Personalizado: cotización a medida.');
    lines.push(`- Ver paquetes: ${SITE}/servicios#paquetes`);
    lines.push('');
    lines.push('## Preguntas frecuentes');
    lines.push('');
    for (const f of generalFaqs) {
        lines.push(`- ${f.q} ${f.a}`);
    }
    lines.push('');
    return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
