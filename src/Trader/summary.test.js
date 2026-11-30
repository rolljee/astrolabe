import { describe, it, expect } from 'vitest';
import { translations } from '../i18n/translations';
import { RESOURCES } from '../components/constants';
import { buildSummary, formatSplit, splitLetters, resolveDestination } from './summary';

const t = (key) => translations.fr[key];
const selection = { lang: 'fr', universe: '282' };

describe('formatSplit / splitLetters', () => {
	it('follows the canonical order of the two received resources', () => {
		expect(formatSplit(RESOURCES.deut, { metal: 70, crystal: 30, deut: 0 })).toBe('70/30');
		expect(splitLetters(RESOURCES.deut, t)).toBe('M/C');
		expect(formatSplit(RESOURCES.metal, { metal: 0, crystal: 40, deut: 60 })).toBe('40/60');
		expect(splitLetters(RESOURCES.metal, t)).toBe('C/D');
		expect(splitLetters(RESOURCES.crystal, t)).toBe('M/D');
	});
});

describe('resolveDestination', () => {
	it('links the coordinates to the galaxy view', () => {
		expect(resolveDestination({ coords: '2:15:5', moon: true }, selection)).toEqual({
			label: '2:15:5',
			moon: true,
			url: 'https://s282-fr.ogame.gameforge.com/game/index.php?page=ingame&component=galaxy&galaxy=2&system=15&position=5',
		});
	});

	it('has no link without a picked universe', () => {
		expect(resolveDestination({ coords: '2:15:5', moon: false }, { lang: '', universe: '' }).url).toBeNull();
	});

	it('returns null for missing or malformed coordinates', () => {
		expect(resolveDestination({ coords: '', moon: false }, selection)).toBeNull();
		expect(resolveDestination({ coords: '2:5:16', moon: false }, selection)).toBeNull();
		expect(resolveDestination(undefined, selection)).toBeNull();
	});
});

describe('buildSummary', () => {
	it('writes a Discord-ready summary in French', () => {
		const text = buildSummary(
			{
				selected: RESOURCES.deut,
				amount: '100000000',
				rate: '3:2:1',
				percents: { metal: 70, crystal: 30, deut: 0 },
				outputs: { metal: 500000000, crystal: 100000000 },
				destination: { coords: '2:15:5', moon: false },
				selection,
			},
			t,
		);
		expect(text).toBe(
			[
				'Échange : 100.000.000 D (**3:2:1**)',
				'Contre : 500.000.000 M / 100.000.000 C (**70/30**)',
				'Livraison : [[2:15:5]](<https://s282-fr.ogame.gameforge.com/game/index.php?page=ingame&component=galaxy&galaxy=2&system=15&position=5>) (planète)',
			].join('\n'),
		);
	});

	it('keeps plain coordinates without a universe', () => {
		const text = buildSummary(
			{
				selected: RESOURCES.metal,
				amount: '1000',
				rate: '2:1.5:1',
				percents: { metal: 0, crystal: 50, deut: 50 },
				outputs: { crystal: 375, deut: 250 },
				destination: { coords: '1:2:3', moon: true },
				selection: null,
			},
			t,
		);
		expect(text.split('\n')[2]).toBe('Livraison : [1:2:3] (lune)');
	});
});
