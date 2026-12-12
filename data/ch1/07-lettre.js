/* Chapitre I — scènes 22 à 25 : la chambre fouillée, la lettre, la copie, la dernière nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const infos = e => ['horaires', 'rondes', 'puits', 'fraudeSoupconnee', 'secretReyon', 'offreReyon', 'chiffresHerrel', 'levierSenechal', 'rondeConnue', 'confidenceDuchesse'].filter(k => e.drapeaux[k]).length;

  LC.scene('c1_fouille', { acte: 6, titre: 'L\'attention d\'une lettre', lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Le soir du retour, elle remonte à sa chambre avec la poussière des chemins sur sa robe.'),
    N('Devant sa porte, elle s\'arrête.'),
    P('Le cheveu.'),
    P('Chaque matin, je coince un cheveu entre le battant et le chambranle, à hauteur de genou. Il n\'est plus là.'),
    N('Elle ouvre. Rien n\'a bougé. Le lit est fait. Les livres sont alignés. La plume est à sa place.'),
    P('Trop à sa place. La pointe était tournée vers la fenêtre. Elle est tournée vers la porte.'),
    P('Quelqu\'un est venu. Pendant trois jours, pendant que j\'étais sur les routes avec le Duc.'),
    SI(e => e.drapeaux.cache === 'dalle', [
      N('Elle se penche derrière le lit. La troisième dalle. La fine ligne de poussière qu\'elle avait laissée sur le joint est intacte.'),
      P('Ils n\'ont pas trouvé. Ils n\'ont même pas cherché là.'),
      EFFETS({ soupcons: -2 })
    ]),
    SI(e => e.drapeaux.cache === 'valise', [
      N('La valise est sous le lit. Les fermoirs sont fermés. Mais la poignée est tournée de l\'autre côté.'),
      P('Ils l\'ont ouverte. Ont-ils senti le poids du double fond ?'),
      SI(e => e.drapeaux.valiseFouillee,
        [P('C\'est la deuxième fois que quelqu\'un ouvre cette valise. Le capitaine sait déjà qu\'elle pèse trop lourd pour des robes.'), EFFETS({ soupcons: 8 })],
        [P('Une servante ne sait pas ce que pèse une valise de robes. Un capitaine, si.'), EFFETS({ soupcons: 3 })])
    ]),
    SI(e => e.drapeaux.cache === 'matelas', [
      N('Les draps ont été changés. Le matelas, retourné.'),
      P('Retourné.', 'colere'),
      N('Elle passe la main sous la couverture. La couture est intacte. Mais à l\'endroit où dort le métal, la toile est légèrement creusée.'),
      P('Une servante l\'a soulevé. Elle a senti quelque chose de dur. Elle a peut-être cru à une pierre, à un nœud de laine.'),
      P('Ou elle l\'a dit à quelqu\'un.'),
      EFFETS({ soupcons: 9 })
    ]),
    P('Le Duc a dit « de près ». Il ne mentait pas.'),
    CHOIX([
      { t: 'Ne rien changer. Faire comme si elle n\'avait rien vu.', effets: { soupcons: -2 }, suite: [
        N('Elle remet la plume dans le bon sens. Rien d\'autre.'),
        P('Une femme qui ne remarque rien n\'a rien à cacher. Qu\'ils continuent à fouiller. Ils trouveront de moins en moins.')
      ] },
      { t: 'Déplacer les armes ailleurs cette nuit.', si: e => e.drapeaux.cache !== 'dalle', effets: { soupcons: -3, drapeaux: { cache: 'dalle' } }, suite: [
        N('À minuit, elle descelle une dalle derrière le lit, à la pointe de la dague. Elle y glisse tout ce qui pourrait la pendre.'),
        P('J\'aurais dû le faire le premier soir.')
      ] },
      { t: 'Tendre un piège : un faux carnet, codé, en évidence.', tag: 'Lucidité', effets: { soupcons: 2, colonie: 2, drapeaux: { fauxCarnet: true } }, suite: [
        N('Elle prend un carnet vierge. Elle y écrit trois pages de fausses notes dans un code simple, facile à casser. Des horaires de prière. Des listes de plantes.'),
        N('Elle le glisse sous son oreiller, un coin dépassant à peine.'),
        P('Celui qui le prendra et le recopiera, je saurai qui il sert. Et ce qu\'il cherche.'),
        P('Et s\'ils le cassent, ils croiront avoir trouvé mon secret. On cesse de chercher quand on croit avoir trouvé.')
      ] }
    ]),
    ALLER('c1_lettre')
  ]);

  LC.scene('c1_lettre', { acte: 6, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Un soir tranquille. Dans le couloir, des pas étouffés se perdent vers les cuisines.'),
    N('Adelheid est assise au bord du lit étroit. Elle relit ses notes de la journée, les apprend, s\'apprête à les brûler.'),
    N('On frappe. Doucement. Deux petits coups.'),
    V('Alexandra', 'Mademoiselle Stein ?'),
    N('Elle ouvre. L\'enfant tient une enveloppe scellée à deux mains, comme une relique. Derrière elle, deux gardes aux visages rigides.'),
    ENTRE('alexandra', 'joie'),
    D('alexandra', 'joie', 'Père m\'a demandé de vous donner ceci. C\'est une lettre… de votre famille.'),
    N('Le papier a été ouvert, puis refermé avec soin. La cire n\'est pas tout à fait dans le même axe que le pli.'),
    P('Lue. Par le Duc. Bien sûr.'),
    P('Lue aussi par le QG, avant de partir. Ce papier a eu plus de lecteurs que la plupart des livres de ce château.'),
    A('neutre', 'Merci. Entrez donc.'),
    N('Alexandra franchit le seuil. Ses yeux font le tour de la chambre : le lit étroit, la table, la plume taillée avec précision. Pas un jouet, pas un coussin.'),
    D('alexandra', 'neutre', 'C\'est aussi vide que la salle d\'étude.'),
    N('Adelheid ne répond pas. Elle brise le sceau.'),
    EFFET('lettre'),
    N('Mon incroyable sœur,'),
    N('Les jours passent et je poursuis mon apprentissage à la même université que toi. Nos récoltes sont meilleures depuis que Père gère la ferme collective, grâce à toi.'),
    EFFET('lettre-fin'),
    LIEU('souvenir:ferme-collective'),
    P('La ferme collective. Les hangars neufs, le béton encore frais. Le château d\'eau qu\'on a monté en un printemps.'),
    P('Et Père au milieu, avec sa jambe de fer, qui compte les sacs comme s\'ils étaient à lui.'),
    N('Nous voyons de plus en plus le soleil. C\'est bon signe pour l\'avenir.'),
    P('Le soleil. On le regardait en face, à travers la poussière, comme une pièce de monnaie pâle. On pouvait le fixer sans cligner.'),
    P('S\'il brille assez pour qu\'il l\'écrive, c\'est qu\'il brille vraiment.'),
    LIEU('chambre'),
    EFFET('lettre'),
    N('J\'ai ajouté pour toi quelques croquis d\'oiseaux et de fleurs. Je les ai faits maladroitement, mais je me dis que cela t\'amusera.'),
    N('P.S. : Je compte rejoindre la Colonie après mes études. Ton frère qui t\'adore.'),
    P('Il veut venir ici.', 'surprise'),
    P('Il veut venir dans un monde où on n\'arrivera peut-être pas à tenir cinq ans. Parce que je suis là.'),
    N('Et pour la première fois, aux yeux d\'Alexandra, quelque chose passe sur les lèvres de sa préceptrice. Un sourire. Imperceptible. Vrai.'),
    EXPR('adel', 'joie'),
    D('alexandra', 'surprise', '…!'),
    N('Puis les yeux violets descendent dans les marges. Une fleur. Un oiseau. Un cercle. Des tiges allongées.'),
    EXPR('adel', 'neutre'),
    P('Fleur : horaires observés. Oiseau : lieux de passage. Cercle : eau, puits recensés. Tiges : routes non cartographiées.'),
    P('Enchaînés dans cet ordre : « Rapport ? »'),
    EFFET('lettre-fin'),
    P('Ce ne sont pas ses dessins. C\'est sa main, mais pas ses dessins. Quelqu\'un s\'est tenu derrière lui et lui a montré où les mettre.'),
    D('alexandra', 'neutre', 'Qui t\'a écrit ?'),
    P('« Te ». Elle me tutoie. Elle ne s\'en est même pas rendu compte.'),
    A('neutre', 'Mon petit frère.'),
    D('alexandra', 'surprise', 'Tu as un frère ? Mais… tu semblais toujours seule…'),
    A('neutre', 'Il a quinze ans.'),
    D('alexandra', 'joie', 'Et toi ? Tu as quel âge ?'),
    SI(e => e.drapeaux.ageRevele, [
      A('neutre', 'Tu le sais déjà. Toute la cour le sait. Dix-sept ans.'),
      D('alexandra', 'neutre', 'C\'est vrai. Maman l\'a répété au moins cent fois. Mais je voulais te l\'entendre dire.'),
      P('Elle voulait me l\'entendre dire. À moi. Pas à la cour.')
    ], [
      P('Vingt-deux, dit le dossier. Dix-sept, dit la vérité.'),
      P('Le Duc a vu mes résultats. Il ne me renverra pas pour un nombre. Peut-être.'),
      CHOIX([
        { t: '« Dix-sept. »', tag: 'Vérité', effets: e => e.drapeaux.ageDit === 22 ? { alexandra: 5, soupcons: 6, drapeaux: { ageRevele: true, ageMenti: true } } : { alexandra: 5, soupcons: 4, drapeaux: { ageRevele: true } }, suite: [
          A('neutre', 'Dix-sept.'),
          D('alexandra', 'surprise', 'Mais tu… tu sembles tellement plus grande !'),
          A('neutre', 'La discipline fait grandir plus vite que les années.'),
          SI(e => e.drapeaux.ageMenti, [P('J\'ai dit vingt-deux devant toute la cour. Elle le répétera. Ils sauront que j\'ai menti au moins une fois.')])
        ] },
        { t: '« Vingt-deux, petite duchesse. »', effets: { alexandra: -1, drapeaux: { ageDit: 22 } }, suite: [
          A('neutre', 'Vingt-deux, petite duchesse.'),
          D('alexandra', 'moue', 'Maman dit que tu en as moins.'),
          A('neutre', 'Ta mère dit beaucoup de choses.'),
          P('Elle ne me croit pas. Elle a les yeux de sa mère.')
        ] },
        { t: '« Devine. »', effets: { alexandra: 2 }, suite: [
          A('neutre', 'Devine.'),
          D('alexandra', 'joie', 'Euh… trente ?'),
          A('neutre', '…'),
          D('alexandra', 'rire', 'Vingt ? Dix-neuf ? Oh, tu fais une tête ! J\'ai bon ?'),
          A('neutre', 'Tu as perdu.'),
          P('Elle rit. Elle ne saura pas. Personne n\'en tirera rien.')
        ] }
      ])
    ]),
    N('Adelheid range la lettre à demi sous sa main. Elle prend une feuille neuve, trempe la plume.'),
    N('Cher petit frère,'),
    N('Ta lettre m\'a trouvée en bonne santé, et je suis heureuse de lire ton application. Garde ton ardeur au travail. L\'avenir appartient à ceux qui persévèrent.'),
    P('Et dans les marges, ce que le QG attend. Tout ce que j\'ai appris en deux mois.'),
    SI(e => infos(e) >= 5,
      [P('Les horaires, les rondes, l\'eau, les routes, les fraudes. J\'ai de quoi remplir chaque marge.')],
      [P('Je n\'ai pas grand-chose. Quelques chemins. Quelques noms. Le QG attendait plus.')]),
    N('Alexandra s\'approche, fascinée. Elle regarde les dessins naître au bout de la plume. Des volutes, des pétales, de petits caractères qui ressemblent à des ornements.'),
    D('alexandra', 'joie', 'Tu dessines autour des mots ? On dirait des décorations…'),
    A('neutre', 'C\'est une habitude de ma patrie. Une lettre doit plaire à l\'œil autant qu\'à l\'esprit.'),
    P('Les marges. Combien en mettre ? Le Duc lira cette lettre. Une servante la recopiera trait pour trait.'),
    CHOIX([
      { t: 'Tout : finances, villages, points d\'entrée, rondes, horaires, corruption.', effets: e => ({ colonie: 4 + infos(e) * 2, famille: 3, soupcons: 6, drapeaux: { rapport: 'complet' } }), suite: [
        N('Les marges se remplissent. Des kanjis cachés dans des feuilles de vigne, des chiffres dans les nervures. La position des villages non répertoriés. Les portes du château. Les heures des domestiques.'),
        N('La lettre ressemble à un manuscrit enluminé.'),
        P('Trop chargée. Si quelqu\'un ici a déjà vu une lettre de la Colonie, il remarquera que celle-ci a deux fois plus d\'ornements.'),
        P('Mais personne ici n\'a jamais vu de lettre de la Colonie.')
      ] },
      { t: 'L\'essentiel : ce qui compte vraiment, et rien de plus.', tag: 'Discipline', effets: e => ({ colonie: 2 + infos(e), famille: 2, soupcons: 1, drapeaux: { rapport: 'essentiel' } }), suite: [
        N('Elle choisit. Les rondes, les horaires, les finances. Le reste attendra la prochaine lettre.'),
        N('Les ornements restent sobres. Une fleur, un oiseau, une frise. Une lettre de jeune femme bien élevée.'),
        P('Le QG voudra plus. Il l\'aura. Lentement. Une agente pressée est une agente pendue.')
      ] },
      { t: 'Rien de compromettant. Des fleurs, juste des fleurs.', effets: { colonie: -12, famille: -10, soupcons: -4, drapeaux: { rapport: 'vide' } }, suite: [
        N('Elle dessine des fleurs. De vraies fleurs, qui ne veulent rien dire. Des oiseaux qui ne désignent aucun chemin.'),
        P('Pas encore. Pas tant qu\'ils lisent tout. Je suis trop près de la corde.'),
        P('Le QG ne le comprendra pas. Le QG ne comprend que les marges pleines.', 'triste'),
        P('Et mon frère, dans sa prochaine lettre, aura peut-être une écriture un peu moins droite.')
      ] }
    ]),
    N('Puis, en bas de page :'),
    N('J\'aurais un service à te demander : peux-tu m\'envoyer, avec ta prochaine lettre, un violon, un jeu d\'échecs, un gramophone avec ses disques, et mon paquet spécial. Et du chocolat, je te prie.'),
    D('alexandra', 'neutre', 'C\'est quoi, un gra-mo-phone ?'),
    A('neutre', 'Une boîte qui chante.'),
    D('alexandra', 'surprise', 'Une boîte qui… pour de vrai ?'),
    A('neutre', 'Tu verras.'),
    D('alexandra', 'neutre', 'Et le chocolat ?'),
    CHOIX([
      { t: '« Si tu travailles bien, tu y goûteras. »', effets: { alexandra: 3, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Quelque chose de très rare, chez nous. Si tu travailles bien, tu y goûteras.'),
        D('alexandra', 'joie', 'Je travaillerai très, très bien !'),
        P('Une récompense différée. La meilleure méthode que je connaisse.')
      ] },
      { t: '« C\'est pour moi. »', effets: { alexandra: -1 }, suite: [
        A('neutre', 'C\'est pour moi.'),
        D('alexandra', 'moue', '…Égoïste.'),
        P('Le seul luxe que je m\'autorise. Il vient de chez moi.')
      ] }
    ]),
    D('alexandra', 'neutre', 'Je peux lire ?'),
    N('Adelheid incline légèrement la feuille vers elle. Le texte, banal et retenu, n\'a rien de spécial.'),
    D('alexandra', 'neutre', 'Tu écris… comme si tu étais très polie avec lui.'),
    A('neutre', 'C\'est ainsi qu\'il faut écrire à sa famille. Poliment. Sobrement. Même quand on est heureux.'),
    N('Un craquement derrière la porte. Alexandra sursaute. La silhouette d\'une servante apparaît, un plateau à la main.'),
    ENTRE('servante', 'neutre'),
    N('Ses yeux glissent d\'abord sur la lettre. Puis seulement sur la préceptrice.'),
    D('servante', 'neutre', 'Dois-je apporter une autre chandelle, mademoiselle Stein ?'),
    SI(e => e.drapeaux.fauxCarnet, [P('C\'est elle. Le coin du carnet ne dépasse plus de l\'oreiller depuis hier. C\'est elle qui l\'a pris.')]),
    CHOIX([
      { t: '« Non. Refermez. »', effets: {}, suite: [
        A('neutre', 'Non. Refermez.'),
        N('La porte claque doucement.')
      ] },
      { t: '« Oui. Et restez un instant. Vous aimez les lettres ? »', tag: 'Lucidité', effets: { soupcons: -3, colonie: 1, drapeaux: { servanteDemasquee: true } }, suite: [
        A('neutre', 'Oui. Et restez un instant.'),
        N('La servante se fige. Elle pose le plateau, lentement.'),
        A('neutre', 'Vous regardiez ma lettre. Vous savez lire ?'),
        D('servante', 'neutre', 'Un… un peu, mademoiselle. Madame m\'a appris.'),
        A('neutre', 'Madame. La Duchesse ?'),
        D('servante', 'neutre', '…'),
        A('neutre', 'Dites-lui que mon écriture est soignée. Elle l\'appréciera.'),
        N('La servante blêmit. Elle sort presque en courant.'),
        P('La Duchesse a ses propres yeux, en plus de ceux du Duc. Je sais maintenant à quoi ils ressemblent.')
      ] }
    ]),
    SORT('servante'),
    N('Adelheid sèche l\'encre, plie la lettre, la glisse dans une enveloppe vierge. Ses traits redeviennent impassibles.'),
    A('neutre', 'Retiens ceci, petite duchesse : le sens des mots n\'est jamais unique. Un regard lucide, et multiple. Voilà ce qui importe en écriture.'),
    N('Alexandra hoche la tête, sans vraiment comprendre. Mais ses yeux brillent de fierté d\'avoir partagé ce moment.'),
    SORT('alexandra'),
    ALLER('c1_copie')
  ]);

  LC.scene('c1_copie', { acte: 6, lieu: 'appartements', nomLieu: 'Appartements ducaux', adel: false, garde: 'forte', presents: ['duc:neutre', 'duchesse:mepris', 'servante'] }, [
    N('Dans leurs appartements, le Duc et la Duchesse attendent en silence. On frappe.'),
    D('servante', 'neutre', 'Voilà, Monseigneur. La lettre de mademoiselle Stein… et la copie faite de ma main.'),
    N('Le Duc prend l\'original, le pèse dans sa paume. Puis il lit la copie. Ses yeux descendent, remontent, s\'arrêtent, reprennent.'),
    SI(e => e.drapeaux.rapport === 'complet', [
      D('duc', 'mefiance', 'Beaucoup d\'ornements, pour une lettre à un garçon de quinze ans.'),
      D('servante', 'neutre', 'C\'est ce que j\'ai pensé aussi, Monseigneur. J\'ai tout recopié, trait pour trait.'),
      D('duc', 'neutre', 'Gardez la copie. Je veux toutes les copies, désormais, dans ce coffre.'),
      EFFETS({ soupcons: 3 })
    ], [
      D('servante', 'neutre', 'Rien d\'inconvenant. Une écriture sobre, des formules polies.')
    ]),
    SI(e => e.drapeaux.ageRevele && !e.drapeaux.ageDit, [
      D('servante', 'neutre', 'Mais… en parlant avec la jeune duchesse, elle a confié son âge. Dix-sept ans.'),
      D('duchesse', 'colere', 'Dix-sept ans seulement, et déjà logée si près de notre enfant. Cette femme est une losengière. Il faut s\'en défaire sans attendre !')
    ]),
    SI(e => e.drapeaux.ageMenti, [
      D('servante', 'neutre', 'Et… elle a dit dix-sept ans à la petite. Pas vingt-deux, comme au banquet.'),
      D('duchesse', 'colere', 'Elle a menti devant toute la cour ! Tu l\'entends, Claude ? Elle nous a menti en face !'),
      D('duc', 'neutre', 'Elle a menti à la cour. Elle a dit la vérité à notre fille. Je ne sais pas si ça me rassure ou si ça m\'inquiète.')
    ]),
    SI(e => e.drapeaux.servanteDemasquee, [
      D('servante', 'peur', 'Madame… elle sait. Elle m\'a demandé si c\'était vous qui m\'aviez appris à lire.'),
      D('duchesse', 'peur', '…'),
      D('duc', 'surprise', 'Toi aussi, tu la fais surveiller ?')
    ]),
    D('duc', 'neutre', 'C\'est suspect, oui. Mais ce n\'est pas un crime.'),
    SI(e => e.drapeaux.fraudeExposee || e.drapeaux.fraudePrivee, [
      D('duc', 'neutre', 'Elle a trouvé en un après-midi ce que mes clercs cachent depuis des années. Grâce à notre fille. À neuf ans.')
    ]),
    D('duc', 'neutre', 'Qu\'on renforce la surveillance. Chaque mot vérifié, chaque geste rapporté. Mais sa compétence est réelle.'),
    D('duchesse', 'mepris', 'Utile… mais étrangère.'),
    D('duc', 'neutre', 'Justement. C\'est pour ça que je l\'ai choisie. Nos voisins se pressent autour d\'Alexandra comme des chiens galeux flairant la clé de mon château.'),
    SI(e => e.rel.duc >= 4, [
      D('duc', 'joie', 'Celle-là ne doit rien à personne ici. Je n\'ai pas de regrets. J\'ai fait le bon choix.')
    ], [
      D('duc', 'fatigue', '…J\'espère avoir fait le bon choix.')
    ]),
    ALLER('c1_fin')
  ]);

  LC.scene('c1_fin', { acte: 6, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Il est tard. La bougie a fondu jusqu\'à la moitié.'),
    N('Adelheid est à la fenêtre. Dehors, la lune, pleine et nette. En bas, les lueurs des fermes, une à une, s\'éteignent.'),
    P('Soixantième jour.'),
    SI(e => e.jauges.alexandra >= 36,
      [P('L\'enfant me tutoie. Elle m\'attend devant la porte chaque matin. Elle a pris ma main dans la cour, et je ne l\'ai pas retirée.'), P('Objectif atteint. C\'est ce que j\'écrirai.')],
      [SI(e => e.jauges.alexandra >= 25,
        [P('L\'enfant m\'écoute. Elle me cherche des yeux quand elle a fini un calcul. Elle ne sait pas encore si elle m\'aime ou si elle me craint.'), P('Les deux, sans doute. C\'est ce qu\'il faut.')],
        [P('L\'enfant obéit. Elle ne m\'aime pas. Elle ne me déteste pas. Elle attend de voir.'), P('C\'est trop peu. Le Duc la gardera auprès de moi tant que les résultats viendront. Pas un jour de plus.')])]),
    SI(e => e.rel.senechal <= -3, [P('Le sénéchal me hait. Il attendra son heure. Les hommes comme lui attendent toujours.')]),
    SI(e => e.drapeaux.eruditEnnemi || e.drapeaux.eruditMenace, [P('Aubrac est reparti à Reyon. Il parlera de moi à son roi. Un roi qui se souvient d\'une préceptrice, c\'est un roi de trop.')]),
    SI(e => e.drapeaux.duelGagne, [P('Le capitaine me salue dans les couloirs, maintenant. Comme un égal. Il me surveille comme un égal, aussi.')]),
    SI(e => e.drapeaux.rapport === 'vide', [P('Le QG n\'aura rien eu. La prochaine lettre de mon frère me dira ce que ça leur a coûté.', 'triste')]),
    P('Mon frère veut venir ici.'),
    P('Il marchera peut-être un jour dans cette vallée. Il verra le vert. Il verra la lune.'),
    P('Et il me demandera ce que j\'ai fait pour qu\'elle soit à nous.'),
    N('On frappe. Deux petits coups.'),
    V('Alexandra', 'Mademoiselle Stein ? Tu dors ?'),
    V('La nourrice', 'Alexandra ! Au lit, tout de suite !'),
    V('Alexandra', 'Juste bonne nuit ! Bonne nuit, mademoiselle Stein !'),
    N('Des petits pas qui s\'enfuient. Une porte, plus loin. Le silence.'),
    CHOIX([
      { t: 'Murmurer « Bonne nuit » à la porte fermée.', effets: { traits: { empathie: 1 } }, suite: [
        A('neutre', '…Bonne nuit, petite duchesse.'),
        N('Personne ne l\'entend. C\'est peut-être pour ça qu\'elle l\'a dit.')
      ] },
      { t: 'Ne rien dire. Souffler la bougie.', effets: { traits: { discipline: 1 } }, suite: [
        N('Elle souffle la bougie. Le noir tombe sur la chambre.'),
        P('Une stratégie. Rien d\'autre.')
      ] }
    ]),
    N('Au-dehors, la lune continue sa course au-dessus de Vermillon.'),
    N('Elle ne sait pas encore que dans quelques jours, le ciel de la vallée sera rouge.'),
    FIN('c2_alerte')
  ]);

  LC.bilans = LC.bilans || {};
  LC.bilans[1] = function (e) {
    const j = e.jauges, t = e.traits, l = [];
    l.push(j.alexandra >= 36 ? 'Alexandra s\'est attachée à toi. Elle te tutoie, elle t\'attend chaque matin.'
      : j.alexandra >= 25 ? 'Alexandra t\'écoute, partagée entre la crainte et la curiosité.'
        : 'Alexandra t\'obéit, sans plus. Le lien est fragile.');
    const depart = { discipline: 2, lucidite: 2, empathie: 10 };
    const fort = Object.keys(t).sort((a, b) => (t[b] - depart[b]) - (t[a] - depart[a]))[0];
    l.push({ discipline: 'Elle se tient droite, elle recommence sans se plaindre. Tu lui as appris la discipline.', lucidite: 'Elle écoute les petits mots, elle vérifie les comptes. Tu lui as appris à voir.', empathie: 'Elle regarde les enfants pieds nus et pose des questions. Elle a gardé son cœur, malgré toi ou grâce à toi.' }[fort]);
    l.push(j.colonie >= 60 ? 'Le QG est satisfait. Ton nom remonte la liste.' : j.colonie >= 45 ? 'Le QG attend davantage.' : 'Le QG doute de toi. Ta famille le sentira.');
    l.push(j.soupcons >= 70 ? 'La cour te surveille de très près. Un faux pas, et tout s\'effondre.' : j.soupcons >= 45 ? 'Le Duc te fait surveiller. Il te prend au sérieux.' : 'On te croit ce que tu prétends être. Pour l\'instant.');
    const ennemis = [];
    if (e.rel.senechal <= -3) ennemis.push('le sénéchal');
    if (e.drapeaux.eruditEnnemi || e.drapeaux.eruditMenace) ennemis.push('maître Aubrac de Reyon');
    if (e.rel.duchesse <= -3) ennemis.push('la Duchesse');
    if (ennemis.length) l.push('Tu t\'es fait des ennemis : ' + ennemis.join(', ') + '.');
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    return l;
  };
})();
