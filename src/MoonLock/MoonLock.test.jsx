import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderView, screen, userEvent, waitFor } from '../test/utils';
import MoonLock from './MoonLock';
import { fetchServerData, fetchUniverses } from '../api/ogame';

vi.mock('../api/ogame', () => ({
	fetchUniverses: vi.fn(),
	fetchServerData: vi.fn(),
	ApiError: class ApiError extends Error {},
}));
vi.mock('copy-to-clipboard', () => ({ default: vi.fn() }));

const UNIVERSES = [
	{ language: 'en', number: 101, name: 'Quantum' },
	{ language: 'fr', number: 172, name: 'Tucana' },
];

const TUCANA = {
	name: 'Tucana',
	number: 172,
	language: 'fr',
	galaxies: 7,
	systems: 499,
	debrisFactor: 0.5,
};

beforeEach(() => {
	vi.clearAllMocks();
	fetchUniverses.mockResolvedValue(UNIVERSES);
	fetchServerData.mockResolvedValue(TUCANA);
});

describe('<MoonLock />', () => {
	it('says which part of the coordinates is out of the universe', async () => {
		const user = userEvent.setup();
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await screen.findByText(/to 7:499:15/);
		await user.type(screen.getByLabelText(/^Position/), '9:212:8');
		expect(screen.getByText('Galaxy out of the universe: it only has 7.')).toBeInTheDocument();
		expect(screen.getByLabelText(/^Position/)).toHaveAttribute('aria-invalid', 'true');
	});

	it('asks for coordinates before computing anything', async () => {
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		expect(screen.getByText(/Enter valid coordinates/)).toBeInTheDocument();
	});

	it('shows the ships to blow up and links to the galaxy view', async () => {
		const user = userEvent.setup();
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());

		await user.type(screen.getByLabelText(/Position/), '4:212:8');

		const link = await screen.findByRole('link', { name: '4:212:8' });
		expect(link).toHaveAttribute(
			'href',
			'https://s172-fr.ogame.gameforge.com/game/index.php' +
				'?page=ingame&component=galaxy&galaxy=4&system=212&position=8',
		);
		expect(screen.getByText('1.000')).toBeInTheDocument();
		expect(screen.getByText('Light Fighter')).toBeInTheDocument();
		expect(screen.getByText('4.000')).toBeInTheDocument();
		expect(screen.getByText('Espionage Probe')).toBeInTheDocument();
	});

	it('names the ships in the interface language', async () => {
		const user = userEvent.setup();
		renderView(<MoonLock />, { lang: 'fr' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());

		await user.type(screen.getByLabelText(/Position/), '4:212:8');

		expect(await screen.findByText('Chasseur léger')).toBeInTheDocument();
		expect(screen.getByText("Sonde d'espionnage")).toBeInTheDocument();
	});

	it('needs fewer ships in a universe with more debris', async () => {
		const user = userEvent.setup();
		fetchServerData.mockResolvedValue({ ...TUCANA, debrisFactor: 1 });
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());

		await user.type(screen.getByLabelText(/Position/), '4:212:8');

		expect(await screen.findByText('500')).toBeInTheDocument();
		expect(screen.getByText('Ship debris: 100%')).toBeInTheDocument();
	});

	it('copies the link', async () => {
		const user = userEvent.setup();
		const copy = (await import('copy-to-clipboard')).default;
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());
		await user.type(screen.getByLabelText(/Position/), '4:212:8');

		await user.click(screen.getByRole('button', { name: 'Copy the link' }));

		expect(copy).toHaveBeenCalledWith(expect.stringContaining('galaxy=4&system=212&position=8'));
	});

	it('rejects coordinates the universe cannot hold', async () => {
		const user = userEvent.setup();
		renderView(<MoonLock />, { lang: 'en' });
		await waitFor(() => expect(fetchServerData).toHaveBeenCalled());

		await user.type(screen.getByLabelText(/Position/), '9:1:1');

		expect(screen.getByText(/Enter valid coordinates/)).toBeInTheDocument();
	});

	it('reports a failure to load the universe settings', async () => {
		fetchServerData.mockRejectedValue(new Error('upstream responded 503'));
		renderView(<MoonLock />, { lang: 'en' });

		const alert = await screen.findByRole('alert');
		expect(alert).toHaveTextContent(/request failed|requête a échoué/);
		// The universe is picked: the result must not ask for one.
		expect(screen.queryByText(/Pick a universe/)).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
	});
});
