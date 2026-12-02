import React, { useMemo } from 'react';

import { useI18n } from '../i18n/I18nContext';
import { fetchServerData } from '../api/ogame';
import { useApiData } from '../api/useApiData';
import { useUniverse, useUniverseState } from '../universe/UniverseContext';
import { isString } from '../universe/usePersistentState';
import MyPlaces from '../universe/MyPlaces';
import { Group, ToolGrid } from '../components/Layout';
import { computeMoonLock } from './formulas';
import CoordinatesInput from './components/CoordinatesInput';
import MoonLockResult from './components/MoonLockResult';
import ApiError from '../components/ApiError';

function MoonLock() {
	const { t } = useI18n();
	const { selection } = useUniverse();
	const [coordinates, setCoordinates] = useUniverseState('moonshot.coords', '', isString);

	const { data, error, loading, retry } = useApiData(
		selection.universe ? (signal) => fetchServerData(selection, { signal }) : null,
		[selection.universe, selection.lang],
	);

	const result = useMemo(() => computeMoonLock({ data, coordinates }), [data, coordinates]);

	return (
		<ToolGrid
			settings={
				<Group title={t('ml.step.coords')} help={t('ml.step.coords.help')}>
					<CoordinatesInput
						value={coordinates}
						onChange={setCoordinates}
						galaxies={data ? Number(data.galaxies) : undefined}
						systems={data ? Number(data.systems) : undefined}
					/>
					<MyPlaces
						moons="mark"
						current={{ coords: coordinates }}
						onPick={({ coords }) => setCoordinates(coords)}
					/>
				</Group>
			}
			report={
				<>
					{loading && <p className="help">{t('srv.loading')}</p>}
					{error && (
						<ApiError title={t('srv.error.data')} error={error} onRetry={retry} />
					)}
					{/* Without the universe's data the result could only say to pick one. */}
					{!error && !loading && <MoonLockResult result={result} />}
				</>
			}
		/>
	);
}

export default MoonLock;
