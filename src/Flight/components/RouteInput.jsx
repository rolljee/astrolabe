import React from 'react';
import { MapPin, Crosshair } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { MAX_FLIGHT_POSITION } from '../formulas';
import { coordinatesProblem } from '../../components/galaxy';
import MyPlaces from '../../universe/MyPlaces';

// Coordinates are three numbers and two colons: the brackets the game writes
// around them ([2:106:15]) go away on paste.
const clean = (raw) => raw.replace(/[^\d:]/g, '');

function RouteInput({ origin, target, onOriginChange, onTargetChange, data }) {
	const { t } = useI18n();
	const galaxies = data ? Number(data.galaxies) : undefined;
	const systems = data ? Number(data.systems) : undefined;
	const bounds = { galaxies, systems, maxPosition: MAX_FLIGHT_POSITION };
	const originProblem = coordinatesProblem(origin, bounds);
	const targetProblem = coordinatesProblem(target, bounds);
	// The first field in trouble gets the help line, named.
	const [field, problem] = originProblem
		? ['fl.origin', originProblem]
		: targetProblem
			? ['fl.target', targetProblem]
			: [null, null];

	return (
		<div className="fl-route">
			<label className="field">
				<span className="field-label">
					<MapPin size={18} aria-hidden="true" />
					{t('fl.origin')}
				</span>
				<input
					type="text"
					inputMode="numeric"
					autoComplete="off"
					placeholder="2:106:15"
					value={origin}
					onChange={(e) => onOriginChange(clean(e.target.value))}
					aria-invalid={Boolean(originProblem)}
					aria-describedby="fl-route-range"
				/>
			</label>
			<MyPlaces current={{ coords: origin }} onPick={({ coords }) => onOriginChange(coords)} />
			<label className="field">
				<span className="field-label">
					<Crosshair size={18} aria-hidden="true" />
					{t('fl.target')}
				</span>
				<input
					type="text"
					inputMode="numeric"
					autoComplete="off"
					placeholder="2:110:16"
					value={target}
					onChange={(e) => onTargetChange(clean(e.target.value))}
					aria-invalid={Boolean(targetProblem)}
					aria-describedby="fl-route-range"
				/>
			</label>
			<MyPlaces current={{ coords: target }} onPick={({ coords }) => onTargetChange(coords)} />
			<p className={`help ${problem ? 'is-invalid' : ''}`} id="fl-route-range">
				{problem
					? t('coords.problem.of', {
							field: t(field),
							problem: t(`coords.problem.${problem.key}`, { max: problem.max }),
						})
					: galaxies && systems
					? t('fl.route.range', { galaxies, systems, positions: MAX_FLIGHT_POSITION })
					: t('fl.route.help')}
			</p>
		</div>
	);
}

export default RouteInput;
