import { describe, it, expect } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { isStringMap, usePersistentState } from './usePersistentState';

const isString = (value) => typeof value === 'string';

describe('usePersistentState', () => {
	it('starts from the fallback, then from what was stored', () => {
		const first = renderHook(() => usePersistentState('k', 'a', isString));
		expect(first.result.current[0]).toBe('a');
		act(() => first.result.current[1]('b'));
		expect(first.result.current[0]).toBe('b');
		first.unmount();

		const second = renderHook(() => usePersistentState('k', 'a', isString));
		expect(second.result.current[0]).toBe('b');
	});

	it('ignores a stored value of the wrong shape', () => {
		localStorage.setItem('k', JSON.stringify(42));
		const { result } = renderHook(() => usePersistentState('k', 'a', isString));
		expect(result.current[0]).toBe('a');
	});

	it('reads the value of a new key when the key changes', () => {
		localStorage.setItem('one', JSON.stringify('1'));
		localStorage.setItem('two', JSON.stringify('2'));
		const { result, rerender } = renderHook(({ key }) => usePersistentState(key, '', isString), {
			initialProps: { key: 'one' },
		});
		expect(result.current[0]).toBe('1');
		rerender({ key: 'two' });
		expect(result.current[0]).toBe('2');
		act(() => result.current[1]((value) => `${value}!`));
		expect(JSON.parse(localStorage.getItem('two'))).toBe('2!');
		expect(JSON.parse(localStorage.getItem('one'))).toBe('1');
	});

	it('checks maps of strings', () => {
		expect(isStringMap(['a'])({ a: '1' })).toBe(true);
		expect(isStringMap(['a'])({})).toBe(false);
		expect(isStringMap()({ a: 1 })).toBe(false);
		expect(isStringMap()(null)).toBe(false);
	});
});
