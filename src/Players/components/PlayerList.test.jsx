import React, { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { renderWithI18n, screen, userEvent } from '../../test/utils';
import PlayerList, { RENDER_LIMIT } from './PlayerList';

const roster = (count) =>
	Array.from({ length: count }, (_, i) => ({
		id: String(i + 1),
		name: `Player ${String(i + 1).padStart(3, '0')}`,
		alliance: null,
		status: {},
		planets: [],
	}));

const props = { total: 450, filters: {}, selection: {}, selectedId: null, onSelect: () => {} };

describe('<PlayerList />', () => {
	it('paints a first page, then more on demand', async () => {
		const user = userEvent.setup();
		renderWithI18n(<PlayerList {...props} players={roster(450)} />);
		expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(RENDER_LIMIT);

		await user.click(screen.getByRole('button', { name: 'Show 200 more' }));
		expect(screen.getByText('Player 400')).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'Show 50 more' }));
		expect(screen.getByText('Player 450')).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: /more$/ })).not.toBeInTheDocument();
	});

	it('goes back to the first page for another list', async () => {
		const user = userEvent.setup();
		const long = roster(450);
		const short = roster(300);
		function Harness() {
			const [players, setPlayers] = useState(long);
			return (
				<>
					<button type="button" onClick={() => setPlayers(short)}>
						filter
					</button>
					<PlayerList {...props} players={players} />
				</>
			);
		}
		renderWithI18n(<Harness />);
		await user.click(screen.getByRole('button', { name: 'Show 200 more' }));
		expect(screen.getByText('Player 400')).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'filter' }));
		expect(screen.queryByText('Player 201')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Show 100 more' })).toBeInTheDocument();
	});
});
