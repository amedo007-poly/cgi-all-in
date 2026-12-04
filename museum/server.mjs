import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { exhibits, factors, guideForDraw, lives, localGuide, resolveDraw } from './archive.js';

const files = new Map([
  ['/cgi-all-in/', ['../index.html', 'text/html']],
  ['/', ['index.html', 'text/html']],
  ['/styles.css', ['styles.css', 'text/css']],
  ['/museum.js', ['museum.js', 'text/javascript']],
  ['/archive.js', ['archive.js', 'text/javascript']],
]);
const { GUIDE_BASE_URL, GUIDE_MODEL, GUIDE_API_KEY } = process.env;

function send(response, status, type, body) {
  response.writeHead(status, { 'Content-Type': `${type}; charset=utf-8`, 'X-Content-Type-Options': 'nosniff' });
  response.end(body);
}

function guideInput(input) {
  if (input?.draw !== undefined) {
    const cards = resolveDraw(input.draw);
    if (!cards) return null;
    const context = Object.fromEntries(factors.map(({ label }, index) => [label, `${cards[index].label} : ${cards[index].detail}`]));
    return { context, fallback: guideForDraw(cards) };
  }
  const life = lives.find(({ id }) => id === input?.lifeId);
  if (!life || typeof input.alternate !== 'boolean') return null;
  return {
    context: { scenario: life.scenario, support: life.support, resources: life.resources[Number(input.alternate)] },
    fallback: localGuide(life, input.alternate),
  };
}

async function recommend({ context, fallback }) {
  if (!GUIDE_BASE_URL || !GUIDE_MODEL || !GUIDE_API_KEY) return fallback;

  try {
    const url = new URL(`${GUIDE_BASE_URL.replace(/\/+$/, '')}/chat/completions`);
    const upstream = await fetch(url, {
      method: 'POST',
      redirect: 'error',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GUIDE_API_KEY}` },
      signal: AbortSignal.timeout(7000),
      body: JSON.stringify({
        model: GUIDE_MODEL,
        messages: [
          {
            role: 'system',
            content: 'Tu es le guide francophone d’un musée fictif. Choisis une exposition du catalogue. Relie son intérêt concret à au moins deux éléments du portrait. Le budget du moment est indépendant du milieu social. Réponds en JSON brut avec exhibitId (un identifiant du catalogue), reason (ton explication en tutoyant le visiteur) et limit (une limite issue de la fiche). N’invente pas de faits.',
          },
          {
            role: 'user',
            content: JSON.stringify({ ...context, exhibits }),
          },
        ],
      }),
    });
    if (!upstream.ok) return fallback;
    const result = await upstream.json();
    const content = result.choices?.[0]?.message?.content?.trim();
    const guide = JSON.parse(content?.replace(/^```(?:json)?\s*|\s*```$/g, ''));
    if (!exhibits.some(({ id }) => id === guide.exhibitId) ||
        ![guide.reason, guide.limit].every((text) => typeof text === 'string' && text.trim() && text.length <= 350)) {
      return fallback;
    }
    return { exhibitId: guide.exhibitId, reason: guide.reason, limit: guide.limit, source: 'ai' };
  } catch {
    return fallback;
  }
}

const port = Number(process.env.PORT || 3000);
createServer(async (request, response) => {
  const path = request.url.split('?')[0];
  if (path === '/api/guide' && request.method === 'POST') {
    let body = '';
    let bytes = 0;
    try {
      for await (const chunk of request) {
        bytes += chunk.length;
        if (bytes <= 1024) body += chunk.toString();
      }
      if (bytes > 1024) return send(response, 413, 'application/json', '{"error":"Requête trop longue."}');
      const input = guideInput(JSON.parse(body));
      if (!input) {
        return send(response, 400, 'application/json', '{"error":"Carte inconnue."}');
      }
      const guide = await recommend(input);
      return send(response, 200, 'application/json', JSON.stringify(guide));
    } catch {
      return send(response, 400, 'application/json', '{"error":"Requête invalide."}');
    }
  }
  if (request.method === 'GET' && files.has(path)) {
    const [filename, type] = files.get(path);
    try {
      return send(response, 200, type, await readFile(new URL(filename, import.meta.url)));
    } catch {
      return send(response, 500, 'text/plain', 'Impossible de charger cette page.');
    }
  }
  return send(response, 404, 'text/plain', 'Page introuvable.');
}).listen(port, () => console.log(`Archives 2046 : http://localhost:${port}`));
