import React, { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { coordsBoxes, coordsValue, renderWithI18n, screen, userEvent } from '../../test/utils';
import DestinationInput from './DestinationInput';

function Harness() {
	const [value, setValue] = useState({ coords: '', moon: false });
	return <DestinationInput value={value} onChange={setValue} />;
}

describe('<DestinationInput />', () => {
	it('strips the brackets pasted from the game', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Harness />);
		const boxes = coordsBoxes(/Coordinates/);
		await user.click(boxes[0]);
		await user.paste('[2:5:15]');
		expect(coordsValue(/Coordinates/)).toBe('2:5:15');
		boxes.forEach((box) => expect(box).toHaveAttribute('aria-invalid', 'false'));
	});

	it('flags incomplete coordinates', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Harness />);
		const boxes = coordsBoxes(/Coordinates/);
		await user.type(boxes[0], '2:5');
		expect(boxes[2]).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByText(/Incomplete coordinates/)).toBeInTheDocument();
	});

	it('switches between planet and moon', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Harness />);
		const moon = screen.getByRole('button', { name: 'Moon' });
		expect(moon).toHaveAttribute('aria-pressed', 'false');
		await user.click(moon);
		expect(moon).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByRole('button', { name: 'Planet' })).toHaveAttribute('aria-pressed', 'false');
	});
});
