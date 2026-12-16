/* Chapitre VIII — veillées : la répétition devant un roi, la lettre du père, la confidence du Gouverneur, la Saint-Jean. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col } = LC.c8;
  const vac = e => !!d(e).vacances;

  LC.scene("c8_veille_audience", { acte: 31, lieu: "etude", nomLieu: "L'étude, la veille de l'audience", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("La veille de l'audience, Alexandra vient frapper à l'étude, tard. Elle a une chandelle et un papier couvert de ratures."),
    ENTRE("alexandra", "inquiet"),
    D("alexandra", "inquiet", e => "Je n'ai jamais parlé à un roi, " + appel(e) + ". Celui de Reyon, ça ne compte pas : il était dans la cave, et il avait du fumier sur lui."),
    D("alexandra", "neutre", "J'ai écrit ce que je pourrais dire. Si on me demande quelque chose. Écoute."),
    N("Elle lit. C'est un discours de quatorze ans : trop long, trop fier, avec trois fois le mot « honneur » et deux fois « jamais ». Il y a une belle phrase au milieu, une seule, sur les paysans de l'ouest qui ont perdu leurs fils. Elle ne sait pas que c'est la seule belle phrase."),
    CHOIX([
      { t: "Barrer tout, sauf la phrase sur les paysans de l'ouest.", tag: "Couper", effets: { alexandra: 1, traits: { lucidite: 1 } }, suite: [
        N("Adelheid prend la plume. Elle barre tout. Tout, sauf une ligne. Elle rend le papier."),
        D("alexandra", "colere", "Il ne reste rien !"),
        A("neutre", "Il reste la seule chose vraie. Devant un roi, on ne dit qu'une chose. La vraie. Il a entendu tout le reste mille fois, il n'écoutera pas. Celle-là, il ne l'a jamais entendue, parce que personne ne parle des paysans aux rois."),
        D("alexandra", "neutre", "…Et si on ne me demande rien ?"),
        A("neutre", "Alors tu la garderas pour la prochaine fois. Les phrases vraies se gardent longtemps.")
      ] },
      { t: "« Ne dis rien du tout. Regarde-le. C'est lui qui doit parler. »", tag: "Se taire", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Ne dis rien. Regarde-le. Laisse-le parler. Un roi qui vient chez toi a quelque chose à demander. Celui qui parle le premier est celui qui veut le plus."),
        D("alexandra", "neutre", "C'est ce que tu as fait avec moi, quand j'avais neuf ans."),
        A("neutre", "Oui. Et tu as parlé la première.")
      ] },
      { t: "Lui faire répéter. Jouer le roi.", tag: "Répéter", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [
        N("Adelheid se lève, se drape dans un rideau de l'étude comme dans une cape d'hermine, et prend une voix grave et bienveillante qui ne lui ressemble pas du tout."),
        A("joie", "« Madame. Vous êtes bien jeune pour porter un duché. Laissez-moi vous en soulager. »"),
        D("alexandra", "rire", "Tu n'as pas du tout une voix de roi !"),
        A("neutre", "Réponds-moi quand même."),
        D("alexandra", "determination", "« Majesté, je suis jeune, et le duché est vieux. Nous nous portons l'un l'autre. »"),
        N("Elle s'arrête. Elle a trouvé ça toute seule. Elle le sait. Elle rougit."),
        A("neutre", "Garde celle-là.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c8_ferrand")
  ]);

  LC.scene("c8_lettre_pere", { acte: 32, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Hambourg", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Une lettre de Hambourg, passée par le portail avec le courrier militaire. L'écriture de Père, grande, penchée, appuyée, celle d'un homme qui a appris à écrire tard et qui veut que ça se voie."),
    EFFET("lettre"),
    N("Ma fille,"),
    N("Licht m'écrit toutes les semaines. Toi, tous les six mois. Je ne te le reproche pas. Je le note."),
    N("Ici, tout va bien. La jambe me fait mal quand il pleut, il pleut tout le temps, donc la jambe me fait mal tout le temps. On a eu une prime du Mérite pour l'usine. On m'a donné une médaille, une petite, pour les vingt ans de service. Le Leader l'a signée lui-même, enfin, son tampon l'a signée. Je l'ai accrochée dans la cuisine, à côté de ta photo."),
    N("On parle de toi, au bureau du parti. Le chef de cellule dit que tu as « fait gagner une guerre à un duché médiéval ». Je ne sais pas ce que ça veut dire. Je dis oui, oui, c'est ma fille. Ils me paient une bière."),
    N("Licht dit que tu as une élève. Une petite duchesse. Il dit qu'elle est « intelligente comme Adelheid et gentille comme personne ». Il en parle beaucoup. Trop, pour un garçon qui parle de l'élève de sa sœur. Surveille ça. Ou ne le surveille pas. Je ne sais pas ce qu'il faut, à ton âge, je n'ai jamais su avec toi."),
    N("Tu me manques. Je l'écris parce que je ne le dirais pas."),
    N("Ton père."),
    EFFET("lettre-fin"),
    EFFETS({ famille: 3 }),
    P("« Intelligente comme Adelheid et gentille comme personne. » Lili. Il n'a jamais su garder un secret, même ceux qu'il ne sait pas qu'il a."),
    CHOIX([
      { t: "Lui répondre longuement. Lui parler d'Alexandra.", tag: "Répondre", effets: { famille: 3, traits: { empathie: 1 } }, suite: [
        N("Elle écrit quatre pages. Sur le duché, sur la guerre, sur l'école allemande dans la salle d'étude. Sur Alexandra, surtout. Elle se relit. Trois pages sur Alexandra. Elle ne barre rien."),
        P("Père va lire trois pages sur une petite fille qu'il ne verra jamais. Il comprendra. Il comprend toujours, tard, comme moi.")
      ] },
      { t: "Répondre trois lignes. La médaille, la jambe, Licht.", tag: "Trois lignes", effets: { famille: 1, traits: { discipline: 1 } }, suite: [
        N("« Père. Félicitations pour la médaille. Mets-la plus loin de la cuisinière, elle va noircir. Je surveille Licht. Ta fille. »"),
        P("Trois lignes. Il les accrochera aussi dans la cuisine.")
      ] }
    ]),
    ALLER("c8_reforme")
  ]);

  LC.scene("c8_confidence", { acte: 34, lieu: "frontiere-romen", nomLieu: "Le poste frontière, minuit", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("À minuit, quelqu'un frappe à la vitre du poste. Le Gouverneur, en manteau sur son pyjama de soie, une bouteille de cognac à la main. Il ne dort pas dans la Mercedes. Il n'a jamais eu l'intention d'y dormir."),
    ENTRE("gouverneur", "neutre"),
    D("gouverneur", "neutre", "Stein. Venez. Il y a des étoiles. Il y en a plus ici qu'à Berlin. Je les ai comptées, une nuit. J'ai abandonné à quatre mille."),
    N("Ils s'assoient sur le capot de la Mercedes, face à la muraille blanche, qui luit à peine sous la lune. Il boit au goulot. Il lui tend la bouteille. Cette fois, elle la prend."),
    D("gouverneur", "neutre", "Vous savez ce que je ferai si le passage se ferme, Stein ? Tout le monde se le demande. Vahl se le demande à voix haute. Strategger se le demande en silence. Moi, je le sais depuis le premier jour."),
    D("gouverneur", "sourireCruel", "Je serai roi. Ou mort. Il n'y a pas de troisième chose pour un homme comme moi, sur un continent comme celui-ci. Les Vahl de ce monde croient qu'on peut être administrateur sans Berlin derrière soi. On ne peut pas. Sans Berlin, on est roi, ou on est un étranger avec des lunettes."),
    D("gouverneur", "joie", "Et je ferai un très bon roi. Juste, cruel quand il faut, drôle tout le temps. Les gens d'Argoos m'aimeront. Ils aiment déjà Ferrand, qui fait la même chose que moi en moins bien."),
    D("gouverneur", "neutre", "Mais je ne le serai pas seul. Il me faudra des gens. Des gens comme Strategger, qui comprennent la logique. Et des gens comme vous, qui comprennent la logique et autre chose. Je ne sais pas encore ce que c'est, l'autre chose. Je le saurai."),
    CHOIX([
      { t: "« Vous m'aurez, Excellence. »", tag: "Fidèle", effets: { colonie: 4, rel: { gouverneur: 2 }, drapeaux: { confidence: "fidele" } }, suite: [
        A("neutre", "Vous m'aurez, Excellence."),
        D("gouverneur", "joie", "Je sais. Je voulais vous l'entendre dire sous les étoiles. C'est plus joli qu'au bureau, et ça engage autant."),
        P("Sous les étoiles, avec son cognac. Il a mis en scène ma loyauté comme on met en scène un mariage. Je ne regrette pas de l'avoir dite. Je regrette qu'il ait eu besoin de l'entendre.")
      ] },
      { t: "« Et la Direktorin Achenhaus, Excellence ? Si le passage ne se ferme pas, et que Berlin vous trouve trop roi ? »", tag: "La Direktorin", effets: { traits: { lucidite: 2 }, rel: { gouverneur: -1 }, drapeaux: { confidence: "eva" } }, suite: [
        A("neutre", "Et la Direktorin Achenhaus, Excellence ? Si le passage ne se ferme pas, et que Berlin vous trouve trop roi ?"),
        N("Il ne répond pas tout de suite. Il boit. Il regarde la muraille."),
        D("gouverneur", "neutre", "Alors elle viendra. Elle ne criera pas. Elle ne sourira pas. Elle s'assiéra dans mon bureau, sous le portrait de son père, et elle me demandera si j'ai bien dormi. Et je comprendrai que c'est fini."),
        D("gouverneur", "rire", "Vous êtes cruelle, Stein. J'aime ça. Personne n'ose me parler de la Direktorin. Même pas moi."),
        P("Il a peur d'elle. Le seul être vivant dont il ait peur, c'est une femme qui a vingt ans depuis vingt ans et qui collectionne les photos de son père.")
      ] },
      { t: "Ne rien répondre. Rendre la bouteille.", tag: "Silence", effets: { traits: { discipline: 1 }, drapeaux: { confidence: "silence" } }, suite: [
        N("Elle lui rend la bouteille. Elle ne dit rien. Il hoche la tête, comme si elle avait répondu."),
        D("gouverneur", "neutre", "Le silence, chez vous, c'est un « peut-être » très poli. Je m'en contenterai. Pour l'instant. J'ai beaucoup de « pour l'instant » en réserve."),
        P("Il ne s'en contentera pas. Mais il est assez intelligent pour attendre que mon silence devienne un oui, ou un non. Il a toujours su attendre. C'est ce qui le rend dangereux, au fond : un homme cruel et patient.")
      ] }
    ]),
    SORT("gouverneur"),
    ALLER("c8_retour_romen")
  ]);

  LC.scene("c8_saint_jean", { acte: 35, lieu: "fete", nomLieu: "Le village, la nuit de la Saint-Jean", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("La Saint-Jean. Le grand feu sur la place du bourg, les tables dressées dehors, les violons, la bière tiède. Depuis la mort du dernier collecteur de Reyon, c'est la première Saint-Jean sans peur. On danse comme on n'a pas dansé depuis vingt ans."),
    N("Des soldats de la Colonie sont venus. Pas en armes, sur ordre de Karl, qui a dit : « Un soldat qui danse avec les filles du village, c'est une barrière de moins à garder. » Ils sont maladroits. Ils dansent mal les danses d'Argoos. Les filles du village rient d'eux. Puis avec eux."),
    ENTRE("alexandra", "joie"),
    N(e => "Alexandra est là, en robe claire, la première fois depuis " + (ducMort(e) ? "la mort de son père" : "l'automne") + ". Les gens lui font place autour du feu. Une vieille femme lui met une couronne de millepertuis sur la tête. C'est la coutume : la plus jeune dame du domaine porte la couronne de la Saint-Jean."),
    SI(e => d(e).alexMoulin, [N("Les deux garçons de la barrière du moulin sont là, eux aussi, avec les deux soldats qu'ils ont gardés tout le mois. Ils boivent ensemble. Ils ne parlent pas la même langue. Ils trinquent quand même, souvent.")]),
    SI(e => d(e).otagesMoulin, [N("Les gens du village du moulin ne sont pas venus. Leur coin de la place reste vide. On danse autour, sans regarder.")]),
    N("Un soldat de la Colonie, un jeune Bavarois rougeaud, s'approche d'Adelheid. Il a bu. Il claque des talons, maladroitement."),
    V("Le soldat", "Frau Leutnant… pardon. On m'a mis au défi. Une danse. Avec la Leutnant. Les autres disent que vous ne dansez pas."),
    CHOIX([
      { t: "Accepter. Une danse. Une seule.", tag: "Danser", effets: { alexandra: 2, soupcons: -3, traits: { empathie: 1 } }, suite: [
        N("Elle accepte. Le soldat est si surpris qu'il en oublie le pas. Elle danse la danse d'Argoos, celle de la Saint-Jean, mieux que lui, mieux que la plupart des filles du village. Elle l'a apprise en observant, la première année, pour le dossier."),
        N("Autour du feu, on s'arrête pour regarder. La préceptrice en noir qui danse. Alexandra rit si fort que sa couronne de millepertuis tombe dans l'herbe."),
        D("alexandra", "rire", e => "Tu sais danser, " + appel(e) + " ! Tu sais danser et tu ne l'as jamais dit !"),
        A("joie", "Tu ne me l'as jamais demandé."),
        P("Une danse. Les gens du bourg en parleront jusqu'à l'hiver. « La femme de la Colonie a dansé la Saint-Jean. » C'est plus efficace qu'une école, et ça ne coûte rien. Le Gouverneur serait jaloux.")
      ] },
      { t: "Refuser, avec un sourire. Rester au bord du feu.", tag: "Refuser", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Pas ce soir, Gefreiter. Dites aux autres qu'ils ont gagné leur pari."),
        N("Il repart, déçu et soulagé. Elle reste au bord du feu, les bras croisés. Elle regarde Alexandra danser avec les filles du village, avec la couronne de travers. Elle regarde les soldats de la Colonie danser mal. Elle regarde le feu."),
        P("Je ne danse pas. Je regarde ceux qui dansent. C'est mon métier depuis dix ans. Ce soir, pour la première fois, ça ressemble à une punition.")
      ] }
    ]),
    SI(vac, [SI(e => (d(e).romLicht || 0) >= 2, [N("Plus tard, près du feu, Alexandra montre à sa préceptrice une lettre arrivée le matin. Licht a appris la danse de la Saint-Jean, par écrit, dans un livre de Vahl. Il la décrit en sept étapes numérotées. Il promet de la danser l'année prochaine. « Si on me donne une permission. Et si vous voulez bien. »"), EFFETS({ fn: rom("romLicht", 0.5) })])]),
    SORT("alexandra"),
    ALLER("c8_nuit")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c8_')).forEach(id => { LC.scenes[id].age = 14; });
})();
