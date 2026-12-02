import React from 'react';
import { RotateCw } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

// Why a request failed, in the player's language: the proxy's own message is
// English and technical, so it only stays as a tooltip for bug reports.
export function apiErrorReason(error) {
	const status = error?.status;
	if (status === 0) return 'api.unreachable';
	if (status === 404) return 'api.notFound';
	if (status >= 500) return 'api.upstream';
	return 'api.failed';
}

function ApiError({ title, error, onRetry }) {
	const { t } = useI18n();
	return (
		<div className="api-error" role="alert">
			<p>
				{title}{' '}
				<span className="api-error-detail" title={error?.message}>
					{t(apiErrorReason(error))}
				</span>
			</p>
			{onRetry && (
				<button type="button" className="btn btn-small api-error-retry" onClick={onRetry}>
					<RotateCw size={15} aria-hidden="true" />
					{t('api.retry')}
				</button>
			)}
		</div>
	);
}

export default ApiError;
