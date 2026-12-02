import React, { useState } from 'react';
import { Moon } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import StatusBadges from '../../components/StatusBadges';
import { describeRosterCoords } from '../model';

// A universe holds thousands of players and the roster is filtered in place, so
// the list paints them by pages: the count line always tells the truth about
// how many matched, a filter is one keystroke away, and a button shows more.
export const RENDER_LIMIT = 200;

function Coords({ player, filters, selection }) {
	const { coords, rest } = describeRosterCoords(player, { ...selection, ...filters });
	if (coords.length === 0) return null;

	return (
		<span className="pl-row-coords">
			{coords.map(({ coords: position, url, moon }) =>
				url ? (
					<a
						key={position}
						className="pl-coords"
						href={url}
						target="_blank"
						rel="noopener noreferrer"
						// The row is a button; the link inside it must not toggle it.
						onClick={(event) => event.stopPropagation()}
					>
						[{position}]{moon && <Moon size={12} aria-hidden="true" className="coords-moon" />}
					</a>
				) : (
					<span key={position} className="pl-coords">
						[{position}]
					</span>
				),
			)}
			{rest > 0 && <span className="pl-row-more">+{rest}</span>}
		</span>
	);
}

function PlayerList({ players, total, filters, selection, selectedId, onSelect }) {
	const { t } = useI18n();
	const [limit, setLimit] = useState(RENDER_LIMIT);
	// Another filter is another list: back to the first page.
	const [seen, setSeen] = useState(players);
	if (seen !== players) {
		setSeen(players);
		setLimit(RENDER_LIMIT);
	}

	if (players.length === 0) {
		return <p className="help">{t('pl.list.empty')}</p>;
	}

	const shown = players.slice(0, limit);
	const more = Math.min(players.length - shown.length, RENDER_LIMIT);

	return (
		<div className="pl-list">
			<p className="help">
				{t(players.length > shown.length ? 'pl.list.capped' : 'pl.list.count', {
					shown: shown.length,
					matching: players.length,
					total,
				})}
			</p>
			<ul>
				{shown.map((player) => (
					<li key={player.id}>
						<button
							type="button"
							className={`pl-row ${player.id === selectedId ? 'is-active' : ''}`}
							aria-pressed={player.id === selectedId}
							onClick={() => onSelect(player.id)}
						>
							<span className="pl-row-name">
								{player.name}
								{/* The proxy resolves the alliance id against alliances.xml. */}
								{player.alliance && (
									<span className="pl-row-alliance" title={player.alliance.name}>
										[{player.alliance.tag}]
									</span>
								)}
							</span>
							<Coords player={player} filters={filters} selection={selection} />
							<StatusBadges status={player.status} />
						</button>
					</li>
				))}
			</ul>
			{more > 0 && (
				<button type="button" className="btn-text pl-list-more" onClick={() => setLimit((n) => n + RENDER_LIMIT)}>
					{t('pl.list.more', { count: more })}
				</button>
			)}
		</div>
	);
}

export default PlayerList;
