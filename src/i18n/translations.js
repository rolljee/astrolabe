// Bilingual copy (FR / EN). Keys are flat, dot-namespaced strings.
// Values may contain {placeholders} replaced by the t() helper.

export const translations = {
	fr: {
		'brand': 'Astrolabe',
		'tagline': 'Calculs et données d’univers pour OGame',

		'nav.label': 'Outils',
		'nav.trader': 'Commerce',
		'nav.moonbreak': 'Destruction de lune',
		'nav.expeditions': 'Expéditions',
		'nav.moonlock': 'Lunage',
		'nav.flight': 'Temps de vol',
		'nav.combat': 'Simulateur de combat',
		'nav.players': 'Joueurs',
		'nav.galaxymap': 'Carte de la galaxie',
		'nav.alliances': 'Alliances',
		'nav.server': 'Réglages serveur',
		'nav.group.calc': 'Calculs',
		'nav.group.data': "Données d'univers",
		'soon.stamp': 'Bientôt',
		'soon.note':
			"Le simulateur de combat arrive bientôt : il attend de pouvoir lire les rapports d'espionnage pour remplir le défenseur à votre place.",

		'universe.label': 'Univers',
		'universe.age': 'relevé il y a {hours} h',
		'universe.ageDays': 'relevé il y a {days} j',
		'universe.none': "Choisis un univers dans le menu pour charger ses données.",
		'help.show': "Afficher l'aide",
		'help.hide': "Masquer l'aide",
		'intro.show': 'Comment ça marche ?',
		'intro.hide': "Masquer l'explication",

		'common.yes': 'Oui',
		'common.no': 'Non',

		'calc.title': 'Calculateur de commerce',
		'calc.intro':
			"Convertis une ressource en une autre grâce au commerçant. Choisis ce que tu veux échanger, la quantité, le taux et la répartition : le résultat se calcule tout seul.",

		'step.resource': 'Ressource à échanger',
		'step.resource.help': 'Choisis la ressource que tu veux convertir.',

		'step.amount': 'Quantité à échanger',
		'step.amount.help': 'Combien de cette ressource veux-tu échanger ?',

		'step.rate': "Taux d'échange",
		'step.rate.help':
			"Le taux compare la valeur des ressources (métal : cristal : deutérium). Par exemple 2 : 1,5 : 1 signifie que 2 métal ou 1,5 cristal valent 1 deutérium.",
		'step.rate.presets': 'Taux courants',
		'step.rate.custom': 'Taux personnalisé',
		'step.rate.invalid':
			'Taux inutilisable : les trois valeurs doivent être des nombres strictement positifs.',

		'step.split': 'Répartition du résultat',
		'step.split.help':
			'Répartis ce que tu reçois entre les deux autres ressources. Le total fait toujours 100 %.',

		'result.title': 'Tu obtiens',
		'result.empty': 'Entre une quantité pour voir le résultat.',
		'result.for': 'En échange de',
		'result.copy': 'Copier le récapitulatif',
		'result.copied': 'Copié !',

		'resource.metal': 'Métal',
		'resource.crystal': 'Cristal',
		'resource.deut': 'Deutérium',
		'resource.metal.short': 'M',
		'resource.crystal.short': 'C',
		'resource.deut.short': 'D',

		'copy.trade': 'Échange :',
		'copy.against': 'Contre :',
		'copy.delivery': 'Livraison :',
		'copy.planet': 'planète',
		'copy.moon': 'lune',

		'step.destination': 'Livraison',
		'step.destination.help':
			"Facultatif : la planète ou la lune où l'autre joueur doit livrer. Elle s'ajoute au récapitulatif copié, avec un lien vers la vue galaxie de l'univers choisi, et reste retenue pour la prochaine fois.",
		'destination.coords': 'Coordonnées',
		'destination.type': 'Type de destination',
		'destination.planet': 'Planète',
		'destination.moon': 'Lune',
		'destination.hint': 'Galaxie, système et position, par exemple 2:5:15.',
		'destination.invalid':
			'Coordonnées incomplètes : remplis les trois cases, par exemple 2:5:15. Elles ne seront pas copiées.',
		'destination.open': 'Ouvrir {coords} dans la vue galaxie',
		'destination.notCopied': 'Elles ne seront pas copiées.',
		'coords.galaxy': 'Galaxie',
		'coords.system': 'Système',
		'coords.position': 'Position',
		'coords.problem.format': 'Remplis les trois cases, par exemple 2:106:15.',
		'coords.problem.galaxy': 'Galaxie hors de l’univers : il n’y en a que {max}.',
		'coords.problem.system': 'Système hors de l’univers : il n’y en a que {max} par galaxie.',
		'coords.problem.position': 'Position hors limites : {max} au plus.',
		'coords.problem.of': '{field} : {problem}',

		'home.add': 'Mes planètes : choisir mon joueur',
		'home.label': 'Planètes de {name}…',
		'home.places': 'Mes planètes',
		'home.player': 'Mon joueur',
		'home.placeholder': 'Tape le début de ton pseudo',
		'home.none': 'Aucun joueur de ce nom dans cet univers.',
		'home.change': 'Changer',
		'home.cancel': 'Annuler',
		'home.forget': 'Oublier mon joueur',
		'home.loading': 'Chargement de tes planètes…',
		'home.error': 'Annuaire injoignable : tape les coordonnées à la main.',
		'home.missing': '{name} n’apparaît plus dans cet univers.',
		'home.hasMoon': 'lune',
		'home.asOf': 'Positions du {date}, mises à jour une fois par semaine par Gameforge.',

		'mb.title': 'Destruction de lune',
		'mb.intro':
			"Estime tes chances de détruire une lune à l'étoile de la mort, et les pertes que ça va te coûter. Plus la lune est grosse, plus elle est dure à casser — mais plus elle résiste à tes RIP.",

		'mb.step.size': 'Taille de la lune',
		'mb.step.size.help':
			"La taille est visible dans la galaxie, en km. C'est elle qui détermine à la fois tes chances de réussite et le risque de perdre tes RIP.",
		'mb.size.label': 'Taille (km)',
		'mb.size.range': 'Entre {min} km et {max} km.',

		'mb.step.attackers': 'Étoiles de la mort',
		'mb.step.attackers.help':
			'Le nombre de RIP envoyées par chaque attaquant. Chacun répartit sa flotte sur 6 vagues. Jusqu\'à 4 attaquants. Ils tirent dans l\'ordre où tu les listes : ça ne change pas les chances de casser la lune, mais celui qui ouvre expose sa flotte entière et perd donc davantage.',
		'mb.attacker': 'Attaquant {n}',
		'mb.attacker.add': '+ Ajouter un attaquant',
		'mb.attacker.remove': "Retirer l'attaquant {n}",

		'mb.result.title': 'Résultat',
		'mb.result.probability': 'de chances de casser la lune',
		'mb.result.losses': 'Pertes estimées',
		'mb.result.band': 'de chances de perdre entre {min} et {max} RIP',
		'mb.result.mean': 'Pertes moyennes :',

		'mb.waves.uniform': '{waves} vagues de {rip} RIP.',
		'mb.waves.mixed': '{wavesA} vague(s) de {ripA} et {wavesB} vague(s) de {ripB} RIP.',
		'mb.waves.partial': '{waves} vague(s) de 1 RIP.',

		'mb.curve.title': 'Courbe de probabilité',
		'mb.curve.help':
			"Les mêmes {attackers} attaquant(s), avec une flotte plus ou moins grosse répartie équitablement entre eux. Passé le palier des 95 %, chaque RIP de plus ne rapporte presque rien : il vaut mieux un attaquant supplémentaire.",
		'mb.curve.aria':
			'Probabilité de casser la lune selon le nombre de RIP, de 1 à {rip} RIP, jusqu’à {probability} %.',
		'mb.curve.axisX': '{rip} RIP',
		'mb.curve.point': '{rip} RIP · {probability} %',
		'mb.curve.target': '{target} % dès {rip} RIP',
		'mb.curve.unreachable': '{target} % hors d’atteinte à {attackers} attaquant(s)',
		'mb.curve.table': 'Voir les valeurs',
		'mb.curve.col.rip': 'RIP',
		'mb.curve.col.probability': 'Chances',

		'mb.error.size': 'Entre une taille de lune valide pour voir le résultat.',
		'mb.error.rip': 'Entre le nombre de RIP de chaque attaquant pour voir le résultat.',
		'mb.error.attackers': 'Il faut entre 1 et 4 attaquants.',

		'exp.intro':
			"Combien une expédition peut-elle rapporter, et combien de vaisseaux faut-il envoyer pour tout ramener ? La trouvaille maximale dépend de l'univers (vitesse d'économie et score du premier), la capacité de tes vaisseaux de ton niveau d'hyperespace.",

		'exp.step.universe': 'Choisir un univers',
		'exp.step.universe.help':
			"La trouvaille maximale se calcule à partir des réglages de l'univers : sa vitesse d'économie et le score du joueur numéro 1.",

		'exp.step.class': 'Ta classe',
		'exp.step.class.help':
			"Seul l'explorateur profite de la vitesse d'économie de l'univers et de son bonus de classe sur les trouvailles. Le collecteur emporte plus de fret par transporteur.",
		'exp.class.label': 'Classe de personnage',
		'exp.class.explorer': 'Explorateur',
		'exp.class.collector': 'Collecteur',
		'exp.class.general': 'Général',

		'exp.step.lifeform': 'Bonus des formes de vie',
		'exp.step.lifeform.help':
			"Recopie les totaux de ta page « Bonus des formes de vie » dans le jeu, en pourcentage. Laisse vide ce que tu n'as pas.",
		'exp.lf.resources': "Ressources trouvées en expédition",
		'exp.lf.explorer': 'Bonus de classe Explorateur',
		'exp.lf.cargo': 'Fret des transporteurs',
		'exp.lf.info': 'Autres bonus d\'expédition',
		'exp.lf.info.help':
			"Ces bonus ne changent ni la trouvaille maximale ni le fret : ils sont rappelés dans le rapport, pour information.",
		'exp.lf.ships': 'Vaisseaux trouvés',
		'exp.lf.darkMatter': 'Antimatière trouvée',
		'exp.lf.fleetLoss': 'Réduction des pertes de flotte',

		'exp.applied': 'Calculé pour : {list}',
		'exp.applied.explorer': 'classe +{value} %',
		'exp.applied.resources': 'ressources +{value} %',
		'exp.applied.cargo': 'fret +{value} %',
		'exp.info.title': 'Tes autres bonus en expédition',
		'exp.info.ships': 'Vaisseaux trouvés : +{value} %',
		'exp.info.darkMatter': 'Antimatière trouvée : +{value} %',
		'exp.info.fleetLoss': 'Pertes de flotte : −{value} %',

		'exp.step.fleet': 'Ta flotte',
		'exp.step.fleet.help':
			"Ton niveau d'hyperespace augmente le fret de chaque vaisseau, et un éclaireur dans la flotte double la trouvaille.",
		'exp.hyperspace.label': 'Hyperespace',
		'exp.hyperspace.range': 'Niveau de la technologie hyperespace, de 0 à {max}.',
		'exp.pathfinder': 'Un éclaireur dans la flotte',
		'exp.pathfinder.help':
			'L’éclaireur double la trouvaille maximale. Sans lui, tu ne ramènes que la moitié.',

		'exp.result.title': "Fret d'expédition",
		'exp.result.find': 'de ressources au maximum par expédition',
		'exp.result.capacity': '{capacity} de fret chacun',
		'exp.result.top': 'Univers {universe} · le premier a {score} points',

		'exp.ship.largeCargo': 'grands transporteurs',
		'exp.ship.smallCargo': 'petits transporteurs',

		'exp.error.universe': 'Choisis un univers pour voir le résultat.',
		'exp.error.data': "Cet univers ne renvoie pas les réglages nécessaires au calcul.",
		'exp.error.level': "Entre ton niveau d'hyperespace pour voir le résultat.",
		'exp.error.bonus': '« {field} » doit être un pourcentage, par exemple 12,5.',

		'pl.intro':
			"Tout l'annuaire de l'univers, chargé d'un coup : filtre par nom, par galaxie, par système solaire ou par statut, puis ouvre un joueur pour voir ses scores, ses planètes et ses lunes. Chaque coordonnée est un lien direct vers la vue galaxie.",

		'pl.step.universe': 'Choisir un univers',
		'pl.step.universe.help':
			"Les joueurs sont propres à un univers : commence par choisir le tien.",

		'pl.step.filter': 'Filtrer la liste',
		'pl.step.filter.help':
			"Tous les filtres agissent sur la liste déjà chargée : rien à valider, rien à recharger. Le nom ignore la casse et les accents (« elysee » trouve « Élysée »). Un joueur est retenu si l'une de ses planètes est dans la galaxie ou le système demandé.",
		'pl.search.label': 'Nom',
		'pl.search.placeholder': 'Nom du joueur',
		'pl.filter.label': 'Filtrer par statut',
		'pl.filter.galaxy': 'Galaxie',
		'pl.filter.system': 'Système',
		'pl.sort.label': 'Trier par',
		'pl.sort.name': 'Nom',
		'pl.sort.position': 'Position',
		'pl.coords.age':
			"Positions issues du relevé de galaxie de l'univers, vieux de {hours} h : un joueur arrivé depuis n'a pas encore de coordonnées.",

		'pl.status.active': 'Actif',
		'pl.status.inactive': 'Inactif (7 j)',
		'pl.status.longInactive': 'Inactif (28 j)',
		'pl.status.vacation': 'Vacances',
		'pl.status.banned': 'Banni',
		'pl.status.outlaw': 'Hors-la-loi',
		'pl.status.admin': 'Administrateur',

		'pl.list.count': '{matching} joueur(s) sur {total} dans l’univers.',
		'pl.list.capped':
			'{shown} premiers affichés, sur {matching} joueur(s) retenus ({total} dans l’univers) — affine le filtre pour voir les autres.',
		'pl.list.empty': 'Aucun joueur ne correspond.',
		'pl.list.more': 'Afficher {count} de plus',

		'pl.loading': "Chargement de l'annuaire de l'univers…",
		'pl.loading.detail': 'Chargement du joueur…',
		'pl.error.roster': "Impossible de charger l'annuaire de cet univers.",
		'pl.error.detail': 'Impossible de charger ce joueur.',

		'pl.detail.title': 'Joueur',
		'pl.detail.pick': 'Choisis un joueur dans la liste pour voir son détail.',
		'pl.detail.summary': '{planets} planète(s) · {moons} lune(s)',
		'pl.detail.scores': 'Scores',
		'pl.detail.planets': 'Planètes et lunes',

		'pl.score.total': 'Général',
		'pl.score.economy': 'Économie',
		'pl.score.research': 'Recherche',
		'pl.score.military': 'Militaire',
		'pl.score.militaryBuilt': 'Militaire construit',
		'pl.score.militaryDestroyed': 'Militaire détruit',
		'pl.score.militaryLost': 'Militaire perdu',
		'pl.score.honour': 'Honneur',

		'gm.intro':
			"Vois d'un coup d'œil où l'univers est peuplé : chaque case est un système, plus elle est claire plus il s'y passe des choses. Clique une case pour voir qui y habite.",

		'gm.step.universe': 'Choisir un univers',
		'gm.step.universe.help':
			"La carte est propre à un univers : commence par choisir le tien.",

		'gm.step.map': 'Lire la carte',
		'gm.step.map.help':
			"Une ligne par galaxie, une colonne par système. Choisis ce que la couleur compte, et éventuellement les statuts à retenir.",

		'gm.metric.label': 'Colorer par',
		'gm.metric.planets': 'Planètes',
		'gm.metric.inactive': 'Inactifs',

		'gm.filter.label': 'Ne compter que',

		'gm.cell.planets':
			'{coords} — {planets} planète(s), {players} joueur(s), {moons} lune(s)',
		'gm.cell.inactive':
			'{coords} — {inactive} planète(s) inactive(s) sur {planets}, {players} joueur(s)',

		'gm.legend.empty': 'Vide',
		'gm.legend.label': 'Légende : choisir les teintes à montrer',
		'gm.legend.count': '{count} système(s)',
		'gm.legend.shown': '{count} système(s) mis en avant.',
		'gm.legend.reset': 'Tout montrer',
		'gm.legend.unit.planets': 'planètes par système',
		'gm.legend.unit.inactive': 'planètes inactives par système',

		'gm.summary':
			'{planets} planète(s) placée(s) sur {galaxies} galaxie(s) × {systems} systèmes.',

		'gm.loading': "Chargement de l'annuaire de l'univers…",
		'gm.error.roster': "Impossible de charger l'annuaire de cet univers.",

		'gm.detail.title': 'Système',
		'gm.detail.pick': 'Clique une case de la carte pour voir qui habite ce système.',
		'gm.detail.system': 'Système {coords}',
		'gm.detail.empty': 'Personne dans ce système.',
		'gm.detail.moon': 'Lune',

		'gm.player.label': 'Joueur',
		'gm.player.placeholder': 'Tape le début de son nom',
		'gm.player.full': '{max} joueurs au plus : retire-en un pour en ajouter',
		'gm.player.hint':
			"Ajoute jusqu'à {max} joueurs ou alliances, chacun dans sa couleur, pour comparer leurs positions. Une alliance compte pour une seule couleur, quelle que soit sa taille.",
		'gm.alliance.label': 'Alliance',
		'gm.alliance.placeholder': 'Tag ou nom',
		'gm.alliance.none': 'Aucune alliance de ce tag ou de ce nom dans cet univers.',
		'gm.alliance.already': 'Cette alliance est déjà sur la carte.',
		'gm.alliance.count': '{members} membre(s)',
		'gm.alliance.summary': '{members} membre(s), {planets} planète(s) dans {systems} système(s)',
		'gm.alliance.spread': 'Planètes par galaxie',
		'gm.alliance.systems': 'Voir les {systems} système(s)',
		'gm.alliance.members': 'Membres ({members}) : en ajouter un à part',
		'gm.alliance.single': 'Mettre {name} sur la carte dans sa propre couleur',
		'gm.player.already': 'Ce joueur est déjà sur la carte.',
		'gm.player.remove': 'Retirer {name} de la carte',
		'gm.player.clearAll': 'Retirer tout le monde',
		'gm.player.shared': 'Systèmes en commun',
		'gm.player.shared.none': 'aucun système partagé',
		'gm.player.shared.count': '{systems} système(s) où se côtoient plusieurs entrées de la carte',
		'gm.player.suggestions': 'Joueurs correspondants',
		'gm.player.clear': 'Effacer',
		'gm.player.none': 'Aucun joueur de ce nom dans cet univers.',
		'gm.player.unplaced': "pas encore placé sur la carte (l'annuaire a quelques jours de retard)",
		'gm.player.summary': '{planets} planète(s) dans {systems} système(s)',
		'gm.cell.marked': '— chez {names}',

		'al.intro':
			"Cherche une alliance par son nom ou son tag pour voir son effectif complet : chaque membre avec son statut, le fondateur, et la part de l'alliance encore active.",

		'al.step.universe': 'Choisir un univers',
		'al.step.universe.help':
			"Les alliances sont propres à un univers : commence par choisir le tien.",

		'al.step.search': 'Chercher une alliance',
		'al.step.search.help':
			"La recherche porte sur le nom et sur le tag, en ignorant la casse et les accents. Un tag exact remonte en premier, puis les alliances les plus nombreuses.",
		'al.search.label': 'Nom ou tag',
		'al.search.placeholder': 'Nom ou tag de l’alliance',
		'al.filter.label': 'Filtrer les membres par statut',

		'al.list.count': '{shown} alliance(s) affichée(s) sur {total} trouvée(s).',
		'al.list.empty': 'Aucune alliance ne correspond.',
		'al.list.biggest': 'Les {shown} plus grosses alliances sur {total}. Tape un nom ou un tag pour chercher.',
		'al.list.members': '{count} membre(s)',

		'al.loading': 'Recherche en cours…',
		'al.loading.detail': 'Chargement de l’alliance…',
		'al.error.search': 'La recherche a échoué.',
		'al.error.detail': 'Impossible de charger cette alliance.',

		'al.detail.title': 'Alliance',
		'al.detail.pick': 'Choisis une alliance dans la liste pour voir son effectif.',
		'al.detail.searchFirst': 'Cherche une alliance pour voir son effectif.',
		'al.detail.summary': '{members} membre(s)',
		'al.detail.founded': 'fondée en {year}',
		'al.detail.open': 'recrutement ouvert',
		'al.detail.closed': 'recrutement fermé',
		'al.detail.homepage': 'Site de l’alliance',
		'al.detail.breakdown': 'Répartition',
		'al.detail.breakdown.overlap':
			"Les statuts se cumulent — un membre en vacances qui ne se connecte plus est les deux à la fois — donc le total dépasse l'effectif.",
		'al.detail.members': 'Membres',
		'al.detail.founder': 'Fondateur',
		'al.members.empty': 'Aucun membre ne correspond au filtre.',
		'al.members.unknown': 'Joueur introuvable',

		'ml.intro':
			"Une lune apparaît quand un combat laisse des débris sur la position, et les chances plafonnent à 20 % à partir de 2 000 000 de débris. Voici combien de vaisseaux il faut sacrifier pour atteindre ce plafond dans ton univers, et le lien direct vers la position.",

		'ml.step.universe': 'Choisir un univers',
		'ml.step.universe.help':
			"Le taux de débris de l'univers décide du nombre de vaisseaux à casser : plus il est élevé, moins il en faut.",

		'ml.step.coords': 'Coordonnées',
		'ml.coords.label': 'Position',
		'ml.coords.help': 'Galaxie, système et position, par exemple 4:212:8.',
		'ml.step.coords.help':
			'La position visée, pour générer le lien vers la vue galaxie de ton univers.',
		'ml.coords.range':
			'Galaxie, système et position, de 1:1:1 à {galaxies}:{systems}:{positions}.',

		'ml.result.title': 'Lunage',
		'ml.result.debris': 'Débris des vaisseaux : {percent} %',
		'ml.result.threshold': 'Pour atteindre {debris} de débris, soit {chance} % de chances de lune.',
		'ml.result.copy': 'Copier le lien',

		'ml.error.universe': 'Choisis un univers pour voir le résultat.',
		'ml.error.data': 'Cet univers ne renvoie pas son taux de débris.',
		'ml.error.coordinates': 'Entre des coordonnées valides pour voir le résultat.',

		'fl.intro':
			"Combien de temps met une flotte, la tienne ou celle d'en face, pour aller d'une position à une autre, à chaque palier de vitesse. Les vitesses de flotte et la forme (galaxies circulaires) viennent de l'univers choisi ; le calcul d'heure, au-dessus des durées, sert à caler un retour à la seconde.",

		'fl.step.route': 'Trajet',
		'fl.step.route.help':
			'Les coordonnées de départ et d’arrivée. Un collage depuis le jeu remplit les trois cases. La position 16 est celle des expéditions.',
		'fl.origin': 'Départ',
		'fl.target': 'Arrivée',
		'fl.route.help': 'Galaxie, système et position, par exemple 2:106:15.',
		'fl.route.range': 'De 1:1:1 à {galaxies}:{systems}:{positions}.',

		'fl.step.fleet': 'Flotte',
		'fl.step.fleet.help':
			"Le vaisseau le plus lent donne la vitesse de toute la flotte. La classe du joueur qui l'envoie peut l'accélérer ; le bonus de classe des formes de vie n'est pas compté, il ne se voit pas chez un autre joueur.",
		'fl.ship': 'Vaisseau le plus lent',
		'fl.class': 'Classe',
		'fl.class.collector': 'Collecteur',
		'fl.class.collector.hint': 'Transporteurs plus rapides',
		'fl.class.general': 'Général',
		'fl.class.general.hint': 'Combat, éclaireur et recycleur plus rapides ; vitesse par pas de 5 %',
		'fl.class.explorer': 'Explorateur',
		'fl.class.explorer.hint': 'Pas de bonus de vitesse de vol',
		'fl.mission': 'Mission (vitesse de flotte de l’univers)',
		'fl.mission.choice': '{mission} ×{speed}',
		'fl.mission.peaceful': 'Pacifique',
		'fl.mission.peaceful.hint': 'Transport, stationnement, expédition, exploitation, colonisation',
		'fl.mission.war': 'Guerre',
		'fl.mission.war.hint': 'Attaque, attaque groupée, espionnage, destruction',
		'fl.mission.holding': 'Maintien',
		'fl.mission.holding.hint': 'Stationner chez un allié',

		'fl.step.drives': 'Propulsions',
		'fl.step.drives.help':
			"Les niveaux de propulsion du joueur qui envoie la flotte : les tiens, ou ceux d'un rapport d'espionnage. Laissé vide, un niveau compte pour 0.",
		'fl.drive.combustion': 'Combustion',
		'fl.drive.impulse': 'Impulsion',
		'fl.drive.hyperspace': 'Hyperespace',

		'fl.step.lifeform': 'Formes de vie',
		'fl.step.lifeform.help':
			'Les bonus en % de la page « Bonus des formes de vie » du joueur qui envoie la flotte : la vitesse du vaisseau choisi (onglet Vaisseaux) et, pour le Collecteur ou le Général, le bonus de classe. Invisibles chez un autre joueur : laissés vides, ils comptent pour 0.',
		'fl.lifeform.shipSpeed': 'Vitesse du vaisseau (%)',
		'fl.lifeform.classUpgrade': 'Bonus de classe (%)',

		'fl.result.title': 'Durées de vol',
		'fl.result.meta': 'Distance {distance} · vitesse {speed} · univers ×{universe}',
		'fl.result.speed': 'Vitesse',
		'fl.result.oneWay': 'Aller',
		'fl.result.roundTrip': 'Aller-retour',
		'fl.result.pick': 'Mettre dans le calcul d’heure',
		'fl.result.hint': 'Un clic sur une durée la met dans le calcul d’heure.',

		'fl.error.universe': 'Choisis un univers pour voir les durées.',
		'fl.error.empty': 'Les durées s’affichent dès que le départ et l’arrivée sont remplis.',
		'fl.error.origin': 'Départ illisible : écris des coordonnées comme 2:106:15.',
		'fl.error.target': 'Arrivée illisible : écris des coordonnées comme 2:110:16.',
		'fl.error.ship': 'Choisis le vaisseau le plus lent de la flotte.',
		'fl.error.drive': 'Niveau de {drive} illisible.',
		'fl.error.lifeform': 'Bonus illisible : {bonus}. Écris un pourcentage comme 12,5.',

		'fl.clock.title': 'Calcul d’heure',
		'fl.clock.base': 'Heure',
		'fl.clock.now': 'Maintenant',
		'fl.clock.sign': 'Opération',
		'fl.clock.add': '+ Ajouter',
		'fl.clock.subtract': '− Retirer',
		'fl.clock.duration': 'Durée',
		'fl.clock.duration.placeholder': '2:30:00 ou 1j 2h',
		'fl.clock.result': 'Résultat :',
		'fl.clock.reuse': 'Reprendre comme heure',
		'fl.clock.help':
			"Colle l'heure du jeu (03.11.2026 21:45:12, ou juste 21:45:12 pour aujourd'hui) et une durée. Le calcul se fait à l'heure de ton appareil.",
		'fl.clock.error.time': 'Heure illisible : écris par exemple 03.11.2026 21:45:12.',
		'fl.clock.error.duration': 'Durée illisible : écris par exemple 1j 2h 30m, ou 2:30:00.',

		'cs.intro':
			"Simule le même combat des dizaines de fois et lis la moyenne : chances de victoire, pertes de chaque camp, défenses reconstruites, champ de débris, chances de lune et pillage. Cette première version tient compte des technologies de combat, pas encore des bonus de classe ni de formes de vie.",

		'cs.step.attacker': 'Attaquant',
		'cs.step.attacker.help':
			"Les niveaux des technologies Armes, Bouclier et Protection (de 0 à {max}), l'hyperespace pour le fret qui ramène le pillage, et la flotte envoyée.",
		'cs.step.defender': 'Défenseur',
		'cs.step.defender.help':
			"Recopie le rapport d'espionnage : technologies de combat, vaisseaux à quai et défenses.",
		'cs.step.resources': 'Ressources sur la planète',
		'cs.step.resources.help':
			"Ce que le rapport d'espionnage montre sur la planète. Un attaquant victorieux en emporte une part, dans la limite de son fret.",
		'cs.step.run': 'Simulation',
		'cs.step.run.help':
			'Chaque combat est tiré au hasard : plus de simulations donnent des moyennes plus stables, mais prennent plus de temps sur une grosse flotte.',

		'cs.tech.weapons': 'Armes',
		'cs.tech.shielding': 'Bouclier',
		'cs.tech.armour': 'Protection',
		'cs.tech.hyperspace': 'Hyperespace',
		'cs.ships': 'Vaisseaux',
		'cs.defenses': 'Défenses',
		'cs.plunder': 'Part pillable',
		'cs.runs': 'Nombre de combats simulés',
		'cs.simulate': 'Simuler le combat',

		'cs.result.title': 'Issue du combat',
		'cs.result.runs': 'Moyenne sur {runs} combats',
		'cs.result.empty': 'Lance la simulation pour voir le résultat.',
		'cs.result.running': 'Simulation en cours… {progress} %',
		'cs.result.stale': 'Les paramètres ont changé depuis cette simulation : relance-la pour mettre le résultat à jour.',
		'cs.result.win': "de victoires de l'attaquant",
		'cs.result.outcomes': 'Défenseur {defender} % · nul {draw} % · {rounds} tours en moyenne',
		'cs.result.attackerLosses': "Pertes de l'attaquant",
		'cs.result.defenderLosses': 'Pertes du défenseur',
		'cs.result.noLoss': 'Aucune perte.',
		'cs.result.rebuilt': '{count} reconstruites',
		'cs.result.resources': 'Ressources (moyenne)',
		'cs.result.row.attackerLosses': 'Pertes attaquant',
		'cs.result.row.defenderLosses': 'Pertes défenseur',
		'cs.result.row.debris': 'Champ de débris',
		'cs.result.row.plunder': 'Pillage',
		'cs.result.balance': "Bilan de l'attaquant",
		'cs.result.balance.help':
			"Pillage et champ de débris, moins les pertes de l'attaquant. Le deutérium consommé pour le vol n'est pas compté.",
		'cs.result.recyclers': 'Recycleurs pour le champ de débris',
		'cs.result.moon': 'Chances de lune',
		'cs.result.for':
			'Univers {universe} : débris des vaisseaux {debris} %, des défenses {defenseDebris} %, défenses reconstruites {repair} %.',
		'cs.result.forDefault':
			'Sans univers choisi : débris des vaisseaux {debris} %, défenses reconstruites {repair} %.',

		'cs.error.attacker': "Ajoute au moins un vaisseau à l'attaquant pour lancer la simulation.",
		'cs.error.defender': 'Ajoute au moins un vaisseau ou une défense au défenseur pour lancer la simulation.',
		'cs.error.tech': 'Les niveaux de technologie vont de 0 à 40.',
		'cs.error.count': 'Les nombres de vaisseaux et de défenses doivent être des nombres entiers.',
		'cs.error.resources': 'Les ressources doivent être des nombres entiers.',
		'cs.error.engine': 'La simulation a échoué.',

		'srv.intro':
			"Les réglages d'un univers : vitesses, débris, taille de la galaxie, score du premier. Utile pour savoir à quoi s'attendre avant de s'y installer, ou pour régler les autres calculateurs.",

		'srv.step.universe': 'Choisir un univers',
		'srv.step.universe.help':
			"Choisis ta communauté puis ton univers. La liste vient directement de Gameforge : seuls les univers encore ouverts apparaissent.",
		'srv.language': 'Communauté',
		'srv.universe': 'Univers',
		'srv.subtitle': 'Univers {number} · {lang}',
		'srv.unnamed': 'Univers {number}',

		'srv.loadingUniverses': 'Chargement de la liste des univers…',
		'srv.loading': 'Chargement des réglages…',
		'srv.error.universes': 'Impossible de charger la liste des univers.',
		'srv.error.data': 'Impossible de charger les réglages de cet univers.',
		'api.unreachable': 'Le serveur de données ne répond pas : vérifie ta connexion, puis réessaie.',
		'api.notFound': 'Cet univers est introuvable : il a peut-être fermé ou fusionné.',
		'api.upstream': 'Les serveurs de Gameforge ne répondent pas pour le moment.',
		'api.failed': 'La requête a échoué.',
		'api.retry': 'Réessayer',
		'report.jump': 'Voir le résultat',

		'srv.group.universe': 'Univers',
		'srv.group.speed': 'Vitesses',
		'srv.group.combat': 'Combat et débris',
		'srv.group.economy': 'Économie',

		'srv.version': 'Version du jeu',
		'srv.galaxies': 'Nombre de galaxies',
		'srv.systems': 'Systèmes par galaxie',
		'srv.bonusFields': 'Cases supplémentaires',
		'srv.donutGalaxy': 'Galaxies cycliques',
		'srv.donutSystem': 'Systèmes cycliques',
		'srv.timezone': 'Fuseau horaire',

		'srv.speed': "Vitesse d'économie",
		'srv.fleetPeaceful': 'Vitesse de flotte (paix)',
		'srv.fleetWar': 'Vitesse de flotte (guerre)',
		'srv.fleetHolding': 'Vitesse de flotte (retenue)',
		'srv.research': 'Durée de recherche',

		'srv.debris': 'Débris des vaisseaux',
		'srv.debrisDef': 'Débris des défenses',
		'srv.deutInDebris': 'Deutérium dans les débris',
		'srv.repair': 'Réparation du bouclier',
		'srv.defToTF': 'Défenses réparables',
		'srv.acs': 'Attaque groupée (AGR)',
		'srv.rapidFire': 'Feu rapide',
		'srv.bashlimit': 'Limite de bash',

		'srv.topScore': 'Score du premier',
		'srv.deutSave': 'Consommation de deutérium',
		'srv.probeCargo': 'Capacité de fret des sondes',
		'srv.hyperspaceCargo': 'Fret par niveau d\'hyperespace',
		'srv.marketplace': 'Place de marché',
		'srv.tradeRatio': "Taux d'échange officiel",

		'lang.label': 'Langue',

		'footer.fanMade': 'outil fait par un fan',
		'footer.support': 'Offre-moi un café',
	},
	en: {
		'brand': 'Astrolabe',
		'tagline': 'Calculators and universe data for OGame',

		'nav.label': 'Tools',
		'nav.trader': 'Trade',
		'nav.moonbreak': 'Moonbreak',
		'nav.expeditions': 'Expeditions',
		'nav.moonlock': 'Moon shot',
		'nav.flight': 'Flight times',
		'nav.combat': 'Combat simulator',
		'nav.players': 'Players',
		'nav.galaxymap': 'Galaxy map',
		'nav.alliances': 'Alliances',
		'nav.server': 'Server settings',
		'nav.group.calc': 'Calculators',
		'nav.group.data': 'Universe data',
		'soon.stamp': 'Soon',
		'soon.note':
			'The combat simulator is coming soon: it is waiting to read spy reports so it can fill in the defender for you.',

		'universe.label': 'Universe',
		'universe.age': 'dump {hours} h old',
		'universe.ageDays': 'dump {days} days old',
		'universe.none': 'Pick a universe in the menu to load its data.',
		'help.show': 'Show help',
		'help.hide': 'Hide help',
		'intro.show': 'How does it work?',
		'intro.hide': 'Hide the explanation',

		'common.yes': 'Yes',
		'common.no': 'No',

		'calc.title': 'Trade calculator',
		'calc.intro':
			'Convert one resource into another through the merchant. Pick what you want to trade, the amount, the rate and the split: the result is computed automatically.',

		'step.resource': 'Resource to trade',
		'step.resource.help': 'Pick the resource you want to convert.',

		'step.amount': 'Amount to trade',
		'step.amount.help': 'How much of this resource do you want to trade?',

		'step.rate': 'Exchange rate',
		'step.rate.help':
			'The rate compares the value of resources (metal : crystal : deuterium). For example 2 : 1.5 : 1 means 2 metal or 1.5 crystal are worth 1 deuterium.',
		'step.rate.presets': 'Common rates',
		'step.rate.custom': 'Custom rate',
		'step.rate.invalid': 'Unusable rate: all three values must be numbers greater than zero.',

		'step.split': 'Split the result',
		'step.split.help':
			'Split what you receive between the two other resources. The total is always 100%.',

		'result.title': 'You get',
		'result.empty': 'Enter an amount to see the result.',
		'result.for': 'In exchange for',
		'result.copy': 'Copy summary',
		'result.copied': 'Copied!',

		'resource.metal': 'Metal',
		'resource.crystal': 'Crystal',
		'resource.deut': 'Deuterium',
		'resource.metal.short': 'M',
		'resource.crystal.short': 'C',
		'resource.deut.short': 'D',

		'copy.trade': 'Trade:',
		'copy.against': 'Against:',
		'copy.delivery': 'Deliver to:',
		'copy.planet': 'planet',
		'copy.moon': 'moon',

		'step.destination': 'Delivery',
		'step.destination.help':
			'Optional: the planet or moon the other player should deliver to. It is added to the copied summary, linked to the galaxy view of the picked universe, and remembered for next time.',
		'destination.coords': 'Coordinates',
		'destination.type': 'Destination type',
		'destination.planet': 'Planet',
		'destination.moon': 'Moon',
		'destination.hint': 'Galaxy, system and position, for example 2:5:15.',
		'destination.invalid':
			'Incomplete coordinates: fill in the three boxes, for example 2:5:15. They will not be copied.',
		'destination.open': 'Open {coords} in the galaxy view',
		'destination.notCopied': 'They will not be copied.',
		'coords.galaxy': 'Galaxy',
		'coords.system': 'System',
		'coords.position': 'Position',
		'coords.problem.format': 'Fill in the three boxes, for example 2:106:15.',
		'coords.problem.galaxy': 'Galaxy out of the universe: it only has {max}.',
		'coords.problem.system': 'System out of the universe: there are only {max} per galaxy.',
		'coords.problem.position': 'Position out of range: {max} at most.',
		'coords.problem.of': '{field}: {problem}',

		'home.add': 'My planets: pick my player',
		'home.label': '{name}’s planets…',
		'home.places': 'My planets',
		'home.player': 'My player',
		'home.placeholder': 'Type the start of your name',
		'home.none': 'No player by that name in this universe.',
		'home.change': 'Change',
		'home.cancel': 'Cancel',
		'home.forget': 'Forget my player',
		'home.loading': 'Loading your planets…',
		'home.error': 'Roster unreachable: type the coordinates by hand.',
		'home.missing': '{name} no longer shows up in this universe.',
		'home.hasMoon': 'moon',
		'home.asOf': 'Positions as of {date}, refreshed weekly by Gameforge.',

		'mb.title': 'Moonbreak',
		'mb.intro':
			'Estimate your odds of destroying a moon with Deathstars, and what the attempt will cost you. The bigger the moon, the harder it is to break — but the more of your Deathstars it takes down.',

		'mb.step.size': 'Moon size',
		'mb.step.size.help':
			'The size is shown in the galaxy view, in km. It drives both your chance of success and the risk of losing Deathstars.',
		'mb.size.label': 'Size (km)',
		'mb.size.range': 'Between {min} km and {max} km.',

		'mb.step.attackers': 'Deathstars',
		'mb.step.attackers.help':
			'How many Deathstars each attacker sends. Every attacker splits their fleet over 6 waves. Up to 4 attackers. They fire in the order you list them: that does not change the odds of breaking the moon, but whoever opens exposes their whole fleet and loses more.',
		'mb.attacker': 'Attacker {n}',
		'mb.attacker.add': '+ Add an attacker',
		'mb.attacker.remove': 'Remove attacker {n}',

		'mb.result.title': 'Result',
		'mb.result.probability': 'chance to break the moon',
		'mb.result.losses': 'Estimated losses',
		'mb.result.band': 'chance to lose between {min} and {max} Deathstars',
		'mb.result.mean': 'Average losses:',

		'mb.waves.uniform': '{waves} waves of {rip} Deathstars.',
		'mb.waves.mixed': '{wavesA} wave(s) of {ripA} and {wavesB} wave(s) of {ripB} Deathstars.',
		'mb.waves.partial': '{waves} wave(s) of 1 Deathstar.',

		'mb.curve.title': 'Probability curve',
		'mb.curve.help':
			'The same {attackers} attacker(s), with a larger or smaller fleet spread evenly between them. Past the 95 % mark each extra Deathstar buys almost nothing: bring another attacker instead.',
		'mb.curve.aria':
			'Chance of breaking the moon by Deathstar count, from 1 to {rip} RIP, up to {probability} %.',
		'mb.curve.axisX': '{rip} RIP',
		'mb.curve.point': '{rip} RIP · {probability} %',
		'mb.curve.target': '{target} % from {rip} RIP',
		'mb.curve.unreachable': '{target} % out of reach with {attackers} attacker(s)',
		'mb.curve.table': 'Show the values',
		'mb.curve.col.rip': 'RIP',
		'mb.curve.col.probability': 'Chance',

		'mb.error.size': 'Enter a valid moon size to see the result.',
		'mb.error.rip': "Enter each attacker's Deathstar count to see the result.",
		'mb.error.attackers': 'You need between 1 and 4 attackers.',

		'exp.intro':
			'How much can one expedition bring back, and how many ships does it take to carry it home? The maximum find comes from the universe (economy speed and top score); your ships’ capacity comes from your hyperspace technology.',

		'exp.step.universe': 'Pick a universe',
		'exp.step.universe.help':
			'The maximum find is derived from the universe settings: its economy speed and the score of the number one player.',

		'exp.step.class': 'Your class',
		'exp.step.class.help':
			"Only the Discoverer's finds grow with the universe economy speed and the class bonus. The Collector carries more per cargo ship.",
		'exp.class.label': 'Character class',
		'exp.class.explorer': 'Discoverer',
		'exp.class.collector': 'Collector',
		'exp.class.general': 'General',

		'exp.step.lifeform': 'Lifeform bonuses',
		'exp.step.lifeform.help':
			'Copy the totals from your in-game "Lifeform bonuses" page, as percentages. Leave empty what you do not have.',
		'exp.lf.resources': 'Expedition resources found',
		'exp.lf.explorer': 'Discoverer class bonus',
		'exp.lf.cargo': 'Cargo ship capacity',
		'exp.lf.info': 'Other expedition bonuses',
		'exp.lf.info.help':
			'These bonuses change neither the maximum find nor the cargo: the report lists them, for information.',
		'exp.lf.ships': 'Ships found',
		'exp.lf.darkMatter': 'Dark Matter found',
		'exp.lf.fleetLoss': 'Fleet loss reduction',

		'exp.applied': 'Computed for: {list}',
		'exp.applied.explorer': 'class +{value} %',
		'exp.applied.resources': 'resources +{value} %',
		'exp.applied.cargo': 'cargo +{value} %',
		'exp.info.title': 'Your other expedition bonuses',
		'exp.info.ships': 'Ships found: +{value} %',
		'exp.info.darkMatter': 'Dark Matter found: +{value} %',
		'exp.info.fleetLoss': 'Fleet losses: −{value} %',

		'exp.step.fleet': 'Your fleet',
		'exp.step.fleet.help':
			'Hyperspace technology raises every ship’s cargo, and a Pathfinder in the fleet doubles the find.',
		'exp.hyperspace.label': 'Hyperspace',
		'exp.hyperspace.range': 'Hyperspace technology level, from 0 to {max}.',
		'exp.pathfinder': 'A Pathfinder in the fleet',
		'exp.pathfinder.help':
			'The Pathfinder doubles the maximum find. Without one you only bring back half of it.',

		'exp.result.title': 'Expedition freight',
		'exp.result.find': 'resources at most per expedition',
		'exp.result.capacity': '{capacity} cargo each',
		'exp.result.top': 'Universe {universe} · the top player has {score} points',

		'exp.ship.largeCargo': 'Large Cargos',
		'exp.ship.smallCargo': 'Small Cargos',

		'exp.error.universe': 'Pick a universe to see the result.',
		'exp.error.data': 'This universe does not report the settings the calculation needs.',
		'exp.error.level': 'Enter your hyperspace level to see the result.',
		'exp.error.bonus': '"{field}" must be a percentage, e.g. 12.5.',

		'pl.intro':
			'The whole roster of the universe, loaded at once: filter by name, galaxy, solar system or status, then open a player for their scores, planets and moons. Every coordinate links straight into the galaxy view.',

		'pl.step.universe': 'Pick a universe',
		'pl.step.universe.help': 'Players belong to a universe: start by picking yours.',

		'pl.step.filter': 'Filter the list',
		'pl.step.filter.help':
			'Every control filters the list already loaded: nothing to submit, nothing to reload. The name ignores case and accents (“elysee” finds “Élysée”). A player is kept when any of their planets sits in the galaxy or the system asked for.',
		'pl.search.label': 'Name',
		'pl.search.placeholder': 'Player name',
		'pl.filter.label': 'Filter by status',
		'pl.filter.galaxy': 'Galaxy',
		'pl.filter.system': 'System',
		'pl.sort.label': 'Sort by',
		'pl.sort.name': 'Name',
		'pl.sort.position': 'Position',
		'pl.coords.age':
			'Positions come from the universe’s galaxy dump, {hours} h old: a player who joined since has no coordinates yet.',

		'pl.status.active': 'Active',
		'pl.status.inactive': 'Inactive (7 d)',
		'pl.status.longInactive': 'Inactive (28 d)',
		'pl.status.vacation': 'Vacation',
		'pl.status.banned': 'Banned',
		'pl.status.outlaw': 'Outlaw',
		'pl.status.admin': 'Administrator',

		'pl.list.count': '{matching} of the {total} players in the universe.',
		'pl.list.capped':
			'First {shown} shown, out of {matching} matching player(s) ({total} in the universe) — narrow the filter to see the rest.',
		'pl.list.empty': 'No player matches.',
		'pl.list.more': 'Show {count} more',

		'pl.loading': "Loading the universe's roster…",
		'pl.loading.detail': 'Loading the player…',
		'pl.error.roster': "Could not load this universe's roster.",
		'pl.error.detail': 'Could not load this player.',

		'pl.detail.title': 'Player',
		'pl.detail.pick': 'Pick a player from the list to see the details.',
		'pl.detail.summary': '{planets} planet(s) · {moons} moon(s)',
		'pl.detail.scores': 'Scores',
		'pl.detail.planets': 'Planets and moons',

		'pl.score.total': 'Overall',
		'pl.score.economy': 'Economy',
		'pl.score.research': 'Research',
		'pl.score.military': 'Military',
		'pl.score.militaryBuilt': 'Military built',
		'pl.score.militaryDestroyed': 'Military destroyed',
		'pl.score.militaryLost': 'Military lost',
		'pl.score.honour': 'Honour',

		'gm.intro':
			'See at a glance where a universe is crowded: each cell is a system, the brighter it is the more goes on there. Click a cell to see who lives in it.',

		'gm.step.universe': 'Pick a universe',
		'gm.step.universe.help': 'The map belongs to a universe: start by picking yours.',

		'gm.step.map': 'Read the map',
		'gm.step.map.help':
			'One row per galaxy, one column per system. Choose what the colour counts, and optionally which statuses to keep.',

		'gm.metric.label': 'Colour by',
		'gm.metric.planets': 'Planets',
		'gm.metric.inactive': 'Inactives',

		'gm.filter.label': 'Only count',

		'gm.cell.planets': '{coords} — {planets} planet(s), {players} player(s), {moons} moon(s)',
		'gm.cell.inactive':
			'{coords} — {inactive} inactive planet(s) out of {planets}, {players} player(s)',

		'gm.legend.empty': 'Empty',
		'gm.legend.label': 'Legend: pick the shades to show',
		'gm.legend.count': '{count} system(s)',
		'gm.legend.shown': '{count} system(s) highlighted.',
		'gm.legend.reset': 'Show all',
		'gm.legend.unit.planets': 'planets per system',
		'gm.legend.unit.inactive': 'inactive planets per system',

		'gm.summary': '{planets} placed planet(s) across {galaxies} galaxy(ies) × {systems} systems.',

		'gm.loading': "Loading the universe's roster…",
		'gm.error.roster': "Could not load this universe's roster.",

		'gm.detail.title': 'System',
		'gm.detail.pick': 'Click a cell on the map to see who lives in that system.',
		'gm.detail.system': 'System {coords}',
		'gm.detail.empty': 'Nobody in this system.',
		'gm.detail.moon': 'Moon',

		'gm.player.label': 'Player',
		'gm.player.placeholder': 'Start typing a name',
		'gm.player.full': '{max} players at most: remove one to add another',
		'gm.player.hint':
			'Add up to {max} players or alliances, each in their own colour, to compare where they live. An alliance takes a single colour, however big it is.',
		'gm.alliance.label': 'Alliance',
		'gm.alliance.placeholder': 'Tag or name',
		'gm.alliance.none': 'No alliance by that tag or name in this universe.',
		'gm.alliance.already': 'That alliance is already on the map.',
		'gm.alliance.count': '{members} member(s)',
		'gm.alliance.summary': '{members} member(s), {planets} planet(s) in {systems} system(s)',
		'gm.alliance.spread': 'Planets per galaxy',
		'gm.alliance.systems': 'Show the {systems} system(s)',
		'gm.alliance.members': 'Members ({members}): add one on their own',
		'gm.alliance.single': 'Put {name} on the map in their own colour',
		'gm.player.already': 'That player is already on the map.',
		'gm.player.remove': 'Remove {name} from the map',
		'gm.player.clearAll': 'Remove everyone',
		'gm.player.shared': 'Shared systems',
		'gm.player.shared.none': 'no shared system',
		'gm.player.shared.count': '{systems} system(s) where several entries of the map meet',
		'gm.player.suggestions': 'Matching players',
		'gm.player.clear': 'Clear',
		'gm.player.none': 'No player by that name in this universe.',
		'gm.player.unplaced': 'not on the map yet (the roster lags a few days behind)',
		'gm.player.summary': '{planets} planet(s) in {systems} system(s)',
		'gm.cell.marked': '— home of {names}',

		'al.intro':
			'Search an alliance by name or tag to see its full roster: every member with their status, the founder, and how much of the alliance is still active.',

		'al.step.universe': 'Pick a universe',
		'al.step.universe.help': 'Alliances belong to a universe: start by picking yours.',

		'al.step.search': 'Find an alliance',
		'al.step.search.help':
			'The search covers both the name and the tag, ignoring case and accents. An exact tag comes first, then the largest alliances.',
		'al.search.label': 'Name or tag',
		'al.search.placeholder': 'Alliance name or tag',
		'al.filter.label': 'Filter members by status',

		'al.list.count': 'Showing {shown} of {total} matching alliance(s).',
		'al.list.empty': 'No alliance matches.',
		'al.list.biggest': 'The {shown} biggest of {total} alliances. Type a name or a tag to search.',
		'al.list.members': '{count} member(s)',

		'al.loading': 'Searching…',
		'al.loading.detail': 'Loading the alliance…',
		'al.error.search': 'The search failed.',
		'al.error.detail': 'Could not load this alliance.',

		'al.detail.title': 'Alliance',
		'al.detail.pick': 'Pick an alliance from the list to see its roster.',
		'al.detail.searchFirst': 'Search for an alliance to see its roster.',
		'al.detail.summary': '{members} member(s)',
		'al.detail.founded': 'founded in {year}',
		'al.detail.open': 'open to new members',
		'al.detail.closed': 'closed to new members',
		'al.detail.homepage': 'Alliance homepage',
		'al.detail.breakdown': 'Breakdown',
		'al.detail.breakdown.overlap':
			'Statuses stack — a member on holiday who also stopped logging in is both at once — so the counts add up to more than the roster.',
		'al.detail.members': 'Members',
		'al.detail.founder': 'Founder',
		'al.members.empty': 'No member matches the filter.',
		'al.members.unknown': 'Player not found',

		'ml.intro':
			'A moon appears when a battle leaves debris on the position, and the odds cap at 20% once the field holds 2,000,000 units. Here is how many ships you have to blow up to reach that cap in your universe, plus a direct link to the position.',

		'ml.step.universe': 'Pick a universe',
		'ml.step.universe.help':
			'The universe’s debris factor decides how many ships you need: the higher it is, the fewer it takes.',

		'ml.step.coords': 'Coordinates',
		'ml.coords.label': 'Position',
		'ml.coords.help': 'Galaxy, system and position, for example 4:212:8.',
		'ml.step.coords.help':
			'The position you are aiming at, used to build the link into your universe’s galaxy view.',
		'ml.coords.range':
			'Galaxy, system and position, from 1:1:1 to {galaxies}:{systems}:{positions}.',

		'ml.result.title': 'Moon shot',
		'ml.result.debris': 'Ship debris: {percent}%',
		'ml.result.threshold': 'To reach {debris} debris, i.e. a {chance}% moon chance.',
		'ml.result.copy': 'Copy the link',

		'ml.error.universe': 'Pick a universe to see the result.',
		'ml.error.data': 'This universe does not report its debris factor.',
		'ml.error.coordinates': 'Enter valid coordinates to see the result.',

		'fl.intro':
			"How long a fleet, yours or the one coming at you, takes from one position to another, at every speed step. Fleet speeds and the universe shape (circular galaxies) come from the picked universe; the clock calculator, above the flight times, times a return to the second.",

		'fl.step.route': 'Route',
		'fl.step.route.help':
			'The departure and arrival coordinates. Pasting from the game fills the three boxes. Position 16 is the expedition slot.',
		'fl.origin': 'From',
		'fl.target': 'To',
		'fl.route.help': 'Galaxy, system and position, for example 2:106:15.',
		'fl.route.range': 'From 1:1:1 to {galaxies}:{systems}:{positions}.',

		'fl.step.fleet': 'Fleet',
		'fl.step.fleet.help':
			"The slowest ship sets the speed of the whole fleet. The class of the player sending it can speed it up; the life form class upgrade is left out, it cannot be seen on another player.",
		'fl.ship': 'Slowest ship',
		'fl.class': 'Class',
		'fl.class.collector': 'Collector',
		'fl.class.collector.hint': 'Faster cargo ships',
		'fl.class.general': 'General',
		'fl.class.general.hint': 'Faster combat ships, Pathfinder and Recycler; speed in 5 % steps',
		'fl.class.explorer': 'Discoverer',
		'fl.class.explorer.hint': 'No flight speed bonus',
		'fl.mission': 'Mission (universe fleet speed)',
		'fl.mission.choice': '{mission} ×{speed}',
		'fl.mission.peaceful': 'Peaceful',
		'fl.mission.peaceful.hint': 'Transport, deployment, expedition, harvesting, colonisation',
		'fl.mission.war': 'War',
		'fl.mission.war.hint': 'Attack, ACS attack, espionage, moon destruction',
		'fl.mission.holding': 'Holding',
		'fl.mission.holding.hint': 'Hold at an ally’s',

		'fl.step.drives': 'Drives',
		'fl.step.drives.help':
			"The drive levels of the player sending the fleet: yours, or those of a spy report. Left empty, a level counts as 0.",
		'fl.drive.combustion': 'Combustion',
		'fl.drive.impulse': 'Impulse',
		'fl.drive.hyperspace': 'Hyperspace',

		'fl.step.lifeform': 'Life forms',
		'fl.step.lifeform.help':
			'The % bonuses of the "Life form bonuses" page of the player sending the fleet: the speed of the picked ship (Ships tab) and, for a Collector or a General, the class bonus. Hidden on another player: left empty, they count as 0.',
		'fl.lifeform.shipSpeed': 'Ship speed (%)',
		'fl.lifeform.classUpgrade': 'Class bonus (%)',

		'fl.result.title': 'Flight times',
		'fl.result.meta': 'Distance {distance} · speed {speed} · universe ×{universe}',
		'fl.result.speed': 'Speed',
		'fl.result.oneWay': 'One way',
		'fl.result.roundTrip': 'Round trip',
		'fl.result.pick': 'Use in the clock calculator',
		'fl.result.hint': 'Click a duration to use it in the clock calculator.',

		'fl.error.universe': 'Pick a universe to see the flight times.',
		'fl.error.empty': 'The flight times show up once both coordinates are filled in.',
		'fl.error.origin': 'Unreadable departure: write coordinates like 2:106:15.',
		'fl.error.target': 'Unreadable arrival: write coordinates like 2:110:16.',
		'fl.error.ship': 'Pick the slowest ship of the fleet.',
		'fl.error.drive': 'Unreadable {drive} level.',
		'fl.error.lifeform': 'Unreadable bonus: {bonus}. Write a percentage like 12.5.',

		'fl.clock.title': 'Clock calculator',
		'fl.clock.base': 'Time',
		'fl.clock.now': 'Now',
		'fl.clock.sign': 'Operation',
		'fl.clock.add': '+ Add',
		'fl.clock.subtract': '− Subtract',
		'fl.clock.duration': 'Duration',
		'fl.clock.duration.placeholder': '2:30:00 or 1d 2h',
		'fl.clock.result': 'Result:',
		'fl.clock.reuse': 'Use as the time',
		'fl.clock.help':
			'Paste the game time (03.11.2026 21:45:12, or just 21:45:12 for today) and a duration. The clock runs on your device time.',
		'fl.clock.error.time': 'Unreadable time: write for example 03.11.2026 21:45:12.',
		'fl.clock.error.duration': 'Unreadable duration: write for example 1d 2h 30m, or 2:30:00.',

		'cs.intro':
			'Simulate the same battle dozens of times and read the average: odds of winning, losses on each side, rebuilt defenses, debris field, moon chance and loot. This first version takes the combat technologies into account, not yet class or lifeform bonuses.',

		'cs.step.attacker': 'Attacker',
		'cs.step.attacker.help':
			'The Weapons, Shielding and Armour technology levels (0 to {max}), Hyperspace for the cargo that brings the loot home, and the fleet sent.',
		'cs.step.defender': 'Defender',
		'cs.step.defender.help':
			'Copy the espionage report: combat technologies, docked ships and defenses.',
		'cs.step.resources': 'Resources on the planet',
		'cs.step.resources.help':
			'What the espionage report shows on the planet. A winning attacker takes a share of it, as far as its cargo allows.',
		'cs.step.run': 'Simulation',
		'cs.step.run.help':
			'Every battle is random: more simulations give steadier averages, but take longer with a big fleet.',

		'cs.tech.weapons': 'Weapons',
		'cs.tech.shielding': 'Shielding',
		'cs.tech.armour': 'Armour',
		'cs.tech.hyperspace': 'Hyperspace',
		'cs.ships': 'Ships',
		'cs.defenses': 'Defenses',
		'cs.plunder': 'Lootable share',
		'cs.runs': 'Battles simulated',
		'cs.simulate': 'Simulate the battle',

		'cs.result.title': 'Battle outcome',
		'cs.result.runs': 'Average of {runs} battles',
		'cs.result.empty': 'Run the simulation to see the result.',
		'cs.result.running': 'Simulating… {progress}%',
		'cs.result.stale': 'The settings changed since this simulation: run it again to update the result.',
		'cs.result.win': 'attacker wins',
		'cs.result.outcomes': 'Defender {defender}% · draw {draw}% · {rounds} rounds on average',
		'cs.result.attackerLosses': 'Attacker losses',
		'cs.result.defenderLosses': 'Defender losses',
		'cs.result.noLoss': 'No losses.',
		'cs.result.rebuilt': '{count} rebuilt',
		'cs.result.resources': 'Resources (average)',
		'cs.result.row.attackerLosses': 'Attacker losses',
		'cs.result.row.defenderLosses': 'Defender losses',
		'cs.result.row.debris': 'Debris field',
		'cs.result.row.plunder': 'Loot',
		'cs.result.balance': 'Attacker balance',
		'cs.result.balance.help':
			'Loot and debris field, minus the attacker losses. The deuterium burned on the flight is not counted.',
		'cs.result.recyclers': 'Recyclers for the debris field',
		'cs.result.moon': 'Moon chance',
		'cs.result.for':
			'Universe {universe}: ship debris {debris}%, defense debris {defenseDebris}%, defenses rebuilt {repair}%.',
		'cs.result.forDefault': 'No universe picked: ship debris {debris}%, defenses rebuilt {repair}%.',

		'cs.error.attacker': 'Add at least one ship to the attacker to run the simulation.',
		'cs.error.defender': 'Add at least one ship or defense to the defender to run the simulation.',
		'cs.error.tech': 'Technology levels go from 0 to 40.',
		'cs.error.count': 'Ship and defense counts must be whole numbers.',
		'cs.error.resources': 'Resources must be whole numbers.',
		'cs.error.engine': 'The simulation failed.',

		'srv.intro':
			"A universe's settings: speeds, debris, galaxy size, top score. Handy to know what you are getting into before settling in, or to configure the other calculators.",

		'srv.step.universe': 'Pick a universe',
		'srv.step.universe.help':
			'Pick your community, then your universe. The list comes straight from Gameforge: only universes that are still open show up.',
		'srv.language': 'Community',
		'srv.universe': 'Universe',
		'srv.subtitle': 'Universe {number} · {lang}',
		'srv.unnamed': 'Universe {number}',

		'srv.loadingUniverses': 'Loading the universe list…',
		'srv.loading': 'Loading settings…',
		'srv.error.universes': 'Could not load the universe list.',
		'srv.error.data': 'Could not load this universe’s settings.',
		'api.unreachable': 'The data server does not answer: check your connection, then try again.',
		'api.notFound': 'This universe cannot be found: it may have closed or merged.',
		'api.upstream': 'Gameforge’s servers are not answering right now.',
		'api.failed': 'The request failed.',
		'api.retry': 'Try again',
		'report.jump': 'See the result',

		'srv.group.universe': 'Universe',
		'srv.group.speed': 'Speeds',
		'srv.group.combat': 'Combat and debris',
		'srv.group.economy': 'Economy',

		'srv.version': 'Game version',
		'srv.galaxies': 'Galaxies',
		'srv.systems': 'Systems per galaxy',
		'srv.bonusFields': 'Bonus fields',
		'srv.donutGalaxy': 'Wrapping galaxies',
		'srv.donutSystem': 'Wrapping systems',
		'srv.timezone': 'Time zone',

		'srv.speed': 'Economy speed',
		'srv.fleetPeaceful': 'Fleet speed (peaceful)',
		'srv.fleetWar': 'Fleet speed (war)',
		'srv.fleetHolding': 'Fleet speed (holding)',
		'srv.research': 'Research duration',

		'srv.debris': 'Ship debris',
		'srv.debrisDef': 'Defence debris',
		'srv.deutInDebris': 'Deuterium in debris',
		'srv.repair': 'Shield repair',
		'srv.defToTF': 'Repairable defences',
		'srv.acs': 'Combined attack (ACS)',
		'srv.rapidFire': 'Rapid fire',
		'srv.bashlimit': 'Bashing limit',

		'srv.topScore': 'Top score',
		'srv.deutSave': 'Deuterium consumption',
		'srv.probeCargo': 'Probe cargo capacity',
		'srv.hyperspaceCargo': 'Cargo per hyperspace level',
		'srv.marketplace': 'Marketplace',
		'srv.tradeRatio': 'Official exchange rate',

		'lang.label': 'Language',

		'footer.fanMade': 'fan-made tool',
		'footer.support': 'Buy me a coffee',
	},
};

export const LANGUAGES = [
	{ code: 'fr', label: 'FR' },
	{ code: 'en', label: 'EN' },
];
