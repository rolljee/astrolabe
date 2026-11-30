import React, { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { renderWithI18n, screen, userEvent } from '../../test/utils';
import DestinationInput from './DestinationInput';

function Harness() {
	const [value, setValue] = useState({ coords: '', moon: false });
	return <DestinationInput value={value} onChange={setValue} />;
}

describe('<DestinationInput />', () => {
	it('strips the brackets pasted from the game', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Harness />);
		const input = screen.getByRole('textbox', { name: /Coordinates/ });
		await user.click(input);
		await user.paste('[2:5:15]');
		expect(input).toHaveValue('2:5:15');
		expect(input).toHaveAttribute('aria-invalid', 'false');
	});

	it('flags malformed coordinates', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Harness />);
		const input = screen.getByRole('textbox', { name: /Coordinates/ });
		await user.type(input, '2:5');
		expect(input).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByText(/Invalid coordinates/)).toBeInTheDocument();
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
