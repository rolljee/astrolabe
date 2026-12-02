import React, { useMemo } from 'react';

import { useI18n } from '../i18n/I18nContext';
import { fetchServerData } from '../api/ogame';
import { useApiData } from '../api/useApiData';
import { useUniverse, useUniverseState } from '../universe/UniverseContext';
import { isBoolean, isOneOf, isString, isStringMap } from '../universe/usePersistentState';
import { Group, ToolGrid } from '../components/Layout';
import { CLASSES, computeExpedition } from './formulas';

const isClass = isOneOf(CLASSES);
const isBonuses = isStringMap();
import FleetInput from './components/FleetInput';
import ExpeditionResult from './components/ExpeditionResult';
import ClassPicker from './components/ClassPicker';
import LifeformBonuses from './components/LifeformBonuses';
import ApiError from '../components/ApiError';

function Expeditions() {
	const { t } = useI18n();
	const { selection } = useUniverse();
	// Remembered per universe: the techs and the class belong to one account.
	// The class is shared with the flight times.
	const [hyperspaceLevel, setHyperspaceLevel] = useUniverseState('exp.hyperspace', '', isString);
	const [pathfinder, setPathfinder] = useUniverseState('exp.pathfinder', true, isBoolean);
	const [characterClass, setCharacterClass] = useUniverseState('class', 'explorer', isClass);
	const [bonuses, setBonuses] = useUniverseState('exp.bonuses', {}, isBonuses);

	function handleBonus(field, value) {
		setBonuses((prev) => ({ ...prev, [field]: value }));
	}

	const { data, error, loading, retry } = useApiData(
		selection.universe ? (signal) => fetchServerData(selection, { signal }) : null,
		[selection.universe, selection.lang],
	);

	const result = useMemo(
		() => computeExpedition({ data, hyperspaceLevel, pathfinder, characterClass, bonuses }),
		[data, hyperspaceLevel, pathfinder, characterClass, bonuses],
	);

	return (
		<ToolGrid
			settings={
				<>
					<Group title={t('exp.step.class')} help={t('exp.step.class.help')}>
						<ClassPicker value={characterClass} onChange={setCharacterClass} />
					</Group>
					<Group title={t('exp.step.fleet')} help={t('exp.step.fleet.help')}>
						<FleetInput
							hyperspaceLevel={hyperspaceLevel}
							onLevelChange={setHyperspaceLevel}
							pathfinder={pathfinder}
							onPathfinderChange={setPathfinder}
						/>
					</Group>
					<Group title={t('exp.step.lifeform')} help={t('exp.step.lifeform.help')}>
						<LifeformBonuses values={bonuses} onChange={handleBonus} characterClass={characterClass} />
					</Group>
				</>
			}
			report={
				<>
					{loading && <p className="help">{t('srv.loading')}</p>}
					{error && (
						<ApiError title={t('srv.error.data')} error={error} onRetry={retry} />
					)}
					{!error && !loading && (
						<ExpeditionResult
							result={result}
							universeName={data ? data.name || t('srv.unnamed', { number: data.number }) : ''}
						/>
					)}
				</>
			}
		/>
	);
}

export default Expeditions;
