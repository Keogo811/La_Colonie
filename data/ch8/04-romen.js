/* Chapitre VIII — Acte 34 : la frontière de Romen. La route du nord, la délégation, la cuirasse, le retour. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col } = LC.c8;
  const vac = e => !!d(e).vacances;

  LC.scene("c8_route_romen", { acte: 34, titre: "La Frontière de Romen", lieu: "route-sud", nomLieu: "La route du nord, dans la voiture du Gouverneur", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La route du nord monte pendant quatre heures. Une route de la Colonie jusqu'au dernier col, goudronnée, avec des bornes kilométriques en allemand. Après le col, elle s'arrête net. Au-delà, ce n'est plus la Colonie, ni Argoos tel qu'on le connaît à Trières."),
    ENTRE("gouverneur", "joie"),
    N(e => "Le Gouverneur conduit lui-même, une Mercedes décapotable, les lunettes de soleil sur le nez. Vahl est assis à côté de lui, un dossier sur les genoux. " + (vac(e) ? "Adelheid, Alexandra et Licht sont à l'arrière, serrés, le vent dans les cheveux." : "Adelheid est seule à l'arrière, droite, en tenue de service.")),
    D("gouverneur", "joie", "Romen, Stein. Vous savez ce que c'est ?"),
    A("neutre", "Un empire, Excellence. Au-delà des montagnes du nord. La première puissance du continent. Les gens d'Argoos en parlent avec respect, et à voix basse."),
    D("gouverneur", "joie", "Une légende qui a des routes pavées depuis huit siècles. Des aqueducs. Des lois écrites. Une armée de métier. Et un empereur qui vit dans une ville blanche dont personne, chez nous, n'a jamais vu que les murs. Toute la moitié nord du continent lui paie tribut ou lui demande la permission. Ici, au sud, on en parle à voix basse parce que Romen ne leur a jamais fait l'honneur de les conquérir. Pas encore."),
    D("vahl", "neutre", "Ils commercent un peu, par les cols. Du sel, de la soie, de l'acier. Leur acier est meilleur que celui de Germie. Peut-être meilleur que le nôtre, sur certains alliages. C'est ce qui inquiète Berlin."),
    D("gouverneur", "rireMoqueur", "Ce qui inquiète Berlin, c'est tout ce que Berlin ne comprend pas. Ça fait beaucoup de choses."),
    SI(vac, [
      D("alexandra", "neutre", "Mon grand-père disait que Romen était le pays où les morts vont quand ils ont été justes."),
      D("gouverneur", "joie", "Votre grand-père avait le sens de la réclame, madame. On verra si les morts justes ont de bonnes armures."),
      D("licht", "joie", "Ils ont des chars ?"),
      D("vahl", "neutre", "Non, cadet. Ils ont des hommes qui se tiennent comme des chars. C'est presque plus impressionnant.")
    ]),
    D("gouverneur", "neutre", "Ils nous ont demandé cette rencontre. Eux. Pas nous. Ça fait deux ans qu'ils nous regardent par-dessus les montagnes. Aujourd'hui ils veulent voir de près. Moi aussi."),
    P("Il parle légèrement. Il conduit vite. Il a mis son plus bel uniforme, et la Mercedes a été lavée ce matin. Il veut leur plaire, ou leur faire peur. Avec lui, c'est souvent la même chose."),
    SORT("gouverneur"),
    ALLER("c8_romen")
  ]);

  LC.scene("c8_romen", { acte: 34, lieu: "frontiere-romen", nomLieu: "Le col de la frontière, face à la muraille blanche", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le col. D'un côté, le poste de la Colonie : béton, barbelés, un drapeau rouge et un projecteur. De l'autre, à deux cents mètres, une muraille de pierre blanche, lisse, sans une fissure. Des tours rondes coiffées de cuivre vert. Des bannières pourpres frappées d'un soleil d'or à huit branches. Une porte de bronze."),
    N("La porte s'ouvre sans un bruit."),
    ENTRE("romen", "neutre"),
    N("Ils sont douze. Ils sortent en deux colonnes parfaitement droites, et ils s'arrêtent tous au même pas, sans un ordre. Des chevaliers comme Adelheid n'en a jamais vu sur Argoos."),
    N("L'armure est rouge. Pas peinte : laquée, profonde, comme une carrosserie. Les plaques sont lisses, sculptées, sans un rivet apparent, ajustées si exactement qu'elles ne font aucun bruit quand les hommes bougent. Des filets d'or courent le long des arêtes. Les épaulières se superposent comme des écailles. Les heaumes sont fermés, en forme de goutte, avec une visière en T où brille, au fond, une lueur ambrée."),
    P("Médiéval. Et pas médiéval du tout. Si on me disait que ces armures ont été dessinées à Stuttgart par un ingénieur de chez Porsche, je le croirais. Il n'y a pas une soudure. Comment font-ils ça sans soudure ?"),
    SI(vac, [ENTRE("alexandra", "surprise"), N("Alexandra a cessé de respirer. Licht, à côté d'elle, a la bouche ouverte. Pour une fois, il ne pose aucune question."), SORT("alexandra")]),
    SORT("romen"),
    ENTRE("legat", "neutre"),
    N("Le treizième homme sort en dernier. Pas de heaume. Une barbe grise taillée carrée, des yeux gris, une couronne de laurier d'or sur des cheveux courts. Une cape blanche sur l'armure rouge, attachée par une fibule d'or à l'épaule gauche."),
    D("legat", "neutre", "Je suis Octave Severan, légat de la Marche orientale, par la volonté de l'Empereur. Je parle votre langue d'Argoos. Pas la vôtre, l'autre. Vous me pardonnerez."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "Excellence ! Ou Légat. Ou Monsieur. Je ne connais pas l'usage. Nous sommes nouveaux ici."),
    D("legat", "neutre", "Légat suffira. Vous êtes nouveaux, oui. Nous l'avons remarqué. Vous avez fait beaucoup de bruit en arrivant. Vous en faites encore."),
    D("gouverneur", "rire", "C'est le moteur. On s'y habitue."),
    D("legat", "neutre", "Nous ne cherchons pas à nous y habituer. Nous cherchons à savoir jusqu'où il porte."),
    N("Ils parlent une heure, debout, au milieu de la route, entre la borne de la Colonie et la muraille blanche. Le Gouverneur parle beaucoup, avec esprit. Il parle de chars, de pétrole, de Berlin, de la grandeur du Reich, du Leader. Il fanfaronne. C'est voulu."),
    ENTRE("vahl", "neutre"),
    N("Vahl parle peu, et précisément. Des bornes. Du col. D'un droit de passage pour les marchands de sel. Du prix de l'acier de Romen contre le pétrole de Trières. Il a les chiffres. Le Légat a les mêmes chiffres. Ils se sourient, très légèrement, comme deux comptables qui se reconnaissent."),
    D("legat", "neutre", "Germie a avalé Reyon. Vous avez avalé un duché. Ou un duché vous a avalés, ce n'est pas encore très clair vu d'ici. Romen ne fait pas de commentaire. Romen regarde."),
    D("legat", "neutre", "Romen a regardé passer quatre royaumes sur ce continent. Reyon était le cinquième. Nous étions là avant eux. Nous serons là après eux. Peut-être après vous."),
    D("gouverneur", "sourireCruel", "Peut-être. Ou peut-être que vos petits-enfants apprendront l'allemand. Les paris sont ouverts, Légat."),
    D("legat", "neutre", "À Romen, nous ne parions pas. Nous comptons."),
    N("Puis le Légat fait un signe. Deux chevaliers apportent un mannequin de bois, et posent dessus une cuirasse rouge, vide. Elle brille au soleil."),
    D("legat", "neutre", "On nous a dit que vos armes crachent du fer, et que ce fer traverse tout. On nous a aussi dit que nos armures arrêtent tout. Deux affirmations, une seule vérité. Je propose que nous la connaissions ensemble. Ça évitera de la découvrir un jour sur un champ de bataille."),
    D("gouverneur", "joie", "Stein. Vous êtes la meilleure tireuse de ce col. Faites-nous connaître la vérité."),
    P("Il me tend la scène comme on tend un verre. Ce que je tire, et comment, va décider de ce que Romen croira de nous pendant dix ans."),
    CHOIX([
      { t: "Le Luger, à quinze pas. Laisser l'armure gagner.", tag: "Le Luger", effets: { traits: { lucidite: 1 }, rel: { gouverneur: -1 }, drapeaux: { romenTest: "luger", romenEstime: true } }, suite: [
        A("neutre", "Le pistolet. À quinze pas. C'est l'arme que porteraient nos officiers face à vos chevaliers."),
        EFFET("tir"),
        N("La balle frappe la cuirasse au milieu du soleil d'or. Un bruit de cloche. La balle tombe dans la poussière, aplatie comme une pièce de monnaie. La laque rouge a une étoile pâle, à peine. Pas un trou."),
        N("Les douze chevaliers ne bougent pas. Mais quelque chose, dans leur immobilité, a changé. Ils sont fiers. Ça se voit à travers l'acier."),
        D("legat", "joie", "Voilà une vérité honnête. Merci, Leutnant."),
        D("gouverneur", "colereFroide", "Une vérité incomplète."),
        D("vahl", "neutre", "Une vérité qui nous coûte une balle et nous rapporte un voisin rassuré, Excellence. C'est un bon prix."),
        P("Le Gouverneur ne me le pardonnera pas tout de suite. Le Légat ne l'oubliera jamais. Les deux sont utiles.")
      ] },
      { t: "Le Mauser, à cent pas. Qu'ils sachent.", tag: "Le Mauser", effets: { colonie: 4, rel: { gouverneur: 2 }, drapeaux: { romenTest: "mauser", romenMefiance: true } }, suite: [
        A("neutre", "Le fusil. À cent pas. C'est celui que porteraient nos soldats."),
        EFFET("tir"),
        N("La balle traverse la cuirasse au milieu du soleil d'or, traverse le mannequin, et ressort dans le dos en arrachant un pétale de laque grand comme une main. Le mannequin vacille. La cuirasse pend de travers."),
        N("Les douze chevaliers ne bougent pas. Le Légat non plus. Il regarde le trou longtemps. Puis il regarde le fusil. Puis Adelheid."),
        D("legat", "severe", "Merci, Leutnant. Voilà une vérité complète."),
        D("gouverneur", "rire", "Complète, oui ! Ne vous inquiétez pas, Légat. On ne tire pas sur les amis."),
        D("legat", "neutre", "Je ne m'inquiète pas. Je compte."),
        P("Il va rentrer chez son empereur avec un trou dans une cuirasse et un nom dans la tête. Le mien. Dans dix ans, ils auront des plaques qui arrêtent un Mauser. Ils savent maintenant ce qu'il faut arrêter.")
      ] },
      { t: "Refuser poliment. « Une vérité de foire ne vaut rien entre voisins. »", tag: "Refuser", effets: { traits: { lucidite: 1, empathie: 0.5 }, rel: { gouverneur: -2 }, drapeaux: { romenTest: "refus", vahlApprouve: true } }, suite: [
        A("neutre", "Avec votre permission, Excellence, je refuse. Légat, une vérité de foire ne vaut rien entre voisins. Si nos armes et vos armures doivent un jour se rencontrer, nous l'apprendrons tous les deux. J'espère que ce sera le plus tard possible."),
        N("Un silence. Le Gouverneur la regarde. Son sourire ne bouge pas, mais ses yeux, si."),
        D("legat", "joie", "Voilà la réponse la plus intéressante de la journée. Votre Leutnant est diplomate, Gouverneur. C'est rare, chez les soldats."),
        D("gouverneur", "sourireCruel", "Elle est pleine de surprises. Je le découvre aussi."),
        D("vahl", "joie", "C'est ce qu'on appelle une politesse armée, Excellence. Très allemand, en fait. Très Bismarck."),
        P("Vahl me sourit par-dessus l'épaule du Gouverneur. Il a l'air d'un homme qui vient d'ajouter quelque chose à sa collection.")
      ] }
    ]),
    SI(vac, [
      ENTRE("alexandra", "neutre"),
      N("Avant de repartir, le Légat s'arrête devant Alexandra. Il la regarde comme on regarde une carte d'un pays qu'on connaît mal."),
      D("legat", "neutre", e => ducMort(e) ? "Vous êtes la duchesse de Vermillon. La duchesse aux Allemands, disent nos marchands." : "Vous êtes l'héritière de Vermillon. La petite duchesse aux Allemands, disent nos marchands."),
      D("alexandra", "determination", "Je suis la duchesse de mon peuple. Les Allemands sont mes invités."),
      D("legat", "joie", "Ah. Alors vos invités sont très bien armés. Faites attention à ne jamais oublier qui invite qui. Romen a vu des maisons dont les invités ont fini par garder les clés."),
      N("Il incline la tête vers elle. Un vrai salut, celui qu'on fait à une souveraine. Puis il se retourne et rentre derrière la porte de bronze. Les douze chevaliers le suivent, au même pas."),
      SI(e => (d(e).romLicht || 0) >= 1.5, [
        N("Licht a regardé toute la scène. Quand la porte se referme, il se penche vers Alexandra."),
        D("licht", "joie", "« Je suis la duchesse de mon peuple. » C'était… vous étiez… je n'ai pas de mot allemand pour ça."),
        D("alexandra", "joie", "Trouves-en un. Tu as tout le trajet du retour."),
        EFFETS({ fn: rom("romLicht", 0.5) })
      ]),
      SORT("alexandra")
    ]),
    SORT("legat"), SORT("vahl"), SORT("gouverneur"),
    ALLER("c8_bivouac")
  ]);

  LC.scene("c8_retour_romen", { acte: 34, lieu: "route-sud", nomLieu: "La route du retour, le soir", tenue: "colonie", garde: "aucune", presents: ["gouverneur:neutre"] }, [
    N("Le Gouverneur ne parle pas pendant la première heure de route. C'est la première fois qu'Adelheid l'entend se taire aussi longtemps. Il conduit moins vite."),
    D("gouverneur", "neutre", "Ils n'ont pas de chars. Pas de fusils. Pas de radio. Et ils m'ont regardé comme un paysan regarde un orage : quelque chose de bruyant, qui passera."),
    D("vahl", "neutre", "Ils ont huit siècles d'avance sur Argoos, Excellence. Et cinq siècles de retard sur nous. Ils le savent. Ils comptent combien de temps il leur faut pour rattraper les cinq siècles."),
    D("gouverneur", "neutre", "Combien ?"),
    D("vahl", "neutre", "Moins qu'on ne croit. Si le passage se ferme."),
    N("Le Gouverneur ne répond pas. Il accélère."),
    SI(e => d(e).romenTest === "mauser", [D("gouverneur", "joie", "Bien tiré, Stein, au fait. Le trou dans le soleil. Je le ferai peindre. Ce sera mon tableau préféré, avec le Leader en marquise.")]),
    SI(e => d(e).romenTest === "luger", [D("gouverneur", "neutre", "Le pistolet, Stein. Vous avez choisi le pistolet. Je sais pourquoi. Je ne suis pas sûr d'aimer savoir pourquoi.")]),
    SI(e => d(e).romenTest === "refus", [D("gouverneur", "neutre", "Vous m'avez dit non devant un étranger, Stein. Avec beaucoup de grâce. Je ne savais pas que vous en aviez. Ne recommencez pas. Pas devant moi. Devant Vahl, si vous voulez, il adore ça.")]),
    D("gouverneur", "neutre", "Rentrez au duché. Strategger a des demandes. Il en a toujours, mais celles-là, je les ai signées. Romen regarde. Germie regarde. Il est temps que la Colonie se voie, sur les routes de Vermillon."),
    SORT("gouverneur"),
    ALLER("c8_routes")
  ]);
})();
