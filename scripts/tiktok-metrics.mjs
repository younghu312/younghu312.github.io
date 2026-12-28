// Run locally after changing disclosure approvals. The website never reads the private file.
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const page = fileURLToPath(new URL('../work/tiktok.html', import.meta.url));
const config = join(homedir(), '.config', 'yang-hu-portfolio', 'tiktok-metrics.json');
const metrics = JSON.parse(readFileSync(config, 'utf8'));

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function outcomes(entries) {
  return entries.filter(entry => entry.approved === true).map(entry =>
    `<p class="case-metric"><strong>${escapeText(entry.value)}</strong> ${escapeText(entry.context)}</p>`
  );
}

function accuracyChart({ context, rows }) {
  const body = rows.map(([label, before, after]) => {
    const cells = [before, after].map(value => {
      if (!/^\d+(\.\d+)?$/.test(value) || Number(value) > 100) {
        throw new Error('Expected a percentage between 0 and 100.');
      }
      return `<td>${value}%<span aria-hidden="true" style="width: ${value}%"></span></td>`;
    });
    return `<tr><th scope="row">${escapeText(label)}</th>${cells.join('')}</tr>`;
  });
  return `<table class="case-accuracy">
            <caption>${escapeText(context)}</caption>
            <thead><tr><th scope="col">Asset</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
            <tbody>${body.join('')}</tbody>
          </table>`;
}

const sections = {
  impact: outcomes(metrics.impact),
  validation: outcomes(metrics.validation),
  delivery: outcomes(metrics.delivery),
  compliance: metrics.impact
    .filter(entry => entry.approved === true && entry.detail)
    .map(entry => `<p>${escapeText(entry.detail.replace('{value}', entry.value))}</p>`),
};
if (metrics.localization.approved === true) {
  sections.validation.push(accuracyChart(metrics.localization));
}

let html = readFileSync(page, 'utf8');
for (const [section, lines] of Object.entries(sections)) {
  const marker = `<!-- metrics:${section} -->`;
  const endMarker = `<!-- /metrics:${section} -->`;
  const start = html.indexOf(marker);
  const end = html.indexOf(endMarker);
  if (start < 0 || end <= start) throw new Error(`Missing metric markers for ${section}`);
  const indent = '\n          ';
  html = html.slice(0, start) + [marker, ...lines].join(indent) + indent + html.slice(end);
}

writeFileSync(page + '.tmp', html);
renameSync(page + '.tmp', page);
