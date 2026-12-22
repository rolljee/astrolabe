import React from 'react';
import { MapPin } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { MAX_POSITION } from '../formulas';
import { coordinatesProblem } from '../../components/galaxy';
import CoordinatesField from '../../components/CoordinatesField';

function CoordinatesInput({ value, onChange, galaxies, systems }) {
	const { t } = useI18n();
	const problem = coordinatesProblem(value, { galaxies, systems });

	return (
		<div className="ml-coords">
			<CoordinatesField
				label={t('ml.coords.label')}
				Icon={MapPin}
				value={value}
				onChange={onChange}
				problem={problem}
				describedBy="ml-coords-range"
			/>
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
