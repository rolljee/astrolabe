import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

// Searched as you type, like the players: the proxy needs a term, as
// alliances.xml holds every alliance of the universe, so the request waits for
// a short pause in typing. Enter searches at once.
export const SEARCH_DELAY = 300;

function AllianceSearch({ onSearch }) {
	const { t } = useI18n();
	const [query, setQuery] = useState('');

	useEffect(() => {
		const timer = setTimeout(() => onSearch(query.trim()), SEARCH_DELAY);
		return () => clearTimeout(timer);
		// `onSearch` is a new function on every render of the view.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [query]);

	function handleSubmit(event) {
		event.preventDefault();
		onSearch(query.trim());
	}

	return (
		<form className="pl-search-form" onSubmit={handleSubmit} role="search">
			<label className="field">
				<span className="field-label">
					<Search size={18} aria-hidden="true" />
					{t('al.search.label')}
				</span>
				<input
					type="search"
					autoComplete="off"
					placeholder={t('al.search.placeholder')}
					value={query}
					onChange={(event) => setQuery(event.target.value)}
				/>
			</label>
		</form>
	);
}

export default AllianceSearch;
