import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, renderWithI18n, screen, userEvent } from '../../test/utils';
import { I18nProvider } from '../../i18n/I18nContext';
import { UNIVERSE_STORAGE_KEY, UniverseProvider } from '../../universe/UniverseContext';
import ResultPanel from './ResultPanel';
import { RESOURCES } from '../../components/constants';

vi.mock('copy-to-clipboard', () => ({ default: vi.fn() }));
const copy = (await import('copy-to-clipboard')).default;

const props = {
	selected: RESOURCES.deut,
	amount: '10000',
	rate: '2:1.5:1',
	percents: { metal: 70, crystal: 30, deut: 0 },
	outputs: { metal: 10000, crystal: 7500 },
	destination: { coords: '', moon: false },
};

describe('<ResultPanel />', () => {
	it('prompts for an amount when there is nothing to show', () => {
		renderWithI18n(<ResultPanel {...props} amount="" outputs={{}} />);
		expect(screen.getByText('Enter an amount to see the result.')).toBeInTheDocument();
	});

	it('stays empty when outputs exist but the amount is zero', () => {
		renderWithI18n(<ResultPanel {...props} amount="0" />);
		expect(screen.getByText('Enter an amount to see the result.')).toBeInTheDocument();
	});

	it('lists the received resources, formatted', () => {
		renderWithI18n(<ResultPanel {...props} />);
		expect(screen.getByText('10.000')).toBeInTheDocument();
		expect(screen.getByText('7.500')).toBeInTheDocument();
	});

	it('lists them in canonical order and skips the traded resource', () => {
		renderWithI18n(<ResultPanel {...props} />);
		const names = screen
			.getAllByText(/^(Metal|Crystal|Deuterium)$/)
			.map((node) => node.textContent);
		expect(names).toEqual(['Metal', 'Crystal']);
	});

	it('recalls what was traded', () => {
		renderWithI18n(<ResultPanel {...props} />);
		expect(screen.getByText('10.000 Deuterium')).toBeInTheDocument();
	});

	it('copies a summary of the trade', async () => {
		const user = userEvent.setup();
		renderWithI18n(<ResultPanel {...props} />);

		await user.click(screen.getByRole('button', { name: 'Copy summary' }));

		expect(copy).toHaveBeenCalledOnce();
		const text = copy.mock.calls[0][0];
		expect(text).toBe(
			['Trade: 10.000 D (**2:1.5:1**)', 'Against: 10.000 M / 7.500 C (**70/30**)'].join('\n'),
		);
	});

	it('adds the delivery point to the summary and the panel', async () => {
		const user = userEvent.setup();
		renderWithI18n(<ResultPanel {...props} destination={{ coords: '2:5:15', moon: true }} />);

		expect(screen.getByText(/\[2:5:15\] \(moon\)/)).toBeInTheDocument();
		await user.click(screen.getByRole('button', { name: 'Copy summary' }));
		expect(copy.mock.lastCall[0]).toMatch(/\nDeliver to: \[2:5:15\] \(moon\)$/);
	});

	it('links the delivery point to the galaxy view of the picked universe', () => {
		// renderWithI18n forgets the universe; pick one the way a visitor would have.
		localStorage.setItem('og_ui_lang', 'en');
		localStorage.setItem(UNIVERSE_STORAGE_KEY, JSON.stringify({ lang: 'fr', universe: '282' }));
		render(
			<I18nProvider>
				<UniverseProvider>
					<ResultPanel {...props} destination={{ coords: '2:5:15', moon: false }} />
				</UniverseProvider>
			</I18nProvider>,
		);
		expect(screen.getByRole('link', { name: '[2:5:15]' })).toHaveAttribute(
			'href',
			expect.stringContaining('s282-fr.ogame.gameforge.com/game/index.php?page=ingame&component=galaxy&galaxy=2&system=5&position=15'),
		);
	});

	it('leaves malformed coordinates out', () => {
		renderWithI18n(<ResultPanel {...props} destination={{ coords: '2:5', moon: false }} />);
		expect(screen.queryByText(/Deliver to/)).not.toBeInTheDocument();
	});

	it('shows the split next to the rate', () => {
		renderWithI18n(<ResultPanel {...props} />);
		expect(screen.getByText(/70\/30 M\/C/)).toBeInTheDocument();
	});

	it('confirms the copy to the user', async () => {
		const user = userEvent.setup();
		renderWithI18n(<ResultPanel {...props} />);

		await user.click(screen.getByRole('button', { name: 'Copy summary' }));

		expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument();
	});
});
