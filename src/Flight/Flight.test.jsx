import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, renderView, screen, userEvent, waitFor } from '../test/utils';
import { I18nProvider } from '../i18n/I18nContext';
import { UniverseProvider } from '../universe/UniverseContext';
import Flight from './Flight';
import { fetchServerData, fetchUniverses } from '../api/ogame';

vi.mock('../api/ogame', () => ({
	fetchUniverses: vi.fn(),
	fetchServerData: vi.fn(),
	ApiError: class ApiError extends Error {},
}));

const UNIVERSES = [{ language: 'fr', number: 282, name: 'Astrid' }];

const ASTRID = {
	name: 'Astrid',
	number: 282,
	language: 'fr',
	galaxies: 6,
	systems: 499,
	donutGalaxy: 1,
	donutSystem: 1,
	speedFleetPeaceful: 2,
	speedFleetWar: 2,
	speedFleetHolding: 2,
};

beforeEach(() => {
	vi.clearAllMocks();
	fetchUniverses.mockResolvedValue(UNIVERSES);
	fetchServerData.mockResolvedValue(ASTRID);
});

async function fillRoute(user, { from = /^From/, to = /^To/ } = {}) {
	// Pasted from the game, brackets included.
	await user.clear(screen.getByLabelText(from));
	await user.paste('[2:106:15]');
	expect(screen.getByLabelText(from)).toHaveValue('2:106:15');
	await user.clear(screen.getByLabelText(to));
	await user.type(screen.getByLabelText(to), '2:110:16');
}

describe('<Flight />', () => {
	it('names the field and the part of the coordinates that is wrong', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await screen.findByText(/to 6:499:16/);
		await user.clear(screen.getByLabelText(/^To/));
		await user.type(screen.getByLabelText(/^To/), '2:600:1');
		expect(
			screen.getByText('To: System out of the universe: there are only 499 per galaxy.'),
		).toBeInTheDocument();
		expect(screen.getByLabelText(/^To/)).toHaveAttribute('aria-invalid', 'true');
	});

	it('starts with an empty route instead of a made-up one', async () => {
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		expect(screen.getByLabelText(/^From/)).toHaveValue('');
		expect(screen.getByLabelText(/^To/)).toHaveValue('');
		expect(await screen.findByText(/once both coordinates are filled in/)).toBeInTheDocument();
	});

	it('remembers the route, the techs and the class for the next visit', async () => {
		const user = userEvent.setup();
		const { unmount } = renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await fillRoute(user);
		await user.type(screen.getByLabelText(/^Hyperspace/), '12');
		await user.click(screen.getByRole('button', { name: 'General' }));
		unmount();

		// renderView forgets the universe; the picker lands on the same one.
		localStorage.setItem('og_ui_universe', JSON.stringify({ lang: 'fr', universe: '282' }));
		render(
			<I18nProvider>
				<UniverseProvider>
					<Flight />
				</UniverseProvider>
			</I18nProvider>,
		);
		expect(screen.getByLabelText(/^From/)).toHaveValue('2:106:15');
		expect(screen.getByLabelText(/^To/)).toHaveValue('2:110:16');
		expect(screen.getByLabelText(/^Hyperspace/)).toHaveValue('12');
		expect(screen.getByRole('button', { name: 'General' })).toHaveAttribute('aria-pressed', 'true');
	});

	it('asks for both coordinates before showing durations', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await user.clear(screen.getByLabelText(/^To/));
		expect(await screen.findByText(/once both coordinates are filled in/)).toBeInTheDocument();
	});

	it('hides the mission when the universe has one fleet speed', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await fillRoute(user);
		expect(await screen.findByText(/universe ×2/)).toBeInTheDocument();
		expect(screen.queryByRole('group', { name: /^Mission/ })).not.toBeInTheDocument();
	});

	it('offers the mission with its speed when the universe has several', async () => {
		const user = userEvent.setup();
		fetchServerData.mockResolvedValue({ ...ASTRID, speedFleetWar: 3, speedFleetHolding: 1 });
		renderView(<Flight />, { lang: 'fr' });
		expect(await screen.findByRole('button', { name: 'Guerre ×3' })).toHaveAttribute('aria-pressed', 'true');
		await fillRoute(user, { from: /^Départ/, to: /^Arrivée/ });
		expect(screen.getByText(/univers ×3/)).toBeInTheDocument();
		await user.click(screen.getByRole('button', { name: 'Pacifique ×2' }));
		expect(screen.getByText(/univers ×2/)).toBeInTheDocument();
	});

	it('picks the slowest ship by its picture', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		const probe = screen.getByRole('button', { name: 'Espionage Probe' });
		expect(probe.querySelector('img')).toHaveAttribute('src', '/ogame/ships/210.webp');
		await user.click(probe);
		expect(probe).toHaveAttribute('aria-pressed', 'true');
	});

	it('lists a duration for every speed step', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await fillRoute(user);

		expect(await screen.findByText('100 %')).toBeInTheDocument();
		expect(screen.getByText('10 %')).toBeInTheDocument();
		expect(screen.queryByText('95 %')).not.toBeInTheDocument();
		expect(screen.getByText(/Distance 3\.080/)).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'General' }));
		expect(screen.getByText('95 %')).toBeInTheDocument();
	});

	it('speeds the ship up with the life form bonuses', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await fillRoute(user);
		// Light Fighter, no drive: speed 12 500.
		await user.click(screen.getByRole('button', { name: 'Light Fighter' }));
		expect(await screen.findByText(/speed 12\.500 /)).toBeInTheDocument();
		expect(screen.queryByLabelText('Class bonus (%)')).not.toBeInTheDocument();

		await user.type(screen.getByLabelText('Ship speed (%)'), '10');
		expect(screen.getByText(/speed 13\.750 /)).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'General' }));
		await user.type(screen.getByLabelText('Class bonus (%)'), '20');
		// 12 500 × (1 + 1 × 1.2 + 0.1)
		expect(screen.getByText(/speed 28\.750 /)).toBeInTheDocument();
	});

	it('hands a clicked duration to the clock calculator', async () => {
		const user = userEvent.setup();
		renderView(<Flight />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await fillRoute(user);

		const time = screen.getByLabelText('Time');
		await user.clear(time);
		await user.type(time, '03.11.2026 21:00:00');

		const [first] = await screen.findAllByTitle('Use in the clock calculator');
		await user.click(first);
		expect(screen.getByLabelText('Duration')).toHaveValue(first.textContent);
		expect(screen.getByText(/Result:/)).toBeInTheDocument();
	});

	it('runs the clock without a universe', async () => {
		const user = userEvent.setup();
		fetchUniverses.mockResolvedValue([]);
		renderView(<Flight />, { lang: 'fr' });

		const time = screen.getByLabelText('Heure');
		await user.clear(time);
		await user.type(time, '03.11.2026 21:00:00');
		await user.type(screen.getByLabelText('Durée'), '3h 30m');

		expect(screen.getByText('mer. 04.11.2026 00:30:00')).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: '− Retirer' }));
		expect(screen.getByText('mar. 03.11.2026 17:30:00')).toBeInTheDocument();
	});
});
