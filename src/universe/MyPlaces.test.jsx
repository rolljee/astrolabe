import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderView, screen, userEvent, waitFor } from '../test/utils';
import { fetchRoster, fetchUniverses } from '../api/ogame';
import MyPlaces, { clearRosterCache, placesOf } from './MyPlaces';

vi.mock('../api/ogame', () => ({
	fetchUniverses: vi.fn(),
	fetchRoster: vi.fn(),
	ApiError: class ApiError extends Error {},
}));

const UNIVERSES = [{ language: 'fr', number: 282, name: 'Astrid' }];

const ROSTER = {
	players: [
		{
			id: '102378',
			name: 'Rolljee',
			alliance: null,
			planets: [
				{ coords: '2:106:15', moon: true },
				{ coords: '3:42:8', moon: false },
			],
		},
		{ id: '7', name: 'Rollo', alliance: null, planets: [{ coords: '1:1:1', moon: false }] },
	],
};

beforeEach(() => {
	vi.clearAllMocks();
	clearRosterCache();
	fetchUniverses.mockResolvedValue(UNIVERSES);
	fetchRoster.mockResolvedValue(ROSTER);
});

// A coordinates field as the tools have it, with the shortcuts under it.
function Field({ moons }) {
	const [value, setValue] = useState({ coords: '' });
	return (
		<>
			<output aria-label="picked">{value.coords}</output>
			<MyPlaces moons={moons} current={value} onPick={setValue} />
		</>
	);
}

async function pickPlayer(user) {
	await user.click(await screen.findByRole('button', { name: 'My planets: pick my player' }));
	const field = await screen.findByRole('combobox', { name: /My player/ });
	await user.type(field, 'Rollj');
	await user.click(await screen.findByRole('option', { name: /Rolljee/ }));
}

describe('placesOf', () => {
	const player = ROSTER.players[0];

	it('lists one shortcut per planet', () => {
		expect(placesOf(player)).toEqual([
			{ coords: '2:106:15', hasMoon: false },
			{ coords: '3:42:8', hasMoon: false },
		]);
	});

	it('flags the moons when asked to', () => {
		expect(placesOf(player, 'mark').map(({ hasMoon }) => hasMoon)).toEqual([true, false]);
	});
});

describe('<MyPlaces />', () => {
	it('offers to pick the player, then their planets fill the field', async () => {
		const user = userEvent.setup();
		renderView(<Field />, { lang: 'en' });
		await pickPlayer(user);

		const list = await screen.findByRole('combobox', { name: 'My planets' });
		expect(screen.getByRole('option', { name: 'Rolljee’s planets…' })).toBeInTheDocument();
		await user.selectOptions(list, '3:42:8');
		expect(screen.getByLabelText('picked')).toHaveTextContent('3:42:8');
		expect(list).toHaveValue('3:42:8');
	});

	it('says which planets already have a moon', async () => {
		const user = userEvent.setup();
		renderView(<Field moons="mark" />, { lang: 'en' });
		await pickPlayer(user);
		expect(await screen.findByRole('option', { name: '2:106:15 · moon' })).toBeInTheDocument();
		expect(screen.getByRole('option', { name: '3:42:8' })).toBeInTheDocument();
	});

	it('remembers the player and loads the roster once for every field', async () => {
		const user = userEvent.setup();
		renderView(
			<>
				<Field />
				<Field />
			</>,
			{ lang: 'en' },
		);
		await user.click((await screen.findAllByRole('button', { name: 'My planets: pick my player' }))[0]);
		await user.type(await screen.findByRole('combobox', { name: /My player/ }), 'Rollj');
		await user.click(await screen.findByRole('option', { name: /Rolljee/ }));

		// The other field shows the planets too, from the same roster.
		await waitFor(() => expect(screen.getAllByRole('combobox', { name: 'My planets' })).toHaveLength(2));
		expect(fetchRoster).toHaveBeenCalledTimes(1);
		expect(JSON.parse(localStorage.getItem('og_ui_home@fr-282'))).toEqual({ id: '102378', name: 'Rolljee' });
	});

	it('dates the positions, which Gameforge refreshes weekly', async () => {
		const user = userEvent.setup();
		// 26 Nov 2026, 12:33 UTC
		fetchRoster.mockResolvedValue({ ...ROSTER, coordsTimestamp: 1795696429 });
		renderView(<Field />, { lang: 'en' });
		await pickPlayer(user);
		expect(await screen.findByText(/Positions as of .*26.*refreshed weekly/)).toBeInTheDocument();
	});

	it('can forget the player', async () => {
		const user = userEvent.setup();
		renderView(<Field />, { lang: 'en' });
		await pickPlayer(user);

		await user.click(await screen.findByRole('button', { name: 'Change' }));
		await user.click(screen.getByRole('button', { name: 'Forget my player' }));
		expect(screen.getByRole('button', { name: 'My planets: pick my player' })).toBeInTheDocument();
	});

	it('falls back to typing when the roster is unreachable', async () => {
		const user = userEvent.setup();
		fetchRoster.mockRejectedValue(new Error('down'));
		renderView(<Field />, { lang: 'en' });
		await user.click(await screen.findByRole('button', { name: 'My planets: pick my player' }));
		expect(await screen.findByText(/type the coordinates by hand/)).toBeInTheDocument();
	});
});
