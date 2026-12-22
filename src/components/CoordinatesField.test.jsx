import React, { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { MapPin } from 'lucide-react';
import { coordsBoxes, coordsValue, renderWithI18n, screen, userEvent } from '../test/utils';
import CoordinatesField from './CoordinatesField';
import { coordinatesProblem } from './galaxy';

function Field({ initial = '' }) {
	const [value, setValue] = useState(initial);
	return (
		<>
			<CoordinatesField
				label="Target"
				Icon={MapPin}
				value={value}
				onChange={setValue}
				problem={coordinatesProblem(value, { galaxies: 6, systems: 499 })}
			/>
			<output aria-label="value">{value}</output>
		</>
	);
}

const value = () => screen.getByLabelText('value').textContent;

describe('<CoordinatesField />', () => {
	it('has one named box per part', () => {
		renderWithI18n(<Field initial="1:499:8" />);
		expect(screen.getByRole('textbox', { name: 'Galaxy' })).toHaveValue('1');
		expect(screen.getByRole('textbox', { name: 'System' })).toHaveValue('499');
		expect(screen.getByRole('textbox', { name: 'Position' })).toHaveValue('8');
	});

	it('is filled box by box with Tab, or straight through with colons', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Field />);
		await user.click(coordsBoxes('Target')[0]);
		await user.keyboard('1{Tab}499{Tab}8');
		expect(value()).toBe('1:499:8');

		await user.clear(coordsBoxes('Target')[0]);
		await user.keyboard('2:106:15');
		expect(value()).toBe('2:106:15');
	});

	it('spreads pasted coordinates over the three boxes, from any of them', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Field />);
		await user.click(coordsBoxes('Target')[1]);
		await user.paste('[2:106:15]');
		expect(coordsValue('Target')).toBe('2:106:15');
	});

	it('keeps digits only, and is empty again once every box is', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Field />);
		await user.type(coordsBoxes('Target')[0], 'a4');
		expect(value()).toBe('4::');
		await user.keyboard('{Backspace}');
		expect(value()).toBe('');
	});

	it('goes back a box on Backspace in an empty one', async () => {
		const user = userEvent.setup();
		renderWithI18n(<Field initial="4::" />);
		await user.click(coordsBoxes('Target')[1]);
		await user.keyboard('{Backspace}');
		expect(coordsBoxes('Target')[0]).toHaveFocus();
		expect(value()).toBe('4::');
	});

	it('marks the box that is wrong, not the others', () => {
		renderWithI18n(<Field initial="4:600:8" />);
		expect(coordsBoxes('Target').map((box) => box.getAttribute('aria-invalid'))).toEqual([
			'false',
			'true',
			'false',
		]);
	});
});
