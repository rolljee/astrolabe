import { useCallback, useState } from 'react';

// State remembered across visits in localStorage. A player comes back with the
// same account, the same techs and the same planets: what they typed last time
// is the best default there is.
//
// `isValid` guards against what an older version, or a hand edit, left in
// storage: anything it rejects falls back to `fallback`. When `key` changes
// (another universe), the value is read again under the new key.

function read(key, fallback, isValid) {
	try {
		const raw = localStorage.getItem(key);
		if (raw !== null) {
			const value = JSON.parse(raw);
			if (isValid(value)) return value;
		}
	} catch {
		// Unreadable or blocked storage: start from the default.
	}
	return fallback;
}

function write(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Remembering is a convenience; the value still applies.
	}
}

const always = () => true;

export function usePersistentState(key, fallback, isValid = always) {
	const [state, setState] = useState(() => ({ key, value: read(key, fallback, isValid) }));

	// Another key (another universe): read its own value before painting.
	if (state.key !== key) {
		setState({ key, value: read(key, fallback, isValid) });
	}
	const value = state.key === key ? state.value : read(key, fallback, isValid);

	const setValue = useCallback(
		(next) => {
			setState((prev) => {
				const base = prev.key === key ? prev.value : read(key, fallback, isValid);
				const resolved = typeof next === 'function' ? next(base) : next;
				write(key, resolved);
				return { key, value: resolved };
			});
		},
		// `fallback` and `isValid` are module constants at every call site.
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[key],
	);

	return [value, setValue];
}

// Validators for the shapes the tools remember.
export const isString = (value) => typeof value === 'string';
export const isBoolean = (value) => typeof value === 'boolean';
export const isOneOf = (choices) => (value) => choices.includes(value);
export const isStringMap = (keys) => (value) =>
	value !== null &&
	typeof value === 'object' &&
	!Array.isArray(value) &&
	(keys ?? Object.keys(value)).every((key) => typeof value[key] === 'string');
