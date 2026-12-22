import React from 'react';
import { MapPin, Crosshair } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { MAX_FLIGHT_POSITION } from '../formulas';
import { coordinatesProblem } from '../../components/galaxy';
import CoordinatesField from '../../components/CoordinatesField';
import MyPlaces from '../../universe/MyPlaces';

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
			<CoordinatesField
				label={t('fl.origin')}
				Icon={MapPin}
				value={origin}
				onChange={onOriginChange}
				problem={originProblem}
				describedBy="fl-route-range"
			/>
			<MyPlaces current={{ coords: origin }} onPick={({ coords }) => onOriginChange(coords)} />
			<CoordinatesField
				label={t('fl.target')}
				Icon={Crosshair}
				value={target}
				onChange={onTargetChange}
				problem={targetProblem}
				describedBy="fl-route-range"
			/>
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
