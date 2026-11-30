import { RESOURCE_ORDER, RESOURCE_META, prettify } from './resources';
import { parseCoordinates, formatCoordinates, galaxyUrl } from '../components/galaxy';

const short = (r, t) => t(`${RESOURCE_META[r].labelKey}.short`);

// The share of the two received resources, in canonical order: "70/30".
export function formatSplit(selected, percents) {
	const [a, b] = RESOURCE_ORDER.filter((r) => r !== selected);
	return `${percents[a] || 0}/${percents[b] || 0}`;
}

// Their initials, in the same order: "M/C".
export function splitLetters(selected, t) {
	return RESOURCE_ORDER.filter((r) => r !== selected)
		.map((r) => short(r, t))
		.join('/');
}

// Where the other player delivers, or null while the coordinates are missing
// or malformed. `url` opens that system in the galaxy view of the picked
// universe; it is null when no universe is picked.
export function resolveDestination(destination, selection) {
	const coords = parseCoordinates(destination?.coords ?? '');
	if (!coords) return null;
	const url =
		selection?.universe && selection?.lang
			? galaxyUrl({ universe: selection.universe, lang: selection.lang, ...coords })
			: null;
	return { label: formatCoordinates(coords), moon: destination.moon === true, url };
}

// The text pasted into Discord. Bold (Markdown) on what the other trader
// checks first, the rate and the proportion; the coordinates are a masked
// link to the galaxy view, its <url> form keeps Discord from adding a preview.
export function buildSummary({ selected, amount, rate, percents, outputs, destination, selection }, t) {
	const received = RESOURCE_ORDER.filter((r) => r in outputs)
		.map((r) => `${prettify(outputs[r])} ${short(r, t)}`)
		.join(' / ');
	const lines = [
		`${t('copy.trade')} ${prettify(amount)} ${short(selected, t)} (**${rate}**)`,
		`${t('copy.against')} ${received} (**${formatSplit(selected, percents)}**)`,
	];
	const where = resolveDestination(destination, selection);
	if (where) {
		const coords = where.url ? `[[${where.label}]](<${where.url}>)` : `[${where.label}]`;
		lines.push(`${t('copy.delivery')} ${coords} (${t(where.moon ? 'copy.moon' : 'copy.planet')})`);
	}
	return lines.join('\n');
}
