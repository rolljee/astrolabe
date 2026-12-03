import React, { useState } from 'react';
import { House, UserSearch } from 'lucide-react';

import { useI18n } from '../i18n/I18nContext';
import { fetchRoster } from '../api/ogame';
import { useApiData } from '../api/useApiData';
import NameCombobox from '../GalaxyMap/components/NameCombobox';
import { findPlayer, suggestPlayers } from '../GalaxyMap/model';
import { useUniverse } from './UniverseContext';

// One roster per universe and per visit, whichever tool asks first: several
// fields show the planets at once, and switching tools should not refetch.
const rosters = new Map();

function loadRoster(selection) {
	const key = `${selection.lang}-${selection.universe}`;
	if (!rosters.has(key)) {
		const promise = fetchRoster(selection).catch((error) => {
			rosters.delete(key);
			throw error;
		});
		rosters.set(key, promise);
	}
	return rosters.get(key);
}

export function clearRosterCache() {
	rosters.clear();
}

// The coordinates offered as shortcuts, one per planet. With `moons="mark"`
// the ones that already have a moon say so (a delivery, a moon shot).
export function placesOf(player, moons = 'none') {
	return (player?.planets ?? []).map(({ coords, moon }) => ({
		coords,
		hasMoon: moons === 'mark' && moon,
	}));
}

// The player's own planets, a pick away under a coordinates field. The player
// is picked once per universe, here, and remembered for every tool.
function MyPlaces({ onPick, moons = 'none', current }) {
	const { t, lang } = useI18n();
	const { selection, home, setHome } = useUniverse();
	const [editing, setEditing] = useState(false);
	const wanted = Boolean(selection.universe) && (editing || home !== null);

	const roster = useApiData(wanted ? () => loadRoster(selection) : null, [
		selection.universe,
		selection.lang,
		wanted,
	]);

	if (!selection.universe) return null;

	const players = roster.data?.players ?? [];

	if (editing) {
		return (
			<div className="my-places">
				{roster.loading && <p className="help">{t('home.loading')}</p>}
				{roster.error && <p className="help is-invalid">{t('home.error')}</p>}
				{roster.data && (
					<NameCombobox
						label={t('home.player')}
						Icon={UserSearch}
						placeholder={t('home.placeholder')}
						suggest={(query) =>
							suggestPlayers(players, query).map(({ player }) => ({
								key: player.id,
								item: player,
								content: (
									<>
										<span className="gm-suggest-name">{player.name}</span>
										{player.alliance && (
											<span className="gm-suggest-tag">[{player.alliance.tag}]</span>
										)}
									</>
								),
							}))
						}
						findExact={(query) => findPlayer(players, query)}
						missing={() => t('home.none')}
						onPick={(player) => {
							setHome({ id: player.id, name: player.name });
							setEditing(false);
						}}
					/>
				)}
				<div className="my-places-actions">
					<button type="button" className="btn-text" onClick={() => setEditing(false)}>
						{t('home.cancel')}
					</button>
					{home && (
						<button
							type="button"
							className="btn-text"
							onClick={() => {
								setHome(null);
								setEditing(false);
							}}
						>
							{t('home.forget')}
						</button>
					)}
				</div>
			</div>
		);
	}

	if (!home) {
		return (
			<div className="my-places">
				<button type="button" className="btn-text my-places-add" onClick={() => setEditing(true)}>
					<House size={15} aria-hidden="true" />
					{t('home.add')}
				</button>
			</div>
		);
	}

	const player = players.find(({ id }) => String(id) === String(home.id));
	const places = placesOf(player, moons);
	const picked = places.some(({ coords }) => coords === current?.coords) ? current.coords : '';
	// universe.xml is regenerated weekly: a colony founded since is not listed
	// yet, so the date says why instead of the list looking wrong.
	const coordsDate = roster.data?.coordsTimestamp
		? new Date(roster.data.coordsTimestamp * 1000).toLocaleDateString(lang, {
				day: 'numeric',
				month: 'short',
			})
		: null;

	return (
		<div className="my-places">
			<div className="my-places-head">
				<House size={15} aria-hidden="true" className="my-places-icon" />
				{places.length > 0 ? (
					<select
						className="my-places-select"
						aria-label={t('home.places')}
						value={picked}
						onChange={(event) => event.target.value && onPick({ coords: event.target.value })}
					>
						<option value="">{t('home.label', { name: home.name })}</option>
						{places.map(({ coords, hasMoon }) => (
							<option key={coords} value={coords}>
								{hasMoon ? `${coords} · ${t('home.hasMoon')}` : coords}
							</option>
						))}
					</select>
				) : (
					<span className="my-places-label">{t('home.label', { name: home.name })}</span>
				)}
				<button type="button" className="btn-text" onClick={() => setEditing(true)}>
					{t('home.change')}
				</button>
			</div>
			{roster.loading && <p className="help">{t('home.loading')}</p>}
			{roster.error && <p className="help is-invalid">{t('home.error')}</p>}
			{roster.data && !player && <p className="help">{t('home.missing', { name: home.name })}</p>}
			{player && coordsDate && <p className="help">{t('home.asOf', { date: coordsDate })}</p>}
		</div>
	);
}

export default MyPlaces;
