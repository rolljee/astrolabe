import React, { useId, useRef } from 'react';
import { useI18n } from '../i18n/I18nContext';

const PARTS = ['galaxy', 'system', 'position'];
const MAX_DIGITS = 3;

const numbersIn = (raw) => raw.match(/\d+/g) ?? [];

// Which boxes to mark: the part out of range, or whatever is missing or zero.
function isWrong(problem, name, part) {
	if (!problem) return false;
	return problem.key === 'format' ? !(Number(part) > 0) : problem.key === name;
}

// Coordinates typed as in the game: one box each for the galaxy, the system and
// the position. The value stays a single `galaxy:system:position` string, empty
// when the three boxes are, so views store and parse it as before.
function CoordinatesField({ label, Icon, value, onChange, problem, describedBy }) {
	const { t } = useI18n();
	const id = useId();
	const boxes = useRef([]);
	const typed = String(value ?? '').split(':');
	const parts = PARTS.map((_, index) => typed[index] ?? '');

	const focusBox = (index) => {
		boxes.current[index]?.focus();
		boxes.current[index]?.select();
	};

	const update = (next) => onChange(next.some(Boolean) ? next.join(':') : '');

	const fillAll = (numbers) => {
		update(numbers.map((number) => number.slice(0, MAX_DIGITS)));
		focusBox(PARTS.length - 1);
	};

	const handleChange = (index, raw) => {
		const numbers = numbersIn(raw);
		if (numbers.length === PARTS.length) {
			fillAll(numbers);
			return;
		}
		update(parts.map((part, i) => (i === index ? (numbers[0] ?? '').slice(0, MAX_DIGITS) : part)));
		// A separator typed after the number moves on, for hands used to 1:2:3.
		if (/\d[:.,;\s-]$/.test(raw) && index < PARTS.length - 1) focusBox(index + 1);
	};

	// Coordinates copied from the game ([2:106:15]) fill the three boxes at once.
	const handlePaste = (event) => {
		const numbers = numbersIn(event.clipboardData.getData('text'));
		if (numbers.length !== PARTS.length) return;
		event.preventDefault();
		fillAll(numbers);
	};

	const handleKeyDown = (index, event) => {
		if (event.key !== 'Backspace' || parts[index] !== '' || index === 0) return;
		event.preventDefault();
		focusBox(index - 1);
	};

	return (
		<div className="field coords-field" role="group" aria-labelledby={`${id}-label`}>
			<label className="field-label" id={`${id}-label`} htmlFor={`${id}-galaxy`}>
				<Icon size={18} aria-hidden="true" />
				{label}
			</label>
			<div className="coords-boxes">
				{PARTS.map((name, index) => (
					<input
						key={name}
						ref={(node) => {
							boxes.current[index] = node;
						}}
						id={`${id}-${name}`}
						className="coords-box"
						type="text"
						inputMode="numeric"
						autoComplete="off"
						aria-label={t(`coords.${name}`)}
						title={t(`coords.${name}`)}
						value={parts[index]}
						onChange={(event) => handleChange(index, event.target.value)}
						onPaste={handlePaste}
						onKeyDown={(event) => handleKeyDown(index, event)}
						aria-invalid={isWrong(problem, name, parts[index])}
						aria-describedby={describedBy}
					/>
				))}
			</div>
		</div>
	);
}

export default CoordinatesField;
