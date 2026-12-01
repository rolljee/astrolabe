import React, { useId } from 'react';
import { useI18n } from '../../i18n/I18nContext';

// The life form bonuses of the player sending the fleet, as the in-game
// "Life form bonuses" page shows them, in percent. The class upgrade only
// matters for a class that speeds the ship up.
function LifeformInput({ value, onChange, withClass }) {
	const { t } = useI18n();
	const baseId = useId();
	const fields = withClass ? ['shipSpeed', 'classUpgrade'] : ['shipSpeed'];

	return (
		<div className="fl-drives">
			{fields.map((key) => {
				const id = `${baseId}-${key}`;
				return (
					<div className="mini-field" key={key}>
						<label htmlFor={id}>{t(`fl.lifeform.${key}`)}</label>
						<input
							id={id}
							type="text"
							inputMode="decimal"
							autoComplete="off"
							placeholder="0"
							value={value[key]}
							onChange={(e) => onChange({ ...value, [key]: e.target.value.replace(/[^\d.,]/g, '') })}
						/>
					</div>
				);
			})}
		</div>
	);
}

export default LifeformInput;
