import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderWithI18n, screen, userEvent } from '../test/utils';
import ApiError, { apiErrorReason } from './ApiError';

const failure = (status, message = 'technical detail') => Object.assign(new Error(message), { status });

describe('apiErrorReason', () => {
	it('tells a dead proxy, a missing universe and a Gameforge outage apart', () => {
		expect(apiErrorReason(failure(0))).toBe('api.unreachable');
		expect(apiErrorReason(failure(404))).toBe('api.notFound');
		expect(apiErrorReason(failure(502))).toBe('api.upstream');
		expect(apiErrorReason(failure(400))).toBe('api.failed');
		expect(apiErrorReason(new Error('no status'))).toBe('api.failed');
	});
});

describe('<ApiError />', () => {
	it('explains the failure in the player’s language and keeps the detail as a tooltip', () => {
		renderWithI18n(<ApiError title="Impossible de charger." error={failure(0, 'cannot reach the API at x')} />, {
			lang: 'fr',
		});
		const alert = screen.getByRole('alert');
		expect(alert).toHaveTextContent('Le serveur de données ne répond pas');
		expect(alert).not.toHaveTextContent('cannot reach');
		expect(screen.getByTitle('cannot reach the API at x')).toBeInTheDocument();
	});

	it('offers to try again', async () => {
		const user = userEvent.setup();
		const onRetry = vi.fn();
		renderWithI18n(<ApiError title="Could not load." error={failure(503)} onRetry={onRetry} />);
		await user.click(screen.getByRole('button', { name: 'Try again' }));
		expect(onRetry).toHaveBeenCalledTimes(1);
	});
});
