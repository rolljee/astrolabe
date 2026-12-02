import React from 'react';
import { MapPin, Globe, Moon } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { coordinatesProblem } from '../../components/galaxy';
import MyPlaces from '../../universe/MyPlaces';

// Coordinates pasted from the game lose their brackets ([2:5:15]).
const clean = (raw) => raw.replace(/[^\d:]/g, '');

function DestinationInput({ value, onChange }) {
	const { t } = useI18n();
	const problem = coordinatesProblem(value.coords);
	const invalid = Boolean(problem);
	// A position out of range says so; anything else gets the format reminder.
	const message = !problem
		? t('destination.hint')
		: problem.key === 'format'
			? t('destination.invalid')
			: `${t(`coords.problem.${problem.key}`, { max: problem.max })} ${t('destination.notCopied')}`;

	return (
		<div className="tr-destination">
			<label className="field">
				<span className="field-label">
					<MapPin size={18} aria-hidden="true" />
					{t('destination.coords')}
				</span>
				<input
					type="text"
					inputMode="numeric"
					autoComplete="off"
					placeholder="2:5:15"
					value={value.coords}
					onChange={(e) => onChange({ ...value, coords: clean(e.target.value) })}
					aria-invalid={invalid}
					aria-describedby="tr-destination-help"
				/>
			</label>
			<MyPlaces moons="mark" current={value} onPick={({ coords }) => onChange({ ...value, coords })} />
			<div className="chips" role="group" aria-label={t('destination.type')}>
				{[
					{ moon: false, Icon: Globe, key: 'destination.planet' },
					{ moon: true, Icon: Moon, key: 'destination.moon' },
				].map(({ moon, Icon, key }) => (
					<button
						key={key}
						type="button"
						className={`chip ${value.moon === moon ? 'is-active' : ''}`}
						aria-pressed={value.moon === moon}
						onClick={() => onChange({ ...value, moon })}
					>
						<Icon size={16} aria-hidden="true" />
						{t(key)}
					</button>
				))}
			</div>
			<p className={`help ${invalid ? 'is-invalid' : ''}`} id="tr-destination-help">
				{message}
			</p>
		</div>
	);
}

export default DestinationInput;
