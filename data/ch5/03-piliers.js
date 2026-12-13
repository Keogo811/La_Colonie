/* Chapitre V — Acte 22, réalité introspective : la crise d'Adelheid, les trois piliers. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel } = LC.c5;
  const garantie = e => d(e).garantie || "aucune";

  LC.scene("c5_piliers", { acte: 22, titre: "Réalité introspective", lieu: "chambre", nomLieu: "Chambre de la préceptrice", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Après la négociation, elle ne parle à personne. Ni au Duc, ni à Alexandra."),
    SI(e => garantie(e) === "alexandra", [P("Une suggestion à Karl. Une seule. Et j'ai remis en cause ma formation, mes certitudes, mes priorités.")]),
    SI(e => garantie(e) === "duche", [P("J'ai défendu le Duc. Contre Karl. Contre ma mission. Pour que la petite arrête de pleurer.")]),
    SI(e => garantie(e) === "aucune", [P("Je n'ai rien fait. Rien. Et pourtant tout tremble. Elle m'a regardée, et j'ai senti mes mains vouloir bouger toutes seules.")]),
    N("Au retour, elle demande qu'on ne la dérange pas. Ni repas, ni sollicitations. Karl se charge avec plaisir de préparer la suite."),
    N("Elle n'arrive plus à réfléchir. La logique, cette discipline de fer qui l'a toujours guidée, se dérobe sous ses pas."),
    P("Je ne sais qu'une chose : je panique."),
    N("Elle se barricade dans sa chambre. Ses pas résonnent lourdement sur les dalles. Elle ignore les passants. Elle ignore Alexandra, qui l'attendait au pied de l'escalier et qui voulait lui parler."),
    P("Alexandra, cette merd… Non. Pas maintenant."),
    N("Elle retire un à un ses vêtements, devenus trop lourds sur son corps. La chaleur, le froid, la fatigue, le dégoût, tout se mélange."),
    CHOIX([
      { t: "Le chocolat du tiroir. Tout. Combler chaque désir immédiat pour ne pas sombrer.", tag: "Combler", effets: { traits: {} }, suite: [
        N("Elle ouvre un tiroir, prend une tablette de chocolat précieusement conservée, et l'engloutit par grosses bouchées."),
        P("Combler tous mes désirs immédiats. Pour ne pas sombrer. Tout le contraire de ce que j'apprends à Alexandra."),
        N("Ses membres se tordent sur le lit, à la recherche d'un manque abstrait. Elle ferme les yeux.")
      ] },
      { t: "Les exercices du centre. Pompes, gainage, jusqu'à ce que le corps fasse taire la tête.", tag: "Épuiser", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle se met au sol. Pompes. Gainage. Encore. Elle compte à voix haute, en allemand, comme au centre. Deux cents. Trois cents. Les bras lâchent."),
        N("Elle reste sur la pierre froide, le front contre le sol, haletante."),
        P("Le corps s'est tu. La tête, non.")
      ] },
      { t: "Écrire à Lili. N'importe quoi. Juste pour tenir une plume.", tag: "Écrire", effets: { famille: 3, soupcons: 1 }, suite: [
        N("Elle prend une feuille. Elle écrit « Mon petit Lili », puis rien. Elle reste longtemps la plume levée. Une goutte d'encre tombe sur le papier."),
        N("Elle écrit enfin trois lignes sur le temps qu'il fait, et sur les pommes du verger, qui sont petites cette année. Elle ne l'enverra pas. Elle la plie quand même, et la garde contre elle."),
        P("Lili. Je n'ai plus écrit ce nom depuis des années.")
      ] }
    ]),
    N("Puis, enfin, une pensée arrête la panique. Simple. Fondamentale."),
    P("Ma famille. Mon père. Mon petit frère."),
    N("L'idée la calme. Puis l'effraie aussitôt. La menace de Karl revient."),
    P("« Vous et votre famille porterez le châtiment. » Moi, oui. J'accepterais. Mais eux ? Aimants, innocents ?"),
    LIEU("souvenir:village-gris"),
    N("La petite maison près de Hambourg. Père, fatigué de sa journée aux champs, assis près du feu, qui raconte ses batailles en lui caressant la tête. Jamais les détails sanglants. L'esprit de camaraderie. Le sentiment de servir quelque chose de plus grand que soi. D'avoir compris trop tard la valeur de la vie."),
    V("Père", "Ma fille, la patrie nous donne un toit, de la nourriture, un avenir. En échange, nous lui devons beaucoup. Mais notre bonheur est lié au malheur des autres. Ne l'oublie jamais."),
    N("Et Lili. Ses dessins maladroits glissés dans les lettres. Ses yeux qui s'illuminaient quand elle rentrait à la maison, quand elle jouait avec lui."),
    V("Lili, six ans", "Quand je serai grand, je veux être comme toi, Adelheid."),
    P("Jamais un conflit. Jamais une dispute. Un amour sans condition. J'aurais dû le leur rendre plus souvent."),
    LIEU("chambre"),
    EFFETS({ famille: 2 }),
    P("Premier pilier : ma famille. Prioritaire. À protéger. Chaque décision doit aller dans le sens de leur sécurité."),
    P("Puis le Reich. Ma patrie. En ai-je peur ? Est-ce que je l'aime encore ?"),
    CHOIX([
      { t: "« Oui. Je m'y reconnais. Mon enfance, ma culture, mes camarades. Ma loyauté est intacte. »", tag: "Loyauté", effets: { colonie: 3, drapeaux: { piliersPatrie: "intacte" } }, suite: [
        P("Oui, je l'aime. Je m'y reconnais. Un ordre social, une discipline, la vision d'un monde meilleur bâti par la force et la raison. L'idée de trahir tout cela me répugne."),
        P("Deuxième pilier. Cette conclusion me rassure plus que je ne l'aurais cru.")
      ] },
      { t: "« Je l'aime. Je ne suis plus sûre qu'elle m'aime. »", tag: "Doute", effets: { colonie: 1, traits: { lucidite: 2 }, drapeaux: { piliersPatrie: "doute", doutePatrie: true } }, suite: [
        P("Je l'aime. Je m'y reconnais, je ne trahirai pas. Mais Karl a parlé de ma famille comme on parle d'un levier. Et il avait le droit de le faire. Le Gouverneur lui en a donné le droit."),
        P("Une patrie qui tient ses enfants par leurs pères. Je l'ai toujours su. Je ne l'avais jamais senti."),
        P("Deuxième pilier. Il tient. Il y a une fissure dedans. Je la regarderai plus tard.")
      ] },
      { t: "« Plus que jamais. C'est elle qui me tient debout. »", tag: "Ferveur", effets: { colonie: 4, traits: { discipline: 1 }, drapeaux: { piliersPatrie: "ferveur" } }, suite: [
        P("Plus que jamais. Sans elle, je ne serais qu'une fille de paysan près de Hambourg. C'est elle qui m'a donné l'université, le centre, une raison. C'est elle qui me tient debout ce soir."),
        P("Deuxième pilier. Le plus solide.")
      ] }
    ]),
    P("Le monde médiéval ? C'est rapide, presque comique. Aucun attachement. Un certain dédain, même. Qu'ils s'entretuent dans leurs guerres stupides, qu'ils croupissent dans leur ignorance."),
    P("Le duché ? Rien. Un lieu. Celui de ma mission."),
    P("Karl ? Neutre. Ni colère ni rancœur. Un camarade, un supérieur efficace. Sans finesse. J'envie son absence de doute."),
    P("Le Duc ? Une cible à manipuler. Que j'ai fini par défendre contre ma propre mission. Quelle honte. Ce qui s'est passé au gisement n'était pas pour lui."),
    P("Et finalement… Alexandra."),
    N("La première émotion est la colère. Elle est la cause de cette instabilité. Le risque qui pèse sur sa famille."),
    N("Puis la tristesse. Son visage, sa détresse face aux menaces de Karl. Ses grands yeux verts qui la fixaient avec cette confiance absolue, cette foi qui l'a toujours flattée et troublée à la fois."),
    N("De l'empathie surgit. Ce n'est pas normal. Pas prévu, pas calculé. Ce genre d'émotion doit être bloqué. Elle reconnaît l'anomalie. Il faut la supprimer, tout de suite."),
    N("Respiration contrôlée. Visualisation de l'objectif. Rappel des priorités supérieures. Les techniques de l'académie. Plusieurs minutes. Des heures, peut-être."),
    N("Rien. La compassion est toujours là. Elle ne peut pas l'arracher."),
    P("Cette faiblesse est la mienne, maintenant."),
    N("Elle repense au temps passé avec Alexandra. Les leçons. Les gamineries dans les jardins, ces dernières années. Sa recherche constante d'attention."),
    V("Alexandra", e => Appel(e) + ", regarde ! J'ai réussi le calcul !"),
    V("Alexandra", e => Appel(e) + ", raconte-moi encore ton pays !"),
    V("Alexandra", e => Appel(e) + ", est-ce que tu m'aimes bien ?"),
    P("Cette question, elle me l'a posée il y a des mois. J'ai éludé, comme toujours. Mais la réponse est là, dans ma poitrine. Douloureuse. Indéniable."),
    P("Je me suis attachée à la petite duchesse. Mon troisième pilier."),
    EFFETS({ traits: { empathie: 2 }, drapeaux: { troisiemePilier: true } }),
    P("Le problème, maintenant : les piliers ne vont pas ensemble. La Colonie et ma famille, contre Alexandra. Aider l'un, c'est nuire à l'autre."),
    P("Si j'échoue, ma famille paie. Si je réussis pleinement, Alexandra devient un instrument de domination."),
    P("La Colonie est inflexible. Mes supérieurs ne connaissent ni la pitié ni le compromis désavantageux. Comment aligner les deux ?"),
    CHOIX([
      { t: "La transformer. Faire d'elle une complice, une prédatrice. De gré ou de force.", tag: "Complice", effets: { colonie: 4, traits: { discipline: 1 }, drapeaux: { voie: "complice" } }, suite: [
        P("Alexandra doit s'aligner sur la Colonie. De gré ou de force."),
        P("Si je l'aime vraiment, si je veux la sauver, je dois en faire une parfaite coloniale. Non pas une victime : une complice. Non pas une proie : une prédatrice. C'est le seul moyen de la garder vivante dans le monde qui vient."),
        P("Mes excuses, Alexandra. Je vais devoir détruire celle que tu es pour sauver celle que tu pourrais devenir.")
      ] },
      { t: "Tout lui dire. Lui montrer le monde qui vient, et la laisser choisir sa place dedans.", tag: "Vérité", effets: { traits: { lucidite: 1, empathie: 1 }, drapeaux: { voie: "verite" } }, suite: [
        P("Je ne peux pas la changer contre elle. Elle lit mon visage. Elle verrait le dressage avant que je commence."),
        P("Alors je vais lui dire. Tout. Le monde qui vient, ce que nous sommes, ce qui arrive à ceux qui résistent. Et la laisser choisir. Elle choisira de survivre. Elle est intelligente. Je l'ai faite intelligente."),
        P("Si elle choisit mal… Non. Elle ne choisira pas mal.")
      ] },
      { t: "La garder dans l'ignorance. La protéger sans qu'elle le sache.", tag: "Silence", effets: { colonie: 1, drapeaux: { voie: "ignorance" } }, suite: [
        P("Elle n'a pas besoin de savoir. Ce qu'on ignore, on ne peut pas le trahir, ni le crier, ni le porter."),
        P("Je la protégerai dans son dos. Je ferai ce qu'il faut pour qu'elle soit utile au Gouverneur sans le savoir. Elle croira choisir. Je choisirai pour elle."),
        P("C'est ce qu'on fait pour les enfants. Elle a quatorze ans.")
      ] }
    ]),
    P("La décision est prise. Mes priorités sont alignées. La mission peut reprendre."),
    ALLER("c5_nuit")
  ]);
})();
