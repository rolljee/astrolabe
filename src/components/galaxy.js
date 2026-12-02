// Coordinates and galaxy links, shared by every view that shows a position.

export const MAX_POSITION = 15;

// Accepts `1:2:3`, with or without spaces around the separators. A fleet can
// also fly to position 16, the expedition slot: pass `maxPosition` to allow it.
export function parseCoordinates(raw, { galaxies, systems, maxPosition = MAX_POSITION } = {}) {
	const parts = String(raw).trim().split(':');
	if (parts.length !== 3) return null;

	const [galaxy, system, position] = parts.map((part) => Number(part.trim()));
	if (![galaxy, system, position].every((n) => Number.isInteger(n) && n > 0)) return null;
	if (galaxies && galaxy > galaxies) return null;
	if (systems && system > systems) return null;
	if (position > maxPosition) return null;

	return { galaxy, system, position };
}

// What is wrong with typed coordinates, so the message can say which part:
// null when they are fine, or when nothing is typed (not an error yet).
export function coordinatesProblem(raw, { galaxies, systems, maxPosition = MAX_POSITION } = {}) {
	const text = String(raw ?? '').trim();
	if (text === '') return null;
	const parts = text.split(':');
	if (parts.length !== 3) return { key: 'format' };

	const [galaxy, system, position] = parts.map((part) => Number(part.trim()));
	if (![galaxy, system, position].every((n) => Number.isInteger(n) && n > 0)) return { key: 'format' };
	if (galaxies && galaxy > galaxies) return { key: 'galaxy', max: galaxies };
	if (systems && system > systems) return { key: 'system', max: systems };
	if (position > maxPosition) return { key: 'position', max: maxPosition };
	return null;
}

export function formatCoordinates({ galaxy, system, position }) {
	return `${galaxy}:${system}:${position}`;
}

// Deep link into the galaxy view of the universe. Only useful to someone
// already logged in, which is exactly who asks for it.
export function galaxyUrl({ universe, lang, galaxy, system, position }) {
	return (
		`https://s${universe}-${lang}.ogame.gameforge.com/game/index.php` +
		`?page=ingame&component=galaxy&galaxy=${galaxy}&system=${system}&position=${position}`
	);
}
