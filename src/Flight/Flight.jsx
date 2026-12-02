import React, { useMemo, useState } from 'react';

import { useI18n } from '../i18n/I18nContext';
import { fetchServerData } from '../api/ogame';
import { useApiData } from '../api/useApiData';
import { useUniverse, useUniverseState } from '../universe/UniverseContext';
import { isOneOf, isString, isStringMap, usePersistentState } from '../universe/usePersistentState';
import { Group, ToolGrid } from '../components/Layout';
import {
	CLASSES,
	computeFlight,
	DEFAULT_CLASS,
	DEFAULT_MISSION,
	DEFAULT_SHIP,
	DRIVES,
	FLEET_SHIPS,
	formatInput,
	LIFEFORM_BONUSES,
	missionChoices,
} from './formulas';
import RouteInput from './components/RouteInput';
import FleetPicker from './components/FleetPicker';
import DrivesInput from './components/DrivesInput';
import LifeformInput from './components/LifeformInput';
import FlightTimes from './components/FlightTimes';
import ClockCalculator from './components/ClockCalculator';
import ApiError from '../components/ApiError';

const NO_DRIVES = { combustion: '', impulse: '', hyperspace: '' };
const NO_LIFEFORM = { shipSpeed: '', classUpgrade: '' };
const isDrives = isStringMap(DRIVES);
const isLifeform = isStringMap(LIFEFORM_BONUSES);
const isClass = isOneOf(CLASSES);
const isShip = isOneOf(FLEET_SHIPS);

function Flight() {
	const { t } = useI18n();
	const { selection } = useUniverse();

	// Everything is remembered per universe, as it belongs to one account: the
	// route, the techs, the class. The ship is a habit, remembered everywhere.
	const [origin, setOrigin] = useUniverseState('flight.origin', '', isString);
	const [target, setTarget] = useUniverseState('flight.target', '', isString);
	const [shipId, setShipId] = usePersistentState('og_ui_flight.ship', DEFAULT_SHIP, isShip);
	const [classKey, setClassKey] = useUniverseState('class', DEFAULT_CLASS, isClass);
	const [mission, setMission] = useState(DEFAULT_MISSION);
	const [drives, setDrives] = useUniverseState('flight.drives', NO_DRIVES, isDrives);
	const [lifeform, setLifeform] = useUniverseState('flight.lifeform', NO_LIFEFORM, isLifeform);

	// The clock starts on the current time, frozen until "Now" is pressed again.
	const [clock, setClock] = useState(() => ({ base: formatInput(new Date()), sign: '+', duration: '' }));

	const { data, error, loading, retry } = useApiData(
		selection.universe ? (signal) => fetchServerData(selection, { signal }) : null,
		[selection.universe, selection.lang],
	);

	const result = useMemo(
		() => computeFlight({ data, origin, target, shipId, classKey, mission, drives, lifeform }),
		[data, origin, target, shipId, classKey, mission, drives, lifeform],
	);

	return (
		<ToolGrid
			settings={
				<>
					<Group title={t('fl.step.route')} help={t('fl.step.route.help')}>
						<RouteInput
							origin={origin}
							target={target}
							onOriginChange={setOrigin}
							onTargetChange={setTarget}
							data={data}
						/>
					</Group>
					<Group title={t('fl.step.drives')} help={t('fl.step.drives.help')}>
						<DrivesInput value={drives} onChange={setDrives} />
					</Group>
					<Group title={t('fl.step.fleet')} help={t('fl.step.fleet.help')}>
						<FleetPicker
							shipId={shipId}
							onShipChange={setShipId}
							classKey={classKey}
							onClassChange={setClassKey}
							missions={missionChoices(data)}
							mission={mission}
							onMissionChange={setMission}
						/>
					</Group>
					<Group title={t('fl.step.lifeform')} help={t('fl.step.lifeform.help')}>
						<LifeformInput value={lifeform} onChange={setLifeform} withClass={classKey !== 'explorer'} />
					</Group>
				</>
			}
			report={
				<>
					{loading && <p className="help">{t('srv.loading')}</p>}
					{error && (
						<ApiError title={t('srv.error.data')} error={error} onRetry={retry} />
					)}
					<ClockCalculator value={clock} onChange={setClock} />
					{!error && !loading && (
						<FlightTimes
							result={result}
							picked={clock.duration}
							onPick={(duration) => setClock((value) => ({ ...value, duration }))}
						/>
					)}
				</>
			}
		/>
	);
}

export default Flight;
