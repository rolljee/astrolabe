import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { RESOURCE_ORDER, RESOURCE_META, prettify } from '../resources';
import { buildSummary, formatSplit, splitLetters, resolveDestination } from '../summary';
import { useUniverse } from '../../universe/UniverseContext';
import ResourceIcon from '../../components/ResourceIcon';
import CopyButton from '../../components/CopyButton';
import { MapPin } from 'lucide-react';

function ResultPanel({ selected, amount, rate, percents, outputs, destination }) {
	const { t } = useI18n();
	// Keep display in canonical metal:crystal:deut order.
	const lines = RESOURCE_ORDER.filter((r) => r in outputs);
	const hasResult = lines.length > 0 && Number(amount) > 0;

	const { selection } = useUniverse();
	const where = resolveDestination(destination, selection);

	return (
		<section className="result" aria-live="polite">
			<div className="result-head">
				<h2 className="result-title">{t('result.title')}</h2>
				{hasResult && (
					<CopyButton
						text={buildSummary(
							{ selected, amount, rate, percents, outputs, destination, selection },
							t,
						)}
					/>
				)}
			</div>

			{!hasResult ? (
				<p className="result-empty">{t('result.empty')}</p>
			) : (
				<>
					<div className="result-lines">
						{lines.map((resource) => {
							const meta = RESOURCE_META[resource];
							return (
								<div className="result-line" key={resource} style={{ '--res-color': meta.color }}>
									<span className="res-name">
										<ResourceIcon resource={resource} size={22} />
										{t(meta.labelKey)}
									</span>
									<span className="res-amount figure" key={outputs[resource]}>
										{prettify(outputs[resource])}
									</span>
								</div>
							);
						})}
					</div>

					<p className="result-for">
						{t('result.for')}{' '}
						<strong className="nowrap">
							{prettify(amount)} {t(RESOURCE_META[selected].labelKey)}
						</strong>
						{/* Spaces outside the unbreakable pieces, so a phone wraps between them. */}{' '}
						<span className="result-rate">· {rate.replace(/:/g, ' : ')}</span>{' '}
						<span className="result-rate">
							· {formatSplit(selected, percents)} {splitLetters(selected, t)}
						</span>
					</p>
					{where && (
						<p className="result-to">
							<MapPin size={16} aria-hidden="true" />
							{t('copy.delivery')}{' '}
							<strong className="nowrap">
								{where.url ? (
									<a
										href={where.url}
										target="_blank"
										rel="noopener noreferrer"
										title={t('destination.open', { coords: where.label })}
									>
										[{where.label}]
									</a>
								) : (
									`[${where.label}]`
								)}{' '}
								({t(where.moon ? 'copy.moon' : 'copy.planet')})
							</strong>
						</p>
					)}
				</>
			)}
		</section>
	);
}

export default ResultPanel;
