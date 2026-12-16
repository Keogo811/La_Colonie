/* Chapitre XII — Sueur et sang. Route radicale seulement (la route réformatrice s'arrête au chapitre XI pour l'instant).
   Acte 51 : les feux sur les crêtes, le héraut de Germie et ses prétextes, la radio de Trières, le discours d'Adel.

   Les jauges ne comptent plus sur ce chapitre : Colonie figée à 100, plus de soupçons (drapeaux.colonieFigee).
   La bataille se joue sur drapeaux.b12 :
     s        le score de la bataille (préparatifs du chapitre XI + traits d'Alexandra + décisions pendant le combat) ;
              moins de 8 au dernier assaut : le gisement tombe (échec) ; 21 : déroute ; 30 : armée écrasée
     mun      les munitions de la Colonie, de 3 (pleines) à 0 (plus rien)
     moral    le moral des hommes de la Colonie
     ambition ce qu'Adel a annoncé à la Direktorin : 'tenir', 'battre' ou 'conquerir'
     morts    les noms des morts qui comptent, pour le bilan
     conquete le score de la campagne dans l'est de Germie (acte 56)   */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef, prepAlex } = LC.c11;
  const A_ = e => d(e).prepAlex || prepAlex(e);
  const B = e => d(e).b12;
  const sc = n => e => { B(e).s += n; };
  const mu = n => e => { B(e).mun = Math.max(0, Math.min(3, B(e).mun + n)); };
  const mo = n => e => { B(e).moral += n; };
  const et = (...f) => e => f.forEach(x => x(e));
  const mourir = (cle, nom) => e => { d(e)[cle] = true; if (!B(e).morts.includes(nom)) B(e).morts.push(nom); };
  const estOuvert = e => !A_(e).baronPris;                 // Sorel (ou ses fils) ont ouvert la route de l'est par Hautbois
  const genie = e => d(e).prepGenie;
  // les pertes de la colonne : 107 hommes au départ (32 soldats, 68 pionniers, l'équipage du char, l'opérateur, deux chauffeurs)
  const EFFECTIF = 107;
  const perte = (morts, blesses) => e => { B(e).pertes = (B(e).pertes || 0) + morts; B(e).blesses = (B(e).blesses || 0) + blesses; };
  const pertes = e => B(e).pertes || 0, blesses = e => B(e).blesses || 0;
  const debout = e => EFFECTIF - pertes(e) - blesses(e);
  const UNITES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const DIZAINES = { 2: "vingt", 3: "trente", 4: "quarante", 5: "cinquante", 6: "soixante" };
  const lettres = n => {
    if (n < 20) return UNITES[n];
    if (n < 70) { const t = DIZAINES[Math.floor(n / 10)], u = n % 10; return u === 0 ? t : u === 1 ? t + " et un" : t + "-" + UNITES[u]; }
    if (n < 80) return n === 71 ? "soixante et onze" : "soixante-" + UNITES[n - 60];
    if (n < 100) return n === 80 ? "quatre-vingts" : "quatre-vingt-" + UNITES[n - 80];
    return n === 100 ? "cent" : "cent " + lettres(n - 100);
  };

  // ce que les préparatifs du chapitre XI valent pour la bataille
  function scoreInitial(e) {
    const x = d(e), a = A_(e);
    let s = 0;
    s += { gisement: 1, gue: 2, col: 2 }[x.prepGenie] || 0;
    if (x.prepSentiers) s += 1;
    s += { gisement: 1, chateau: 1, reserve: 1, col: 2 }[x.prepChar] || 0;
    s += { gisement: 0, partage: 1, mobile: 1 }[x.prepSoldats] || 0;
    s += x.prepAction === "raid" ? (x.raidResultat === "complet" ? 2 : 1) : x.prepAction === "anselme" ? (x.anselmeDose === "carte" ? 0 : 2) : 1;
    s += { evacues: 1, requisition: -1, libres: 0 }[x.prepCivils] || 0;
    s += { quarante: 2, garde: 1, aucune: 0 }[x.prepArmes] || 0;
    s += a.D + a.L + a.E + (a.baronPris ? 1 : 0) - a.barons;
    return s;
  }
  // l'issue de la bataille : 'tenu' (il repart en ordre), 'deroute' (il fuit), 'ecrase' (son armée n'existe plus)
  // (si Adel n'a pas fait sortir les troupes au moment décisif, Ferrand repart en ordre quoi qu'il arrive)
  const issue = e => B(e).plafond ? "tenu" : B(e).s >= 30 ? "ecrase" : B(e).s >= 21 ? "deroute" : "tenu";
  LC.c12 = { d, appel, Appel, rom, ducMort, vivant, chef, Chef, A_, B, sc, mu, mo, et, mourir, estOuvert, genie, issue, scoreInitial, EFFECTIF, perte, pertes, blesses, debout, lettres };

  LC.scene("c12_debut", { debutChapitre: 12, acte: 51, titre: "Sueur et sang", carte: ["Chapitre XII", "Sueur et sang"], lieu: "remparts-hiver", nomLieu: "Vermillon", tenue: "colonie", garde: "forte", presents: [] }, [
    EFFETS({ fn: e => {
      e.drapeaux.colonieFigee = true; e.jauges.colonie = 100; e.jauges.soupcons = 0;
      if (!e.drapeaux.prepAlex) e.drapeaux.prepAlex = prepAlex(e);
      e.drapeaux.b12 = { s: scoreInitial(e), mun: 3, moral: 0, ambition: "tenir", morts: [], conquete: 0, pertes: 0, blesses: 0 };
    } }),
    ALLER("c12r_feux")
  ]);

  LC.scene("c12r_feux", { acte: 51, lieu: "remparts-hiver", nomLieu: "Le chemin de ronde, le 6 avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le 6 avril, un peu après midi, le bûcher de la crête du col s'allume. La fumée monte droite, il n'y a pas de vent. Sur le chemin de ronde, personne ne dit rien pendant une bonne minute."),
    SI(estOuvert, [
      N("Vers trois heures, celui de l'est s'allume à son tour. Deux fumées. Germie passe par le col, et quelqu'un lui a ouvert la route de Hautbois."),
      P(e => A_(e).L === 1 ? "Les fils de Sorel. Quarante lances qui connaissent tous les chemins creux du fief de leur père." : "Sorel. Cent vingt lances, et un baron qui sait où sont les gués de la Sorne mieux que moi.")
    ], [
      N("Le bûcher de l'est reste éteint jusqu'au soir. L'homme qui le garde envoie un gamin dire qu'il n'a rien vu passer, pas même un colporteur.")
    ]),
    SI(e => genie(e) === "gue", [
      N("Le pont du moulin n'existe plus depuis le 28 mars. Il en reste deux piles et une odeur de poudre qui ne part pas. Ferrand n'a plus que le col.")
    ]),
    SI(e => genie(e) !== "gue", [
      N("En fin d'après-midi, les éclaireurs du capitaine reviennent de la route du moulin. Une seconde colonne descend la vallée de la Sorne par la route de Varenne. Des chariots, beaucoup. Les gros béliers ne passent pas le col, ils passent par là.")
    ]),
    ENTRE("capitaine", "fatigue"),
    D("capitaine", "neutre", e => "Mes gars l'ont compté depuis le rocher de la Pie. Ils disent douze mille, à peu près. Avec les valets d'armes et les femmes, on doit monter à quinze." + (estOuvert(e) ? " Et ceux de l'est, on ne sait pas encore." : "")),
    D("capitaine", "neutre", "Il a des échelles toutes neuves, du bois encore blanc. Elles ont été coupées cet hiver, et pour nous."),
    A("neutre", "Combien de chevaliers ?"),
    D("capitaine", "neutre", "Huit cents, peut-être neuf. Les bannières, je les connais presque toutes, j'ai combattu à côté de certaines il y a dix ans. Contre Reyon."),
    N("Il ne précise pas de quel côté il voudrait être aujourd'hui. Il range sa longue-vue dans son étui, prend le temps de boucler la sangle."),
    SORT("capitaine"),
    ALLER("c12r_heraut")
  ]);

  LC.scene("c12r_heraut", { acte: 51, titre: "Les Prétextes", lieu: "pre-levee", nomLieu: "Le pré sous le château, le soir du 6", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir, un héraut de Germie remonte la vallée avec six lances et une bannière blanche. Il s'arrête à deux portées de flèche de la levée, au milieu du pré, là où tout le monde peut l'entendre. C'est voulu."),
    ENTRE("heraut", "neutre"),
    D("heraut", "neutre", "De par Ferrand, deuxième du nom, roi de Germie et de Reyon, aux gens du duché de Vermillon, barons, bourgeois et laboureurs !"),
    D("heraut", "neutre", "Sa Majesté ne vient pas en ennemie. Elle vient délivrer le duché de Vermillon des étrangers qui l'occupent, qui ont pris son grain, ses hommes et sa duchesse, et qui creusent sa terre pour en tirer une huile qu'ils emportent chez eux."),
    D("heraut", "neutre", "Sa Majesté rappelle que le duché était libre avant leur venue. Elle promet de lui rendre ses coutumes, ses foires et ses franchises, et de ne lever aucun impôt nouveau pendant trois ans."),
    SI(e => d(e).prepAction === "raid", [
      D("heraut", "neutre", "Elle rappelle aussi que des incendiaires sont venus de nuit brûler le pain de ses soldats à Varenne, comme des voleurs, et qu'ils ont égorgé des sentinelles qui ne leur avaient rien fait.")
    ]),
    SI(e => genie(e) === "gue" || d(e).prepSentiers, [
      D("heraut", "neutre", e => genie(e) === "gue" ? "Elle rappelle qu'un meunier de la Sorne et son fils ont sauté au gué, le premier jour d'avril, sur la poudre que les étrangers ont cachée dans la rivière. On a retrouvé le garçon à cent pas en aval." : "Elle rappelle qu'un berger de Malbec et son chien ont sauté sur les sentiers du col, sur la poudre cachée par les étrangers, en menant ses bêtes à l'herbe.")
    ]),
    SI(e => d(e).prepCivils === "requisition", [
      D("heraut", "neutre", "Elle rappelle que les villages du col ont été dépouillés de leur grain et de leurs chevaux contre des papiers qui ne valent rien.")
    ]),
    SI(estOuvert, [
      D("heraut", "neutre", e => "Elle prend sous sa protection " + (A_(e).L === 1 ? "les fils du baron de Sorel, dont le père est retenu au château contre tout droit," : "le baron de Sorel, qui n'a pas voulu servir des étrangers,") + " et tous ceux qui suivront leur exemple avant que le sang ne coule.")
    ]),
    D("heraut", "neutre", "Quiconque posera les armes d'ici au troisième jour gardera sa terre, sa maison et sa vie. Quiconque les gardera au service des étrangers sera traité comme eux."),
    N("Dans le pré, la levée a écouté jusqu'au bout. Certains regardent leurs pieds. D'autres regardent la tour est, où flotte le drapeau de la Colonie."),
    P("Il ne parle pas du pétrole avant la troisième phrase, et pas de la plaine de Trières du tout. Il l'a écrit pour ceux du pré, pas pour moi."),
    ENTRE("alexandra", "froide"),
    N("Alexandra descend du château à cheval, sans escorte, et s'arrête à dix pas du héraut. Elle ne lui demande pas de répéter."),
    CHOIX([
      { t: e => "La laisser répondre. C'est son duché, et ce sont ses gens qui écoutent.", tag: "Sa réponse", effets: { alexandra: 2, fn: e => { d(e).b12.reponseHeraut = "alexandra"; } }, suite: [
        SI(e => A_(e).E === 2, [
          D("alexandra", "neutre", "Dites à votre roi que j'ai entendu. Les franchises, les foires, trois ans sans impôt. Il est très généreux avec ce qui ne lui appartient pas."),
          D("alexandra", "neutre", "Le meunier de la Sorne s'appelait Gérard Fauve. Je suis allée chez sa veuve. Votre roi ne savait pas son nom, vous non plus. Moi, je le sais, et ceux qui sont derrière moi le savent."),
          D("alexandra", "neutre", "Qu'il vienne. Personne ici ne posera les armes."),
          N("Dans le pré, quelqu'un tape du manche de sa pique contre le sol, puis un autre, puis tout le rang. Le héraut tire sur ses rênes, son cheval recule de deux pas sans qu'il l'ait voulu."),
          EFFETS({ fn: sc(2) })
        ]),
        SI(e => A_(e).E === 1, [
          D("alexandra", "neutre", "Dites à votre roi que le duché de Vermillon a une duchesse et qu'elle n'est prisonnière de personne. S'il veut la voir, il connaît le chemin. Il y aura du monde sur les murs."),
          N("Le héraut s'incline, fait faire demi-tour à son cheval. Dans le pré, on parle beaucoup, et pas très fort."),
          EFFETS({ fn: sc(1) })
        ]),
        SI(e => A_(e).E === 0, [
          D("alexandra", "froide", "Votre roi promet trois ans sans impôt à des gens qu'il compte faire tuer cette semaine. Je ne fais pas de promesse. Je fais pendre ceux qui désertent. Rentrez."),
          N("Le héraut rentre. Dans le pré, personne ne dit rien. Cette nuit-là, il y a quand même onze hommes qui passent les haies."),
          EFFETS({ fn: sc(0) })
        ])
      ] },
      { t: "Répondre à sa place. Qu'ils entendent la Colonie, pas une enfant.", tag: "Répondre", effets: { colonie: 2, alexandra: -2, fn: e => { d(e).b12.reponseHeraut = "adel"; } }, suite: [
        A("mepris", "Votre roi parle de liberté avec douze mille hommes et des échelles neuves. Il a avalé Reyon il y a deux ans, et personne à Reyon n'a vu de franchises depuis."),
        A("neutre", "Vous direz à Ferrand une chose de ma part. Chaque homme qu'il nous tuera, il le paiera, et pas d'un pour un. Qu'il fasse son calcul avant de descendre."),
        N("Le héraut la regarde un moment, puis regarde Alexandra, qui n'a pas ouvert la bouche. Il fait demi-tour sans saluer."),
        D("alexandra", "froide", e => "La prochaine fois, " + appel(e) + ", tu me laisseras parler devant mes gens. Ils viennent de voir qui commande ici. Ce n'est pas ce que je voulais qu'ils voient."),
        EFFETS({ fn: et(sc(-1), mo(1)) })
      ] },
      { t: "Le faire saisir. Un héraut qui appelle à la désertion n'est plus un héraut.", tag: "Le saisir", effets: { colonie: 3, alexandra: -3, traits: { empathie: -0.5 }, fn: e => { d(e).b12.reponseHeraut = "saisi"; } }, suite: [
        A("neutre", "Feldwebel. Cet homme et son escorte."),
        ENTRE("haas", "neutre"),
        N("Haas et quatre hommes de la colonne sortent du fossé où ils attendaient. Deux lances de l'escorte font demi-tour au galop. Les quatre autres lèvent les mains. Le héraut serre sa bannière contre lui comme si c'était elle qu'on voulait lui prendre."),
        D("heraut", "neutre", "Je suis sous la bannière blanche ! C'est la coutume depuis trois cents ans, même Reyon la respectait !"),
        A("neutre", "Vous êtes venu dire à ces hommes de déserter. La coutume ne couvre pas ça."),
        D("alexandra", "froide", "Relâchez-le."),
        N("Elle l'a dit assez fort pour que tout le pré l'entende. Adelheid la regarde. Alexandra ne baisse pas les yeux."),
        CHOIX([
          { t: "Le relâcher. Elle a parlé devant ses gens.", tag: "Céder", effets: { alexandra: 3 }, suite: [
            A("neutre", "Feldwebel. Rendez-lui son cheval."),
            N("Le héraut remonte en selle sans l'aide de personne, les mains qui tremblent sur les rênes. La levée le regarde partir, puis regarde Alexandra."),
            EFFETS({ fn: sc(1) })
          ] },
          { t: "Le garder. Les lettres de Ferrand ne passeront plus par lui.", tag: "Le garder", effets: { colonie: 2, alexandra: -4, fn: e => { d(e).b12.reponseHeraut = "garde"; } }, suite: [
            A("neutre", "Il reste. Ses lances aussi. Ferrand enverra quelqu'un d'autre s'il a encore quelque chose à dire."),
            N("Haas emmène les prisonniers vers la tour est. Alexandra fait tourner son cheval et remonte au château sans un mot pour personne."),
            P("Elle me le fera payer. Ce soir, ou plus tard. Mais il n'y aura pas de deuxième proclamation dans ce pré."),
            EFFETS({ fn: et(sc(0), mo(1)) })
          ] }
        ]),
        SORT("haas")
      ] }
    ]),
    SORT("heraut"), SORT("alexandra"),
    ALLER("c12r_trieres")
  ]);

  LC.scene("c12r_trieres", { acte: 51, titre: "Radio Trières", lieu: "station-radio", nomLieu: "La tour est, la salle radio, la nuit du 6", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Depuis trois jours, Trières émet de nouveau en clair. Pas des messages : de la musique. L'émetteur de la plaine passe des marches et des chœurs d'hommes entre deux bulletins, toute la nuit."),
    N("L'opérateur laisse le poste allumé pendant son service. Il a baissé le son, puis il l'a remonté. Ce soir, la porte de la salle est ouverte, et il y a six hommes assis dans l'escalier."),
    EFFET("radio"),
    V("Radio Trières", "…« Heimat hinter dem Tor », par le chœur de la deuxième division. La patrie derrière le portail…"),
    N("Un chœur d'hommes, lent, très grave. Le refrain revient quatre fois. Dans l'escalier, un pionnier le chante à mi-voix sans s'en rendre compte, et s'arrête quand l'autre lui donne un coup de coude."),
    V("Radio Trières", "Bulletin de vingt-deux heures. Sur le front nord, les colonnes ennemies ont de nouveau été repoussées devant la ligne des puits. Dans la journée d'hier, l'ennemi a perdu plus de quatre mille hommes. Nos pertes sont légères."),
    V("Radio Trières", "Soldats de la Colonie. Berlin vous regarde. Ce que vous tenez dans cette plaine, aucune armée de ce monde ne le reprendra. Ils sont venus avec des chevaux contre l'acier. Ils repartiront sans leurs chevaux."),
    P("« Pertes légères. » Trières n'avait pas dit ça une seule fois pendant la guerre civile. Ou bien c'est vrai, ou bien ils n'ont plus personne pour compter."),
    N("À onze heures moins dix, l'indicatif change. L'opérateur se redresse sur sa chaise, retire le haut-parleur, et tend le casque à Adelheid sans un mot. Dans l'escalier, on se tait."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. J'ai dix minutes, je les prends. Votre situation."),
    N("Derrière sa voix, il y a un bruit sourd, régulier, qui fait grésiller l'écouteur. Il faut quelques secondes pour comprendre que ce sont des canons, et qu'ils tirent à moins d'un kilomètre du micro."),
    A("neutre", "Germie a passé le col cet après-midi, Frau Direktorin. Douze à quinze mille hommes, deux colonnes. Son héraut est venu proclamer qu'il libérait le duché de notre occupation."),
    V("La Direktorin Achenhaus", "Évidemment. Ici aussi, on nous libère. Ils sont quatre-vingt mille à nous libérer depuis dix jours."),
    N("Elle s'interrompt. On l'entend dire quelque chose à quelqu'un, loin du micro, d'une voix exactement aussi calme : « Pas celle-là. La batterie de gauche. Oui. » Puis elle revient."),
    V("La Direktorin Achenhaus", "Vous n'avez peur de rien de précis, Stein, je l'entends. C'est normal. On a peur de façon précise à partir du deuxième jour. Retenez ça : la dernière guerre a été pire. Bien pire. Celle-ci, au moins, l'ennemi vient à pied."),
    V("La Direktorin Achenhaus", "Je ne vous demande pas si vous allez tenir. Je vous demande ce que vous comptez faire de Germie une fois que vous aurez tenu. Je veux l'entendre maintenant, avant le premier mort. Après, tout le monde a des ambitions."),
    CHOIX([
      { t: "« Tenir. Le gisement, le château, et rien de plus. Je n'ai pas les hommes pour autre chose. »", tag: "Tenir", effets: { colonie: 1, fn: e => { B(e).ambition = "tenir"; } }, suite: [
        A("neutre", "Tenir, Frau Direktorin. Le gisement et le château. Trente-deux soldats ne prendront pas une ville. Je ne vous promettrai rien que je ne puisse pas mettre dans le rapport."),
        V("La Direktorin Achenhaus", "Prudent. Ça me convient. Si l'occasion se présente quand même, je ne vous reprocherai pas de la saisir. Mais je vous reprocherai de l'avoir annoncée sans la saisir.")
      ] },
      { t: "« Le battre. Qu'il rentre chez lui avec la moitié de son armée, et qu'il ne revienne pas. »", tag: "Le battre", effets: { colonie: 2, fn: e => { B(e).ambition = "battre"; } }, suite: [
        A("neutre", "Le battre. Qu'il reparte avec la moitié de ce qu'il a amené, et que ses barons sachent pourquoi. Pour cinq ans, personne de ce côté des montagnes ne regardera plus le gisement."),
        V("La Direktorin Achenhaus", "Cinq ans, c'est ce que vaut une victoire en général. Bien. Faites ça.")
      ] },
      { t: "« Le battre, puis passer chez lui. Il a des villes à l'est, et il nous en doit. »", tag: "Conquérir", effets: { colonie: 4, fn: e => { B(e).ambition = "conquerir"; } }, suite: [
        A("neutre", "Le battre, puis passer la frontière. Varenne et l'est de Germie. Il a appelé ça libérer ; on verra ce qu'il dira quand ce sera dans l'autre sens."),
        V("La Direktorin Achenhaus", "Vous avez trente-deux soldats."),
        A("neutre", "Et une duchesse qui a levé deux mille hommes, Frau Direktorin. Ils n'aiment pas Ferrand beaucoup plus que nous."),
        N("Un silence. Derrière, trois coups de canon, l'un après l'autre."),
        V("La Direktorin Achenhaus", "Bien. Je note. On ne revient pas sur ce qu'on m'a dit, Stein. Je vous rappellerai.")
      ] }
    ]),
    V("La Direktorin Achenhaus", "Une dernière chose. Ce que vous ferez à ces gens pour tenir, vous n'aurez pas à me le justifier. Ce que vous ne ferez pas, si. Fin."),
    N("Le casque se remet à siffler. L'opérateur reprend l'émetteur de la plaine : un orchestre de cuivres, cette fois, et un chant de marche que tout le monde connaît, « Erde und Eisen »."),
    N("Dans l'escalier, les six hommes ne bougent pas. L'un d'eux demande à l'opérateur de monter le son. L'opérateur le monte."),
    P("Elle était en train de diriger une batterie pendant qu'elle me parlait. Elle n'a pas haussé la voix une seule fois."),
    ALLER("c12r_discours")
  ]);

  LC.scene("c12r_discours", { acte: 51, titre: "Le Discours", lieu: "petrole", nomLieu: "Le gisement, le 7 avril, à cinq heures du matin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 7, à cinq heures, Adelheid réunit au gisement tout ce qui porte l'uniforme de la Colonie dans le sud. Les trente-deux soldats, les soixante-huit pionniers, l'équipage du char, l'opérateur radio, les deux chauffeurs. Cent sept hommes debout dans la boue, entre les réservoirs."),
    N("Il fait encore nuit. Les pionniers sont en capote, les mains dans les manches. Ils ont coulé le béton, posé le barbelé, creusé les fossés pendant cinq semaines. Ils sont moins habitués à ce qu'on leur parle."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Ils attendent quelque chose, Stein. Ne leur lisez pas d'ordre de bataille, ils le connaissent. Dites-leur pourquoi."),
    CHOIX([
      { t: "« Chaque vie allemande compte plus que des centaines de ces barbares. Faites-leur payer notre sueur par leur sang. »", tag: "Sueur et sang", effets: { colonie: 4, traits: { empathie: -0.5 }, fn: et(mo(3), sc(1), e => { B(e).discours = "sang"; }) }, suite: [
        A("neutre", "Vous avez creusé ici cinq semaines. Douze tonnes de ciment, deux kilomètres de barbelé, à la main, sous la neige, pendant qu'ils nous regardaient faire depuis les crêtes."),
        A("neutre", "Aujourd'hui, ils descendent pour venir prendre ce que vous avez fait. Ils sont quinze mille. Nous sommes cent sept. Je ne vous mentirai pas sur les chiffres."),
        A("colere", "Mais retenez ceci. Chacun de vous vaut plus que des centaines d'entre eux. Chaque vie allemande dans cette vallée compte plus que tous les chevaliers de Ferrand mis bout à bout. Vous avez un nom, une famille, une ville. Eux ont un seigneur, et une fourche."),
        A("colere", "Ne gaspillez rien, ni une cartouche, ni un homme. Que chaque goutte de sueur versée sur ce béton leur coûte du sang. Faites-leur payer notre sueur par leur sang."),
        N("Un moment, personne ne bouge. Puis Haas crie « Heil ! » au premier rang, et les autres le reprennent, d'abord les soldats de la colonne, puis les pionniers, plus fort que les soldats."),
        D("karl", "neutre", "Bon. Ils sont réveillés.")
      ] },
      { t: "« Je ne vous demande pas de les haïr. Je vous demande de les tuer proprement, sans vous faire tuer. »", tag: "Le métier", effets: { colonie: 1, traits: { discipline: 0.5 }, fn: et(mo(1), sc(1), e => { B(e).discours = "metier"; }) }, suite: [
        A("neutre", "Vous n'avez pas besoin de les haïr. Ce sont des paysans à qui on a donné une pique, et des chevaliers qui croient encore que la guerre se fait à cheval. Ils vont l'apprendre sur votre barbelé."),
        A("neutre", "Ce que je vous demande, c'est de faire votre travail comme vous avez fait le béton. Sans vous presser, sans gaspiller. Tirez quand on vous le dit, sur ce qu'on vous dit, et baissez la tête entre deux."),
        A("neutre", "Si chacun de vous fait ça, on sera encore cent sept dimanche, et eux ne seront plus quinze mille."),
        N("Les pionniers hochent la tête. Le lieutenant des pionniers regarde ses hommes et a l'air content. Les soldats de la colonne, eux, attendaient autre chose."),
        D("karl", "neutre", "C'est un bon discours pour des pionniers. Pour la colonne, il manquait un peu de bruit.")
      ] },
      { t: "« Trières tient. Berlin nous regarde. Le Reich n'a pas creusé ce portail pour qu'on le reperde ici. »", tag: "La patrie", effets: { colonie: 3, fn: et(mo(2), sc(1), e => { B(e).discours = "patrie"; }) }, suite: [
        A("neutre", "Vous avez entendu Trières cette nuit. Quatre-vingt mille hommes devant la plaine, et la ligne des puits tient. La Direktorin y est, au premier rang. Elle n'a pas demandé de renforts. Elle n'en demandera pas."),
        A("neutre", "Ici, c'est la même guerre, en plus petit. Ce gisement, c'est un morceau de l'Allemagne posé de ce côté du portail. Personne ne nous le reprendra avec des échelles."),
        A("neutre", "Dans dix ans, à Berlin, on parlera de la plaine. Je veux qu'on parle aussi de la vallée de la Sorne. Je veux que ceux qui étaient ici puissent le dire sans baisser les yeux."),
        N("Quelqu'un entonne « Heimat hinter dem Tor », faux, trop haut. Les autres reprennent. Ça ne sonne pas comme à la radio. Personne ne s'arrête avant la fin."),
        D("karl", "neutre", "La patrie, ça marche toujours avec ceux de la colonne. Avec les pionniers aussi, apparemment.")
      ] }
    ]),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Au dernier rang, Licht a écouté avec son équipage, le casque d'écoute autour du cou. Il croise le regard de sa sœur au moment où les rangs se défont, et lève deux doigts à hauteur de la tempe. C'est leur salut depuis Hambourg, et personne d'autre ne le comprend."),
      SORT("licht")
    ]),
    SORT("karl"),
    ALLER("c12r_jour1")
  ]);
})();
