import React from 'react';
import { MapPin } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { MAX_POSITION } from '../formulas';
import { coordinatesProblem } from '../../components/galaxy';

function CoordinatesInput({ value, onChange, galaxies, systems }) {
	const { t } = useI18n();
	const problem = coordinatesProblem(value, { galaxies, systems });

	return (
		<div className="ml-coords">
			<label className="field">
				<span className="field-label">
					<MapPin size={18} aria-hidden="true" />
					{t('ml.coords.label')}
				</span>
				<input
					type="text"
					inputMode="numeric"
					autoComplete="off"
					placeholder="1:1:1"
					value={value}
					// Coordinates are three numbers and two colons, nothing else.
					onChange={(e) => onChange(e.target.value.replace(/[^\d:]/g, ''))}
					aria-invalid={Boolean(problem)}
					aria-describedby="ml-coords-range"
				/>
			</label>
			<p className={`help ${problem ? 'is-invalid' : ''}`} id="ml-coords-range">
				{problem
					? t(`coords.problem.${problem.key}`, { max: problem.max })
					: galaxies && systems
					? t('ml.coords.range', { galaxies, systems, positions: MAX_POSITION })
					: t('ml.coords.help')}
			</p>
		</div>
	);
}

export default CoordinatesInput;
