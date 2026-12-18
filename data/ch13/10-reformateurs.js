/* Chapitre XIII — route réformatrice : « La Saison morte ». D'octobre à février.
   La Direktorin ne vient pas : Berlin la garde. Elle écrit, une fois. Le portail d'octobre apporte le convoi le plus lourd
   qu'il ait jamais porté (Vahl a tout demandé : des livres, des tracteurs, un avion à la place d'une compagnie de chars),
   et le Leutnant Brauer, pilote du 109. Pendant l'hiver, la Colonie de Vahl découvre ce qu'elle vaut sans la Direktorin,
   et Romen rassemble les royaumes contre elle : pas pour conquérir, cette fois, pour chasser.

   La jauge Colonie est cachée et figée (drapeaux.colonieCachee) : sur cette route, à partir d'ici, ce qui compte est dans drapeaux.rf :
     def      ce qui tient vraiment, côté allemand : hommes, chars, discipline, préparatifs
     ligue    ce que valent les alliés d'Argoos (la Ligue de l'Est, la levée d'Alexandra)
     moral    ce que croient les soldats allemands, qui n'ont plus personne au-dessus de Vahl
     vols     les sorties du 109 qui restent (l'essence d'aviation ne se fabrique pas ici)
     mun      les semaines de feu qui restent dans les dépôts
     ennemi   ce que la coalition gagne en nombre, en armes et en colère
     pertes   les morts allemands ; pertesL : ceux de la Ligue ; morts : les noms, pour le bilan */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant } = LC.c11;
  const F = e => d(e).rf;
  const f = (k, n) => e => { F(e)[k] = (F(e)[k] || 0) + n; };
  const et = (...x) => e => x.forEach(y => y(e));
  const R12 = e => d(e).ref12 || {};
  const vict = e => d(e).fin12f === "victoire";
  const lichtLa = e => vivant(e) && !d(e).lichtMort12;
  const capLa = e => !d(e).capitaineMort && !d(e).capitaineMort12;
  const pal = v => v >= 15 ? 2 : v >= 10 ? 1 : 0;
  const ligueNom = e => R12(e).promesse === "alexandra" ? "la Ligue d'Alexandra" : "la Ligue";
  const brauerLa = e => F(e).brauer !== "mort" && F(e).brauer !== "prisonnier";
  const vol = n => e => { F(e).vols = Math.max(0, F(e).vols - n); };
  const mort = (cle, nom) => e => { d(e)[cle] = true; if (!F(e).morts.includes(nom)) F(e).morts.push(nom); };
  const nb = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  LC.cR = { F, f, et, R12, vict, lichtLa, capLa, pal, ligueNom, brauerLa, vol, mort, nb, d, appel, Appel, ducMort, vivant };

  const S = (id, o, l) => LC.scene(id, Object.assign({ tenue: "colonie" }, o), l);

  S("c13f_debut", { debutChapitre: 13, acte: 58, titre: "La Saison morte", carte: ["Chapitre XIII", "La Saison morte"], lieu: "portail", nomLieu: "Trières, la plaine du portail", garde: "faible", presents: [] }, [
    EFFETS({ fn: e => {
      const r = R12(e);
      e.drapeaux.colonieFigee = true; e.drapeaux.colonieCachee = true; e.jauges.colonie = 100; e.jauges.soupcons = 0;
      e.drapeaux.rf = { def: Math.max(0, r.force || 0), ligue: Math.max(0, r.ligue || 0), moral: 0, vols: 14, mun: 6, ennemi: 0,
        pertes: 0, pertesL: 0, morts: [], brauer: "vivant" };
      // Ferrand a racheté plus de cent fusils de Trières au printemps (ch. XII) : ils serviront contre nous
      if (r.reyon === "fusils" && !r.controle) e.drapeaux.rf.ennemi += 1;
      if (r.romen === "bluff") e.drapeaux.rf.ennemi += 1;
    } }),
    ALLER("c13f_portail")
  ]);

  S("c13f_portail", { acte: 58, lieu: "portail", nomLieu: "Trières, le portail, le 11 octobre", garde: "faible", presents: [], pointReprise: true }, [
    SI(vict, [
      N("Le télégramme disait : seule, à l'ouverture d'octobre. Adelheid est arrivée à Trières la veille au soir, en camion, avec un sac. Elle a dormi dans une chambre du mess. Elle a laissé son pistolet dans le sac, puis l'a remis à sa ceinture, puis l'a laissé dans le sac."),
      N("À six heures, elle est devant le miroir, à la place qu'on lui a montrée, derrière la ligne blanche peinte sur le béton. Il y a quarante personnes sur la plaine. Personne ne se tient à moins de dix mètres d'elle.")
    ], [
      N("Vahl a demandé à l'Oberleutnant Stein de venir recevoir le convoi d'octobre avec lui. Il ne l'a pas dit, mais elle a compris : il veut quelqu'un à côté de lui quand la Direktorin passera le miroir, quelqu'un qui sera jugé en avril avec lui."),
      N("À six heures, ils sont tous les deux devant le miroir, derrière la ligne blanche peinte sur le béton. Vahl a mis ses gants. Il les enlève. Il les remet.")
    ]),
    N("Le miroir s'éclaire à six heures quarante. D'abord une lueur grise au milieu des fissures, comme une fenêtre embuée, puis tout le verre devient blanc d'un coup, et il faut regarder ailleurs."),
    N("Il sort un camion. Puis un deuxième. Puis une file qui ne s'arrête pas : des tracteurs sur des remorques, des caisses de livres, des rouleaux de câble, des fûts peints en jaune, des hommes à pied avec leurs paquetages, cent soixante, et puis des caisses longues de dix mètres, sur deux remorques attelées, avec écrit au pochoir : NE PAS RETOURNER."),
    N("La Direktorin ne sort pas. Le commissaire sort, le dernier, à pied, avec une serviette de cuir sous le bras. Il est parti le 3 septembre avec son carnet. Il revient avec la même serviette."),
    ENTRE("commissaire", "neutre"),
    SI(vict, [
      D("commissaire", "neutre", "Oberleutnant. La Direktorin est retenue à Berlin. Elle vous a écrit. Je dois attendre que vous l'ayez lu."),
    ], [
      D("commissaire", "neutre", "Herr Gouverneur. Oberleutnant. La Direktorin est retenue à Berlin. Elle a écrit. Je dois attendre que vous l'ayez lu tous les deux."),
    ]),
    EFFET("lettre"),
    V("La lettre de la Direktorin", e => vict(e)
      ? "Stein. Vos résultats du sud sont bons. Vos méthodes ne me plaisent pas, et elles plairaient encore moins si elles échouaient. Je vous avais convoquée pour vous regarder. Berlin me garde cet hiver. Je vous regarderai au printemps, à l'ouverture d'avril. D'ici là, je ne veux pas de surprise. Achenhaus."
      : "Vahl. Stein. La cour martiale se réunira à l'ouverture d'avril, comme annoncé. Berlin me garde cet hiver : je présiderai en avril. D'ici là, vous gouvernez. Je n'ai pas d'autre instruction, et vous n'en aurez pas d'autre. Achenhaus."),
    D("commissaire", "neutre", "Elle a écrit au crayon, dans la voiture. Elle n'a pas relu."),
    SORT("commissaire"),
    N("Un homme descend de la cabine du dernier camion. Il est petit, sec, il porte une combinaison de vol ouverte sur une chemise d'uniforme, et un casque de cuir à la main. Il a des mains fines, comme celles d'un pianiste, et le haut des pommettes brûlé par le vent, là où les lunettes ne protègent pas. Il regarde le ciel avant de regarder les gens."),
    ENTRE("pilote", "neutre"),
    D("pilote", "neutre", "Leutnant Brauer. On m'a dit de me présenter au Gouverneur et à l'officier du sud. Où est le terrain ?"),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Il n'y a pas de terrain, Leutnant. Il y a des prés."),
    D("pilote", "neutre", "Alors il me faut un pré de huit cents mètres, plat, sans pierres, sans fossé au milieu, et pas de vaches dessus. Et un endroit sec pour les fûts. J'ai quarante et un fûts d'essence d'aviation. C'est tout ce qu'il y aura, je suppose."),
    D("vahl", "neutre", "C'est tout ce qu'il y aura jusqu'au prochain convoi. Votre pétrole d'ici ne fait pas de l'essence pour un moteur comme le vôtre. On a essayé de m'expliquer pourquoi. J'ai retenu le chiffre."),
    N("Plus tard, dans la voiture, Vahl explique. Au printemps, Berlin lui avait proposé une compagnie de chars pour l'hiver. Il a demandé un avion à la place."),
    D("vahl", "neutre", "Un char voit à cinq cents mètres, Stein. Lui, à cent kilomètres. Je ne veux pas faire la guerre. Je veux savoir avant les autres si elle vient. Et puis, un char, il faut quatre-vingts litres pour l'avancer de cent kilomètres. Lui en fait quatre cents avec un fût."),
    N("Au portail, le capitaine Rehberg, qui tient le registre de la tour, a fait signer le bordereau du convoi à Vahl. Deux cent douze tonnes. Le précédent record était de cent quarante."),
    V("Le capitaine Rehberg", "Herr Gouverneur, je le note pour la forme. L'an dernier, on a vu qu'il s'ouvrait plus tôt quand on y faisait passer moins de choses. Si la règle marche dans un sens, elle doit marcher dans l'autre. Je ne sais pas de combien. Je n'ai qu'un point de mesure."),
    D("vahl", "neutre", "Notez-le, capitaine. On verra en avril."),
    P("Il a eu ce qu'il voulait : des livres, des tracteurs, un avion. Personne n'a fait le calcul jusqu'au bout. Moi non plus."),
    D("vahl", "neutre", "Les cent soixante hommes à pied, Stein, j'en garde quarante. Les cent vingt autres sont pour le sud. Le ministère veut le gisement gardé par des Allemands, et vous n'en avez que quinze. Vous aurez aussi le Feldwebel Haas, qui les connaît."),
    N("Il reste à décider où l'avion passera l'hiver. Brauer a écouté sans rien dire. Il attend."),
    CHOIX([
      { t: "À Vermillon. Le sud est le plus loin de Trières, c'est là qu'il faut des yeux. Et il y a le pré sous le château.", tag: "Vermillon", effets: { fn: e => { F(e).base = "vermillon"; } }, suite: [
        A("neutre", "À Vermillon. Il y a un pré de neuf cents mètres sous le château, entre la route et la rivière. Les vaches, je m'en occupe."),
        D("vahl", "mefiance", "Trières sera aveugle."),
        A("neutre", "Trières a les remparts, la radio et deux mille hommes. Vermillon a une duchesse, cent quarante soldats et le gisement. S'il arrive quelque chose, c'est au sud qu'on aura besoin de le savoir tôt."),
        D("pilote", "neutre", "Neuf cents mètres, ça me va. Je viendrai voir Trières une fois par mois, si vous me donnez l'essence pour."),
        D("vahl", "neutre", "Va pour Vermillon.")
      ] },
      { t: "À Trières, près du Gouverneur. Il décidera de ses vols.", tag: "Trières", effets: { fn: e => { F(e).base = "trieres"; f("def", 1)(e); } }, suite: [
        A("neutre", "À Trières. C'est le Gouverneur qui décidera de ce qu'il regarde. Il viendra au sud quand il faudra."),
        D("vahl", "neutre", "Le terrain de manœuvre derrière la caserne. On démontera les buts de football."),
        D("pilote", "neutre", "Le sud, c'est à combien ?"),
        A("neutre", "Cent dix kilomètres à vol d'oiseau."),
        D("pilote", "neutre", "Vingt-cinq minutes. Ça va."),
        P("Vingt-cinq minutes, pour lui. Deux jours de route, pour nous.")
      ] }
    ]),
    SORT("pilote"), SORT("vahl"),
    ALLER("c13f_conseil")
  ]);

  S("c13f_conseil", { acte: 58, titre: "Ce qui reste", lieu: "bureau-gouverneur", nomLieu: "Trières, l'aile ouest, le 14 octobre", garde: "forte", presents: [] }, [
    N("Trois jours plus tard, Vahl réunit les quatre chefs de district, l'intendance, le Stabsarzt Brenner, la Leutnant Kessler, qui fait office de chef d'état-major depuis l'insurrection, et l'Oberleutnant Stein pour le sud. Le commissaire est assis près de la porte, son carnet sur les genoux."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Je veux savoir ce qu'on a. Pas ce qu'on avait en avril, quand elle est passée. Ce qu'on a aujourd'hui."),
    ENTRE("kessler", "neutre"),
    D("kessler", "neutre", "Sept mille neuf cents hommes sur les registres. Mille cent malades ou blessés, dont quatre cents qui ne reprendront pas de service. Trois cent douze en détention en attendant la cour martiale : les officiers et les sous-officiers radicaux, et ceux qui ont tiré sur nous à la station radio. Deux cent dix détachés aux écoles, au cadastre et aux dispensaires. Il reste un peu plus de six mille hommes en état de porter une arme."),
    D("kessler", "neutre", "Onze chars. Six qui roulent. Les cinq autres attendent des pièces depuis juin ; elles étaient dans le convoi, sauf les chenilles. Munitions : six semaines de combat, au rythme de l'insurrection. Après, on compte."),
    D("kessler", "neutre", "Désertions depuis l'été : quarante et un hommes. On en a retrouvé six. Les autres vivent dans des fermes, avec des femmes d'ici. Deux d'entre eux se sont mariés à l'église de Malbec."),
    N("Un chef de district, le district nord, lève la main comme à l'école."),
    V("Le chef du district nord", "Herr Gouverneur, mes hommes demandent quand ils rentrent. Ils sont venus pour deux ans. Ça fait trois ans et sept mois. Avant, on ne demandait pas. Avant, il y avait le Gouverneur, et puis elle."),
    D("vahl", "neutre", "Avant, on fusillait ceux qui demandaient. On ne le fait plus. Ils demandent. C'est normal."),
    N("Personne ne répond. Le Stabsarzt Brenner tousse. Le commissaire écrit."),
    P("Six mille hommes, six chars, six semaines. Et personne pour dire « non » plus fort que les autres. Vahl discute avec tout le monde. Ça prend du temps. Ça n'en prenait pas, avant."),
    D("kessler", "neutre", "Reste la question des détenus. La cour martiale ne se réunira pas avant avril. Trois cent douze hommes à nourrir et à garder, dont quatre-vingts officiers et sous-officiers qui ont fait la guerre en Espagne ou ailleurs. Ce sont les meilleurs soldats qu'on ait. Ils le savent."),
    D("vahl", "neutre", "Stein, vous les connaissez mieux que nous. Vous étiez avec eux, avant."),
    D("commissaire", "mepris", "C'est la seule personne dans cette pièce qui ait servi les deux."),
    N("Il dit ça sans lever les yeux du carnet. Vahl ne relève pas."),
    CHOIX([
      { t: "Les libérer sous condition, et leur rendre une arme. On a besoin d'eux plus que de leur procès.", tag: "Les libérer", effets: { fn: et(f("def", 2), f("moral", -1), e => { F(e).radicaux = "liberes"; }) }, suite: [
        A("neutre", "Libérez-les sous condition. Ils signent un engagement, on les répartit par petits groupes, jamais plus de cinq dans la même compagnie, et jamais sous les ordres l'un de l'autre. Ils passeront en cour martiale en avril comme prévu. D'ici là, ils servent."),
        D("kessler", "mefiance", "Ils ont tiré sur nous il y a un an."),
        A("neutre", "Ils ont tiré sur nous parce qu'on leur prenait la Colonie. Si quelqu'un d'autre essaie de la leur prendre, ils tireront sur lui. Ce sont les mêmes hommes."),
        D("vahl", "triste", "Et quand ils voudront la reprendre, eux ?"),
        A("neutre", "En avril, ce ne sera plus à nous de décider."),
        D("vahl", "neutre", "Kessler, préparez les engagements. Une page. Ils ne liront pas plus."),
        N("Le commissaire tourne une page de son carnet. Il écrit plus longtemps que d'habitude.")
      ] },
      { t: "Les garder en détention jusqu'à la cour martiale. On ne réarme pas des hommes qui ont tiré sur nous.", tag: "Les garder", effets: { fn: et(f("moral", 1), e => { F(e).radicaux = "prison"; }) }, suite: [
        A("neutre", "On les garde. On leur a promis un procès, on leur doit un procès. Si on leur rend leurs armes maintenant, on dit à tous les autres que la loi s'arrête là où on a besoin de quelqu'un."),
        D("kessler", "neutre", "Ça fait quarante gardes en permanence."),
        A("neutre", "Quarante gardes qui savent pourquoi ils gardent."),
        D("vahl", "neutre", "C'est ce que j'aurais dit, Stein. Je ne suis pas sûr que ce soit juste. Mais c'est ce que j'aurais dit."),
        N("Au mess, le soir, on en parle. Les soldats qui ont porté le brassard blanc sont plutôt contents. Les autres se taisent.")
      ] },
      { t: "Laisser le Gouverneur décider. C'est sa Colonie.", tag: "Vahl décide", effets: { fn: et(f("def", 1), e => { F(e).radicaux = "vahl"; }) }, suite: [
        A("neutre", "C'est à vous de décider, Herr Gouverneur. Je commande le sud. Ils sont à Trières."),
        D("vahl", "triste", "Je savais que vous diriez ça."),
        N("Il y réfléchit dix jours. Puis il libère les quarante plus jeunes, ceux qui n'ont pas de grade, et il garde les autres. Les quarante sont envoyés au district nord, au col. Les deux camps trouvent la décision mauvaise, pour des raisons opposées.")
      ] }
    ]),
    D("vahl", "neutre", "Une dernière chose. J'ai fait une liste de ce que je demanderai à Berlin en avril. Des instituteurs, un dentiste, des semences de pommes de terre, et des pièces pour les chars. Si quelqu'un a mieux, il a jusqu'à Noël."),
    SORT("kessler"), SORT("vahl"),
    ALLER("c13f_pre")
  ]);

  S("c13f_pre", { acte: 59, titre: "Le Pré", lieu: "pre-vermillon", nomLieu: e => F(e).base === "trieres" ? "Vermillon, le pré sous le château, le 3 novembre" : "Vermillon, le pré sous le château, fin octobre", garde: "faible", presents: [] }, [
    SI(e => F(e).base === "vermillon", [
      N("Il faut neuf jours pour remonter l'avion. Les caisses arrivent par la route, sur les deux remorques, à huit kilomètres à l'heure. Au pont de la Varenne, il faut démonter le parapet et le remonter derrière."),
      N("On a dressé une grande tente de toile près de la grange du pré. Brauer et son mécanicien, un Obergefreiter de Cassel qui ne parle presque pas, travaillent dedans de sept heures du matin à la nuit. Les enfants du bourg viennent les regarder par la fente de la toile. Le mécanicien les chasse. Ils reviennent. Au bout de trois jours, il leur fait porter les clés.")
    ], [
      N("Brauer arrive au sud le 3 novembre, en vol, depuis Trières. Il fait deux fois le tour du château à basse altitude pour regarder le pré, puis il se pose. Le mécanicien et ses caisses arrivent par la route le lendemain. On dresse pour l'avion une tente de toile près de la grange, pour les jours où il restera.")
    ]),
    N("Alexandra descend du château dès qu'on lui dit que l'avion est là. Elle a mis sa tenue de cheval et ses bottes, et elle traverse le pré à pied, sans escorte, dans l'herbe mouillée."),
    ENTRE("alexandra", "neutre"),
    ENTRE("pilote", "neutre"),
    D("alexandra", "neutre", "Vous êtes le pilote."),
    D("pilote", "neutre", "Leutnant Brauer, Votre Grâce."),
    N("Il a demandé à quelqu'un, avant, comment on devait l'appeler. Ça se voit à la façon dont il le dit."),
    D("alexandra", "neutre", "Il est plus petit que je pensais. Sur les dessins de " + "l'école allemande, ils ont des ailes beaucoup plus longues."),
    D("pilote", "neutre", "C'est un chasseur. On ne lui demande pas de porter, on lui demande d'aller vite et de tourner court. Neuf mètres d'envergure. Il pèse deux tonnes et demie avec l'essence. Il monte à cinq mille mètres en six minutes."),
    D("alexandra", "neutre", "Cinq mille mètres. C'est quoi, d'en haut ?"),
    D("pilote", "neutre", "Froid. On voit la courbure, un peu, quand il fait très clair. Ici, d'en haut, je ne sais pas encore. Je vous dirai."),
    SI(e => e.jauges.alexandra >= 50, [
      D("alexandra", "neutre", e => "Il ne me l'a pas dit pour être poli, " + appel(e) + ". Il va vraiment me le dire."),
      A("neutre", "Il a l'air d'un homme qui écrit tout.")
    ]),
    N("Le premier vol a lieu un matin froid et clair. Le moteur tousse deux fois, puis prend. Le bruit fait lever les corneilles de tous les arbres de la vallée, et les vaches du pré voisin partent au galop vers la rivière. L'avion roule, cahote, puis il ne cahote plus."),
    N("Alexandra le suit des yeux jusqu'à ce qu'il ne soit plus qu'un point au-dessus des crêtes. Elle ne dit rien pendant deux minutes. Puis elle demande combien de temps il faudrait pour aller à Romen."),
    SORT("alexandra"), SORT("pilote"),
    LIEU("ciel-vol"),
    N("Le carnet de vol du Leutnant Brauer, que le mécanicien recopie chaque soir au propre, et dont une copie va à Vermillon et une autre à Trières."),
    V("Le carnet de vol de Brauer", "Vol n° 1. Durée 1 h 52. Vermillon, la Sorne, le col de la frontière, retour par la crête de l'est. Altitude 3 000 m, puis 800 m sur le col. Ciel clair, vent d'ouest 30 km/h."),
    V("Le carnet de vol de Brauer", "Au nord du col, côté Romen : une route neuve, empierrée, de quatorze kilomètres, qui finit à deux kilomètres de la borne. Elle n'est pas sur la carte de juin. Fossés des deux côtés, ponts de bois. Au bout, un camp : environ 200 tentes, des enclos à chevaux, des tas de bois, des fours. Je compte six fours à pain. Ils prévoient de nourrir beaucoup de monde."),
    V("Le carnet de vol de Brauer", "Ils m'ont tiré dessus avec des arcs. Ils ont aussi tiré avec quelque chose qui fait de la fumée blanche. Pas touché. Je suis passé deux fois. La deuxième fois, ils ne tiraient plus. Ils regardaient."),
    LIEU("pre-vermillon"),
    ENTRE("pilote", "neutre"),
    D("pilote", "neutre", "Oberleutnant. Six fours à pain, c'est trois mille hommes, à peu près, si j'ai compris comment ils mangent. Et une route empierrée, c'est pour des chariots. Ce n'est pas un poste de douane."),
    D("pilote", "neutre", "Je peux y retourner demain pour compter mieux. Ça fait trois fûts aller et retour, avec le détour par le col. Il m'en reste " + "trente-huit."),
    CHOIX([
      { t: "Transmettre tel quel au Gouverneur. Il lira lui-même.", tag: "Transmettre", effets: { fn: e => { F(e).alerte = "brut"; } }, suite: [
        A("neutre", "On transmet votre carnet à Trières tel quel, ce soir, par la radio. Le Gouverneur lira lui-même. Vous ne gaspillez pas trois fûts pour compter des tentes."),
        D("pilote", "neutre", "Bien."),
        N("La réponse de Trières arrive le surlendemain : « Bien reçu. Le Gouverneur remercie le Leutnant Brauer pour la qualité de ses observations. » Rien d'autre.")
      ] },
      { t: "Transmettre avec une note : Romen prépare une guerre pour le printemps. Il faut s'y préparer maintenant.", tag: "Alerter", effets: { fn: et(f("def", 1), e => { F(e).alerte = "note"; }) }, suite: [
        A("neutre", "Je joins une note. Une route de chariots et du pain pour trois mille hommes à deux kilomètres de la borne, en octobre, ça veut dire une armée au col au printemps. Romen ne fait pas de travaux pour rien. Il faut qu'on se prépare dès cet hiver."),
        N("Vahl répond le lendemain, de sa main, par le courrier : « Je l'ai lue. Je la crois à moitié. Le Légat parle encore de paix à mes émissaires. Préparez votre sud. Je prépare la diplomatie. Les deux ne sont pas contraires. » Kessler, elle, fait recompter les munitions et les envoie par moitié aux dépôts des districts.")
      ] },
      { t: "Qu'il y retourne demain, et qu'il compte tout. Trois fûts, c'est le prix d'un chiffre juste.", tag: "Compter", effets: { fn: et(vol(1), f("def", 1), f("ennemi", -1), e => { F(e).alerte = "compte"; }) }, suite: [
        A("neutre", "Retournez-y demain. Comptez les tentes, les chevaux, les chariots. Regardez s'il y a autre chose plus loin derrière. Je veux un chiffre qu'on ne puisse pas discuter."),
        D("pilote", "neutre", "Je prendrai l'appareil photographique de l'ingénieur du gisement. Il a un objectif de vingt centimètres. Je ne sais pas ce que ça donnera à travers la verrière."),
        V("Le carnet de vol de Brauer", "Vol n° 2. Durée 2 h 05. Camp du col : 212 tentes, 6 fours, 3 enclos, 400 chevaux environ. Plus au nord, à 30 km, une deuxième route en travaux, vers l'est. Des colonnes de chariots sur la route de Castel-Aure. Je les ai comptées sur les photos, au retour : 140 chariots en une seule journée."),
        N("Les photographies sont floues sur les bords et nettes au milieu. Vahl les fait agrandir et les épingle au mur de son bureau. Il les regarde longtemps. Le soir même, il fait télégraphier au Légat Severan pour demander une rencontre.")
      ] }
    ]),
    SORT("pilote"),
    ALLER("c13f_legat")
  ]);

  S("c13f_legat", { acte: 60, titre: "L'Offre", lieu: "salle-conseil", nomLieu: "Vermillon, la salle du conseil, le 20 novembre", garde: "faible", presents: [] }, [
    N("Le Légat Severan arrive à Vermillon le 20 novembre, avec une escorte de douze cavaliers, un secrétaire, et une lettre scellée pour la duchesse. Il a demandé à la voir seule. Alexandra a répondu qu'elle ne recevait personne seule, et qu'il recevrait la duchesse, son conseil, et l'Oberleutnant Stein."),
    ENTRE("legat", "neutre"),
    SI(e => R12(e).romen === "parole", [D("legat", "neutre", "Oberleutnant. Vous m'aviez donné votre parole au printemps, pour la Sarre. Elle a été tenue. Je le dis devant votre duchesse, parce que c'est rare.")]),
    SI(e => R12(e).romen === "bluff", [D("legat", "mefiance", "Oberleutnant. Au printemps, vous m'avez parlé de dix mille hommes. J'ai compté les vôtres depuis. Je ne vous en veux pas. J'aurais fait la même chose. Mais je ne vous croirai plus sur parole.")]),
    SI(e => R12(e).romen === "officiel" || !R12(e).romen, [D("legat", "neutre", "Oberleutnant. Au printemps, vous m'avez renvoyé vers Trières. J'y suis allé. On m'y a offert du café et des formulaires.")]),
    ENTRE("alexandra", "neutre"),
    D("legat", "neutre", "Votre Grâce. L'empereur Aurèle a lu les traités de votre Ligue. Il les trouve bien faits. Il a demandé qui les avait écrits. On lui a dit : la duchesse de Vermillon, avec sa préceptrice allemande."),
    D("legat", "neutre", "Je vais être direct, puisque vous ne recevez personne seule. Au printemps, Romen et ses alliés vont demander aux Allemands de repasser leur miroir. Germie, Calden, Ostrelle, et le prince de Valdris, qui n'a plus de principauté depuis quatre ans. Pas pour prendre leur Trières. Pour qu'il n'y ait plus de Trières."),
    D("legat", "neutre", "L'empereur vous offre ceci. Si Vermillon ferme le puits, renvoie la garnison allemande et se tient à l'écart, Romen garantit votre duché contre Ferrand pour vingt ans. Et votre Ligue devient un royaume de l'Est, sous la protection de l'empereur, avec vous pour reine. La couronne est déjà faite. Je l'ai vue."),
    N("Il pose la lettre scellée sur la table, devant Alexandra. Le sceau est rouge, large comme une paume."),
    P("Le même marché que tout le monde lui propose depuis ses quatorze ans. Une couronne contre quelqu'un d'autre."),
    CHOIX([
      { t: "Ne rien dire. La laisser répondre elle-même.", tag: "Se taire", effets: { alexandra: 3, fn: e => { F(e).offre = "alexandra"; } }, suite: [
        N("Adelheid ne dit rien. Elle regarde la lettre, puis le Légat, puis la fenêtre. Alexandra prend son temps."),
        SI(e => e.jauges.alexandra >= 40, [
          D("alexandra", "neutre", "Remerciez l'empereur. Dites-lui que Vermillon a déjà essayé de vivre seul à côté de Germie. Mon père en est presque mort, et Reyon en est morte. Je ne fermerai pas le puits. Le puits, c'est ce qui fait que Ferrand nous écrit au lieu de nous envahir."),
          D("alexandra", "neutre", "Et je ne serai la reine de personne. Ni la vôtre, ni la leur. Mes ducs de l'Est m'ont choisie pour présider une Ligue. Ils ne m'ont pas choisie pour leur prendre leurs couronnes."),
          D("legat", "neutre", "Je transmettrai mot pour mot. L'empereur aime qu'on lui réponde vite. Il aime moins la réponse."),
          N("Il laisse la lettre sur la table. Alexandra ne l'ouvre pas. Le soir, elle la donne à Adelheid, toujours scellée."),
          EFFETS({ fn: et(f("ligue", 1), e => { F(e).alexRefus = "net"; }) })
        ], [
          D("alexandra", "neutre", "Je lirai la lettre. Je vous répondrai par écrit."),
          D("legat", "neutre", "Avant la Saint-Nicolas, Votre Grâce. Après, ce sera trop tard pour répondre autrement qu'avec des chevaux."),
          N("Elle garde la lettre. Elle ne la montre pas à Adelheid. Elle ne dit pas non plus ce qu'elle a répondu, ni si elle a répondu."),
          EFFETS({ fn: e => { F(e).alexRefus = "doute"; } })
        ])
      ] },
      { t: "Répondre avant elle : la Colonie ne quittera pas Argoos, et Vermillon est sous sa protection.", tag: "Répondre", effets: { alexandra: -4, fn: et(f("ligue", -1), e => { F(e).offre = "adel"; F(e).alexRefus = "adel"; }) }, suite: [
        A("neutre", "Monsieur le Légat, vous parlez à la duchesse d'une garnison qui relève de Trières, et d'un puits qui appartient au Reich par traité. La Colonie ne repassera pas le miroir, ni au printemps ni après. Vermillon est sous sa protection. L'empereur le sait."),
        D("legat", "neutre", "Je vois qui répond pour la duchesse. C'est ce qu'on m'avait dit. Je voulais le voir."),
        N("Alexandra se lève, salue le Légat d'une inclinaison de tête, et sort de la salle. Elle ne dit rien à Adelheid, ni ce jour-là ni le lendemain. Les ducs de la Ligue apprennent la scène par le secrétaire du Légat, qui la raconte dans toutes les auberges de la route de l'est.")
      ] },
      { t: "Faire arrêter le Légat. Il vient de menacer la Colonie de guerre devant témoins.", tag: "L'arrêter", effets: { alexandra: -2, fn: et(f("ennemi", 2), f("moral", 1), e => { F(e).offre = "arrete"; F(e).alexRefus = "adel"; }) }, suite: [
        A("neutre", "Gardes. Le Légat de Romen vient d'annoncer une guerre contre le Reich dans cette salle. Il reste à Vermillon jusqu'à ce que le Gouverneur décide de ce qu'on en fait."),
        D("legat", "mefiance", "Je suis un ambassadeur, Oberleutnant. Vous le savez. Ferrand lui-même ne l'aurait pas fait."),
        N("On l'enferme dans la tour ouest avec son secrétaire. Vahl, par radio, ordonne de le libérer le lendemain matin avec des excuses écrites. Le Légat repart sans les lire."),
        N("À Romen, on raconte que la Colonie arrête les ambassadeurs. À Calden et à Ostrelle, où l'on hésitait encore, on cesse d'hésiter. Les soldats de la garnison de Vermillon, eux, en parlent avec plaisir pendant une semaine.")
      ] }
    ]),
    SORT("legat"), SORT("alexandra"),
    ALLER("c13f_noel")
  ]);

  S("c13f_noel", { acte: 61, titre: "L'Hiver", lieu: "cour-hiver", nomLieu: "Vermillon, décembre", garde: "faible", presents: [] }, [
    N("Le 9 décembre, le portail ne s'ouvre pas. Il s'ouvre en décembre depuis trois ans. À Trières, le capitaine Rehberg attend sur la plaine jusqu'à midi, puis il écrit une ligne dans son registre. Le courrier de Noël ne viendra pas. La mère de Brauer ne lui enverra pas de partitions."),
    N("En décembre, il neige sur Vermillon, puis il gèle. Les cent quarante soldats de la garnison font leur service selon le décret de Vahl : huit heures de garde, deux après-midi par semaine à l'école allemande du bourg, où ils apprennent l'allemand aux enfants et le calcul aux adultes. Fräulein Haller tient l'école. Elle a fait un emploi du temps sur une feuille quadrillée, avec un caporal par case."),
    N("Les instituteurs en uniforme sont plutôt bons. Un Gefreiter de Brême fait chanter les enfants en canon. Un autre apprend aux adultes à compter en kilos et en mètres. Le marché de décembre est le plus calme depuis trois ans : personne ne triche sur les poids, parce que tout le monde sait maintenant les vérifier."),
    N("Mais les deux après-midi d'école, ce sont deux après-midi sans exercice. Le Feldwebel Haas, qui commande la section du gisement, vient en parler à l'Oberleutnant, la casquette à la main."),
    ENTRE("haas", "neutre"),
    D("haas", "neutre", "Oberleutnant, je ne suis pas contre l'école. Ma fille y va, à Hambourg. Mais mes hommes n'ont pas tiré un coup de fusil depuis septembre. La moitié n'a jamais tiré contre des cavaliers. Si ce que dit le pilote est vrai, ils en verront au printemps. Des milliers."),
    D("haas", "neutre", "Et il y a la levée de la duchesse. Six cents gars, qui s'exercent avec des piques et vingt fusils pour tout le monde. Ils sont courageux. Ils ne savent pas recharger couchés."),
    CHOIX([
      { t: "Garder le décret. L'école est la raison pour laquelle le bourg est calme. On ne la ferme pas à la première rumeur.", tag: "L'école", effets: { fn: et(f("ligue", 1), e => { F(e).hiver = "ecole"; }) }, suite: [
        A("neutre", "On garde le décret. Le bourg est calme parce que vos hommes sont dans l'école. Si on la ferme maintenant, on dit à tout le monde qu'on attendait la guerre pour redevenir ce qu'on était."),
        D("haas", "neutre", "Bien, Oberleutnant."),
        N("Il remet sa casquette et sort. Il ne dit pas qu'il n'est pas d'accord. Ça se voit à la façon dont il ferme la porte, très doucement.")
      ] },
      { t: "Suspendre l'école jusqu'au printemps. Exercice tous les jours, tir le samedi.", tag: "L'exercice", effets: { fn: et(f("def", 1), f("ligue", -1), f("mun", -1), e => { F(e).hiver = "exercice"; }) }, suite: [
        A("neutre", "On suspend les après-midi d'école jusqu'au printemps. Exercice tous les jours. Tir réel le samedi, vingt cartouches par homme. Fräulein Haller fera ses classes seule."),
        N("Fräulein Haller vient le soir même. Elle ne crie pas. Elle pose sur le bureau la feuille quadrillée avec les noms des caporaux, puis la liste de ses quatre-vingt-sept élèves, puis elle s'en va."),
        N("Au marché suivant, il y a deux disputes sur les poids, et une bagarre.")
      ] },
      { t: "Mélanger : les soldats continuent d'enseigner, mais ce qu'ils enseignent maintenant, c'est le tir, à la levée d'Alexandra.", tag: "La levée", effets: { alexandra: 2, fn: et(f("def", 1), f("ligue", 1), f("mun", -1), e => { F(e).hiver = "levee"; }) }, suite: [
        A("neutre", "Les deux après-midi restent. Mais vos hommes les passent au pré de la levée, avec les gars de la duchesse. On leur apprend à recharger couchés, à tirer par salves, à creuser. On donne aux meilleurs les fusils de la réserve."),
        D("haas", "surprise", "Armer des gars d'ici, Oberleutnant ? Avec nos fusils ?"),
        A("neutre", "Ce sont eux qui seront à côté de vous en avril. Je préfère qu'ils sachent viser."),
        N("Alexandra vient au pré trois fois par semaine. Elle tire, elle aussi, couchée dans la neige, à côté des fils de fermiers. Au bout d'un mois, les gars de la levée appellent le Feldwebel Haas « le maître d'école ». Il fait semblant de ne pas aimer ça."),
        N("Ça coûte une semaine de cartouches.")
      ] }
    ]),
    SORT("haas"),
    LIEU("fete"),
    N("À Noël, la duchesse mère donne un dîner dans la grande salle. On a invité les officiers allemands du bourg, Fräulein Haller, le Stabsarzt de passage, et le Leutnant Brauer, qui est descendu du pré en pull-over sous sa vareuse."),
    SI(e => !ducMort(e), [N("Le vieux Duc préside. Il mange peu et parle beaucoup, d'une chasse au sanglier qu'il a faite à trente ans dans la forêt de l'est, et dont personne ne sait plus si elle a eu lieu.")]),
    N("Après le dîner, quelqu'un remarque l'épinette, dans le coin de la salle, sous une housse. Elle n'a pas été jouée depuis la mort de la grand-mère d'Alexandra. Brauer soulève la housse, appuie sur trois touches, et grimace."),
    ENTRE("pilote", "neutre"),
    D("pilote", "neutre", "Il y a des pinces dans ma sacoche. Je peux ?"),
    N("Il passe vingt minutes à genoux devant l'instrument, avec les pinces du mécanicien et un diapason qu'il a sorti de sa poche de poitrine. Il dit qu'il l'a toujours sur lui. Sa mère lui envoie des partitions par le convoi ; il n'a pas eu de clavier depuis quatorze mois."),
    N("Puis il joue. Du Schubert, dit-il, un impromptu, en sautant deux touches qui ne tiennent plus. Personne dans la salle ne connaît Schubert, sauf Adelheid et Fräulein Haller. Tout le monde écoute quand même. La duchesse mère ferme les yeux."),
    ENTRE("alexandra", "neutre"),
    SI(e => lichtLa(e), [
      ENTRE("licht", "neutre"),
      D("licht", "neutre", "Il joue mieux qu'il ne pilote ?"),
      A("neutre", "Il pilote très bien."),
      D("licht", "joie", "Alors je ne sais pas quoi dire."),
      SORT("licht")
    ]),
    D("alexandra", "neutre", "Ça vient de chez vous, cette musique ?"),
    A("neutre", "D'un homme de Vienne. Il est mort à trente et un ans. Il n'a presque rien entendu jouer de son vivant."),
    D("alexandra", "neutre", "Pourquoi on écrit des choses comme ça, si personne ne les entend ?"),
    SI(e => e.jauges.alexandra >= 55, [
      D("alexandra", "neutre", e => "Ne réponds pas, " + appel(e) + ". Je sais ce que tu vas dire. Tu vas dire qu'on écrit pour plus tard."),
      A("neutre", "Je n'allais rien dire.")
    ]),
    N("Brauer s'arrête au milieu d'une mesure, parce qu'une corde vient de casser. Il s'excuse. On l'applaudit."),
    SORT("pilote"), SORT("alexandra"),
    ALLER("c13f_anniversaire")
  ]);

  S("c13f_anniversaire", { acte: 62, titre: "Dix-sept ans", lieu: "remparts-hiver", nomLieu: "Vermillon, le 23 janvier", garde: "faible", presents: [] }, [
    N("Le 23 janvier, Alexandra a dix-sept ans. Il fait moins douze. Le château a ouvert la grande salle aux gens du bourg, qui défilent toute la matinée avec des cadeaux qu'on pose sur une table : des œufs, un fromage, une paire de gants de laine, une selle neuve de la part des ducs de la Ligue, et, de la part de l'école allemande, un cahier où chacun des quatre-vingt-sept élèves a écrit une phrase en allemand."),
    N("À onze heures, on entend le moteur. Brauer arrive par l'est, très bas au-dessus de la rivière, passe devant le chemin de ronde à hauteur des créneaux, remonte en chandelle au-dessus du donjon, fait un tonneau complet, et redescend vers le pré en battant des ailes."),
    N("Dans la cour, les enfants hurlent. Sur le chemin de ronde, les soldats de la garnison applaudissent. Alexandra est restée immobile, la main sur un créneau."),
    ENTRE("alexandra", "neutre"),
    SI(e => e.jauges.alexandra >= 50, [
      D("alexandra", "joie", e => "C'était toi, " + appel(e) + " ? Tu lui as demandé ?")
    ], [
      D("alexandra", "neutre", "C'est vous qui lui avez demandé ?")
    ]),
    CHOIX([
      { t: "« Non. C'est son idée. Il a pris le fût sur ses réserves. »", tag: "Son idée", effets: { alexandra: 3, fn: vol(1) }, suite: [
        A("neutre", "Non. C'est son idée. Il est venu me demander la permission hier soir. Je lui ai dit que l'essence était à lui."),
        D("alexandra", "neutre", "Il faudra que je le remercie. Je ne sais pas comment on remercie quelqu'un pour ça."),
        A("neutre", "Il aime le café. Il n'en a plus depuis novembre.")
      ] },
      { t: "« Oui. Un fût, c'est cher, mais tu n'as dix-sept ans qu'une fois. »", tag: "Oui", effets: { alexandra: 5, fn: vol(1) }, suite: [
        A("neutre", "Oui. Un fût, c'est cher. Tu n'as dix-sept ans qu'une fois, et il fallait que les gens du bourg le voient."),
        D("alexandra", "neutre", "Que les gens le voient. Bien sûr."),
        N("Elle a dit ça sans reproche. Elle sourit quand même, un peu, en regardant le pré.")
      ] }
    ]),
    N("Le soir, le rapport de vol de Brauer arrive avec le reste du courrier. Il n'y parle pas du tonneau. Il a fait un détour par Germie, au retour, en prenant sur ses réserves."),
    SORT("alexandra"),
    V("Le carnet de vol de Brauer", "Vol n° 6. Durée 2 h 20. Vermillon (passage bas, à la demande du pilote), puis Germie, Valcourt, retour par la Sorne."),
    V("Le carnet de vol de Brauer", "Valcourt : des camps autour de la ville, sur trois côtés. Fumées. Je compte 30 à 40 feux par camp. Dans la plaine au sud, des hommes à l'exercice, en carrés. Plusieurs milliers. Un groupe s'exerce avec des tubes posés sur des fourches. Je suis descendu pour voir : ils tirent. Des balles de plomb, je suppose. Fumée blanche, comme au col."),
    V("Le carnet de vol de Brauer", "Je n'ai vu aucune bannière de Romen à Valcourt. Les bannières sont vertes, celles de Ferrand. Je vous signale quand même que Ferrand n'a jamais rassemblé autant d'hommes en hiver, d'après les gens du gisement."),
    P("Ferrand en janvier, Romen au col en octobre. Ils ne se parlaient pas, il y a un an. Ils ont trouvé quelque chose à se dire."),
    ALLER("c13f_ultimatum")
  ]);

  S("c13f_ultimatum", { acte: 63, titre: "L'Ultimatum", lieu: "bureau-gouverneur", nomLieu: "Trières, le 20 février", garde: "forte", presents: [] }, [
    N("Le 18 février, un héraut de Romen se présente à la porte nord de Trières, avec un parchemin et quatre sceaux de couronne, Romen, Germie, Calden, Ostrelle, et un cinquième sans couronne, celui du prince de Valdris en exil. Il le lit à voix haute devant la porte, en latin, puis dans la langue d'Argoos, puis il le cloue sur le portail de la douane et repart."),
    V("L'ultimatum de Castel-Aure", "Les princes d'Argoos, assemblés à Castel-Aure sous la présidence de l'empereur Aurèle, constatent que les étrangers du miroir ont violé les terres, armé les sujets contre leurs seigneurs, et pris l'huile de la terre sans droit. Ils leur donnent jusqu'au premier jour de mars pour se retirer derrière le miroir, avec leurs armes, leurs biens et leurs gens. Passé ce jour, ils seront chassés."),
    N("Vahl convoque le conseil le 20. Adelheid fait la route de nuit. Quand elle entre, le parchemin est sur la table, et tout le monde le regarde comme si on pouvait encore y lire autre chose."),
    ENTRE("vahl", "neutre"),
    ENTRE("kessler", "neutre"),
    D("kessler", "neutre", e => "Les chiffres, avec ceux du Leutnant Brauer. Romen : au col, on pense entre quarante et cinquante mille hommes à la fonte des neiges, dont six légions. Germie : vingt à vingt-cinq mille à Valcourt. Calden, Ostrelle, et les exilés de Valdris : trente mille, peut-être plus, mais lents. En face : six mille hommes, " + (F(e).radicaux === "liberes" ? "plus les détenus libérés, " : "") + "six chars, " + F(e).mun + " semaines de munitions, et " + ligueNom(e) + "."),
    D("kessler", "neutre", "Le portail ne s'ouvre pas avant le 9 avril. Il ne s'est pas ouvert en décembre : Rehberg dit que c'est le convoi d'octobre, et qu'il compte sur avril sans en être sûr. Avec le portail, s'il vient, il y a la Direktorin et ce qu'elle amène. Trente-neuf jours entre le premier mars et le neuf avril."),
    D("vahl", "neutre", "Je vais vous dire ce que je pense, et puis vous me direz ce que vous pensez, et puis je déciderai. Je pense qu'on peut gagner quarante jours en parlant. Ils ne sont pas d'accord entre eux. Ferrand veut le puits. Aurèle veut le miroir. Calden veut la Haute-Marche, qui était à son cousin. On peut leur parler à chacun."),
    D("commissaire", "mepris", "Parler à des gens qui vous donnent dix jours pour partir. C'est une méthode."),
    D("vahl", "neutre", "Oui, monsieur le commissaire. C'en est une. Stein ?"),
    CHOIX([
      { t: "Négocier. Gagner chaque jour jusqu'au 9 avril. Chaque jour qu'on gagne, c'est un jour où l'on ne meurt pas.", tag: "Négocier", effets: { fn: et(f("ligue", 1), e => { F(e).ultimatum = "negocier"; }) }, suite: [
        A("neutre", "Négocier. Pas pour obtenir quelque chose : pour que ça dure. On envoie un émissaire à chacun, séparément. On propose à Calden de parler de la Haute-Marche, à Ferrand de parler du puits. Ils devront se consulter. Ça prend du temps de se consulter, à cinq."),
        D("vahl", "neutre", "C'est ce que je voulais faire."),
        N("Les émissaires partent le 22. Calden répond par une lettre aimable de trois pages. Ferrand ne répond pas. Romen fait savoir que l'empereur ne parle qu'à ceux qui repassent le miroir."),
        N("La coalition ne bouge pas le premier mars. Elle bouge le 14, quand la dernière neige a fondu sur le col. Ça fait deux semaines de plus. Kessler les emploie à creuser.")
      ] },
      { t: "Frapper d'abord : Brauer et les chars sur le camp du col avant la fonte. Sans ordre, s'il le faut.", tag: "Frapper", effets: { fn: et(vol(3), f("def", 1), f("ennemi", 1), f("moral", 1), e => { F(e).ultimatum = "frapper"; }) }, suite: [
        A("neutre", "Frapper le camp du col avant qu'ils soient tous là. Leurs fours, leurs chariots, leurs chevaux. Brauer, et les quatre chars du district nord. On leur enlève un mois de préparation."),
        D("vahl", "colereFroide", "Non. Je ne commencerai pas la guerre qu'ils annoncent pour avoir le plaisir de commencer."),
        A("neutre", "Alors je le fais au sud, avec mes moyens."),
        N("Elle le fait. Le 26 février, Brauer brûle les fours et les chariots du camp du col en trois passages, avec ses mitrailleuses et deux bombes de cinquante kilos que l'armurier du gisement a soudées sous ses ailes. Il y a, d'après lui, une centaine de morts."),
        N("Vahl la convoque, et lui inflige un blâme écrit. Le commissaire le recopie. Et dans tout Argoos, on apprend que les Allemands ont frappé les premiers, avant le jour fixé. Même ceux qui hésitaient. Surtout eux.")
      ] },
      { t: "Céder le col de la Haute-Marche à Romen, pour diviser la coalition.", tag: "Céder le col", effets: { fn: et(f("ennemi", -1), f("moral", -2), f("ligue", -1), e => { F(e).ultimatum = "ceder"; }) }, suite: [
        A("neutre", "On propose à Romen le col et la Haute-Marche. Ils ne sont pas à nous, de toute façon : ils sont à personne depuis quatre ans. Aurèle obtient une victoire sans combat. Les autres se demandent pourquoi ils vont mourir pour la sienne."),
        D("kessler", "mefiance", "Et la route du col, qui est la route de Trières ?"),
        A("neutre", "Elle reste ouverte au commerce. On la tient de ce côté-ci."),
        D("vahl", "neutre", "Je le propose. Berlin hurlera. Berlin n'est pas là."),
        N("Romen accepte le col, et ne retire rien de l'ultimatum. Mais Calden, qui voulait sa part, se fâche avec Aurèle, et retarde son armée de trois semaines. Dans la garnison de Trières, on apprend qu'on donne du terrain avant même de se battre. Le soir, au mess, personne ne chante.")
      ] }
    ]),
    SORT("kessler"),
    D("vahl", "triste", "Le 9 avril, Stein. Il faut tenir jusqu'au 9 avril. Après, elle sera là. Je ne l'aime pas. Mais je n'ai jamais été aussi pressé de la voir."),
    SORT("vahl"),
    LIEU("station-radio"),
    N(e => (F(e).ultimatum === "negocier" ? "Le 14 mars" : "Le 1er mars") + ", à cinq heures du soir, la radio de Vermillon capte la voix de Brauer, très claire, au-dessus de la Sorne."),
    V("Le Leutnant Brauer, à la radio", "Hier ist Falke. Hier ist Falke. Colonnes sur la route de Valcourt, en direction de la Sorne. Tête de colonne au gué de Hautbois. Je ne vois pas la queue. Je répète : je ne vois pas la queue. Je rentre. Fin."),
    P(e => F(e).ultimatum === "negocier" ? "Vingt-six jours jusqu'au 9 avril. Vahl a gagné les deux semaines qu'il voulait." : "Trente-neuf jours jusqu'au 9 avril."),
    FIN("c14f_debut")
  ]);
})();
