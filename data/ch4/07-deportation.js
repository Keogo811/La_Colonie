/* Chapitre IV — Acte 18, la méthode la plus efficace que je connaisse. L'émissaire, la marche, le village, la colonne de nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, blessee, lotharLa, appel, Appel } = LC.c4;

  LC.scene("c4_emissaire", { acte: 18, titre: "La méthode la plus efficace que je connaisse", lieu: "salle-conseil", nomLieu: "La salle du conseil", garde: "forte", presents: ["duc:inquiet", "capitaine:mefiance", "karl:neutre", "emissaire:fatigue"] }, [
    N("L'émissaire envoyé chez les Targaiens revient au bout de dix jours, encore couvert de la poussière du sud."),
    D("emissaire", "fatigue", "Les négociations se sont déroulées sans incident, monseigneur. Ils acceptent notre proposition. Mais ils posent une condition."),
    D("emissaire", "inquiet", "Ils n'enverront leurs hommes contre nos bandits qu'une fois les terres promises vidées de leurs habitants. Pas avant."),
    D("karl", "exaspere", "Et ?"),
    D("emissaire", "inquiet", "Ils nous donnent trois jours, monseigneur. Passé ce délai, ils considéreront que c'était une ruse, et ils reprendront leurs raids."),
    D("karl", "neutre", "Très bien. Qu'attendez-vous ? Dégagez ces gens vers les autres villages. Allez, hop, hop, hop !"),
    D("capitaine", "severe", "Il faut envoyer des chevaliers pour maintenir l'ordre. Et ils sont tous affectés à la défense du château."),
    N("Karl lève l'œil au ciel."),
    D("karl", "exaspere", "Il faut vraiment tout faire soi-même, ici. Mettez à ma disposition une vingtaine de vos hommes. Stein. Et pourquoi pas l'héritière, qu'elle apprenne directement sur le terrain. Je vais régler cette stupidité en moins de deux."),
    D("duc", "colere", "Vous n'allez pas emmener ma fille là-bas avec si peu de protection, Karl !"),
    D("karl", "mepris", "Arrêtez de la chouchouter. Elle a la tête sur les épaules. Ce sera ça, ou mon refus de m'occuper de la déportation."),
    N("Le mot résonne étrangement dans la salle. Personne ici ne le connaît."),
    SI(e => d(e).karlMarteau, [P("Le marteau frappe. Ils vont se tourner vers la main.")]),
    CHOIX([
      { t: "Soutenir Karl. « Elle doit voir ce que coûte une décision, monseigneur. »", tag: "Fermeté", effets: { colonie: 3, rel: { karl: 1, duc: -1 }, traits: { discipline: 1 } }, suite: [
        A("neutre", "Monseigneur, l'Oberleutnant a raison sur le fond. Elle a voté au conseil en hochant la tête. Elle doit voir ce que coûte un hochement de tête."),
        D("duc", "colere", "Vous aussi, mademoiselle Stein ?"),
        A("neutre", "Je serai à côté d'elle. À chaque pas."),
        N("Le Duc cherche du regard un soutien autour de la table. Il n'en trouve pas.")
      ] },
      { t: "S'y opposer. « Pas l'héritière. Pas pour ça. »", tag: "Protection", effets: { colonie: -2, rel: { karl: -2, duc: 2 }, alexandra: 1, drapeaux: { opposeeKarl: true } }, suite: [
        A("neutre", "Pas l'héritière, Oberleutnant. Pas pour ça. Elle a quatorze ans."),
        D("karl", "colereFroide", "Stein."),
        N("Juste son nom. Dans sa bouche, ça sonne comme un ordre de garde-à-vous."),
        D("karl", "neutre", "Alors pas de déportation. Et dans trois jours, les Targaiens brûleront le sud. Expliquez-le au Duc. Moi, je vais déjeuner."),
        N("Le Duc respire mieux. Il regarde la préceptrice avec reconnaissance. C'est alors qu'Alexandra se lève."),
        ENTRE("alexandra", "determination"),
        D("alexandra", "determination", "J'irai."),
        D("duc", "surprise", "Sophie…"),
        D("alexandra", "determination", "Ce sont nos gens, papa. C'est notre décision. Je ne vais pas la regarder depuis une fenêtre."),
        P("Elle me désobéit pour aller au pire endroit possible. Et elle a raison. Je lui ai appris à avoir raison comme ça."),
        SORT("alexandra")
      ] },
      { t: "Négocier. « Elle viendra. Avec une garde à elle, choisie par le capitaine. »", tag: "Compromis", effets: e => lotharLa(e) ? { rel: { capitaine: 2, duc: 1 }, drapeaux: { gardeAlex: true, lotharVient: true } } : { rel: { capitaine: 2, duc: 1 }, drapeaux: { gardeAlex: true } }, suite: [
        A("neutre", "Elle viendra. Mais avec une garde à elle. Deux hommes choisis par le capitaine, qui ne répondent qu'à lui. Et à elle."),
        D("capitaine", "surprise", "…Deux hommes. Oui. Je peux trouver deux hommes."),
        SI(lotharLa, [D("capitaine", "neutre", "Le petit Lothar. Il connaît l'héritière. Et un autre, plus vieux, qui a de la barbe et pas d'imagination.")]),
        D("karl", "exaspere", "Une nourrice en armure. Faites. Tant qu'ils marchent vite."),
        N("Le Duc hoche la tête. Il n'est pas rassuré. Mais il a eu quelque chose, et c'est plus qu'il n'espérait.")
      ] }
    ]),
    D("duc", "colere", "S'il arrive quoi que ce soit à Ale…"),
    D("karl", "exaspere", "Oui, oui, Duc. Je la protégerai personnellement. Vingt chevaliers ne feraient pas mieux le travail que moi seul."),
    N("L'irritation des chevaliers présents est palpable."),
    ALLER("c4_marche")
  ]);

  LC.scene("c4_marche", { acte: 18, lieu: "route-sud", nomLieu: "La route du sud", tenue: "colonie", garde: "faible", presents: ["alexandra:neutre"] }, [
    N("Sur le chemin des villages du sud, la petite troupe avance sous un soleil de plomb. Il fait trop chaud pour l'automne. Il fait trop chaud depuis trois ans."),
    N("Adelheid porte pour la première fois l'uniforme noir de la Colonie. Il ne laisse aucune ambiguïté sur le monde auquel elle appartient."),
    N("L'étoffe sombre absorbe la chaleur. Elle supporte l'inconfort sans un mot. La tenue est plus souple que sa robe de préceptrice. Elle avait oublié."),
    D("alexandra", "surprise", e => "Tu ressembles vraiment à une soldate, maintenant, " + appel(e) + ". C'est… impressionnant. Mais un peu effrayant."),
    SI(lotharLa, [SI(e => d(e).lotharVient, [
      ENTRE("lothar", "neutre"),
      N("Lothar marche juste derrière l'héritière, la main sur le pommeau. Il regarde l'uniforme noir de la préceptrice, longtemps. Il a déjà vu une arme étrangère tonner dans une forêt. Il range ça avec le reste."),
      SORT("lothar")
    ])]),
    ENTRE("karl", "neutre"),
    N("Karl, qui mène la colonne à pied, se retourne."),
    D("karl", "colereFroide", "Non ! Stein et l'héritière, vous marcherez comme des fantassins. Ça vous fera les pieds. Stein, vous montrez l'exemple à la petite. Je refuse tout refus."),
    CHOIX([
      { t: "Claquer les talons. « Jawohl, Oberleutnant. » Montrer l'exemple.", tag: "Discipline", effets: { rel: { karl: 1 }, traits: { discipline: 2 }, colonie: 1 }, suite: [
        N("Adelheid claque des bottes dans un salut impeccable."),
        A("neutre", "Petite duchesse, le chemin sera rude. Prenez sur vous. Ce sera une expérience enrichissante."),
        D("alexandra", "moue", "Si tu le dis. Mais mes pieds commencent déjà à me faire mal."),
        A("neutre", "La discipline forge le caractère. Dans ma patrie, même les enfants de l'élite marchent."),
        D("karl", "joie", "Excellemment dit, camarade Stein ! Vous verrez, petite, on va faire de vous un homme ! Hmm… une femme, plutôt, je suppose.")
      ] },
      { t: "« Oberleutnant, l'héritière en robe et en souliers de cour ? Un cheval, au moins pour elle. »", tag: "Objection", effets: e => e.rel.karl >= 2 ? { rel: { karl: -1 }, alexandra: 2 } : { rel: { karl: -2 }, alexandra: 2, colonie: -2 }, suite: [
        A("neutre", "Oberleutnant, l'héritière est en souliers de cour. Un cheval pour elle, au moins jusqu'au premier village."),
        SI(e => e.rel.karl >= 2, [
          D("karl", "exaspere", "…Jusqu'au premier village. Ensuite elle marche. Et vous, Stein, vous marchez tout le temps."),
          N("Alexandra monte sur le cheval d'un chevalier. Elle regarde sa préceptrice marcher dans la poussière, en noir, à côté de l'étrier.")
        ], [
          D("karl", "colereFroide", "J'ai dit que je refusais tout refus. Vous connaissez l'allemand, Stein ? Ou vous l'avez oublié aussi ?"),
          N("Alexandra marche. Ses souliers de cour sont en lambeaux avant midi. Elle ne dit pas un mot. Elle regarde Karl, de temps en temps, avec une expression qu'Adelheid ne lui connaissait pas.")
        ])
      ] },
      { t: "Ne rien dire. Marcher.", tag: "Silence", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle marche. Alexandra marche à côté d'elle. Au bout d'une heure, la jeune fille boite. Au bout de deux, elle a cessé de boiter : elle a enlevé ses souliers et marche pieds nus dans la poussière chaude, comme une paysanne."),
        D("karl", "joie", "Ha ! Elle apprend. Stein, cette fille apprend plus vite que mes recrues.")
      ] }
    ]),
    N("Après une heure de marche, Alexandra s'adresse à Ludovic, qui ferme la colonne."),
    ENTRE("ludovic", "neutre"),
    D("alexandra", "neutre", "Ludovic, comment êtes-vous devenu l'aide de Karl ? Vous ne ressemblez pas à Karl. Ni à Adelheid."),
    N("L'homme jette un coup d'œil prudent vers Karl, puis vers Adelheid."),
    D("ludovic", "mefiance", "C'est… une longue histoire, jeune duchesse."),
    D("alexandra", "joie", "Nous avons le temps."),
    D("ludovic", "triste", "Mon village s'appelait Bois-Vert. Un endroit paisible, dans la principauté de Valdris, à l'est du continent. Des fermiers, des artisans. Des gens simples."),
    D("alexandra", "neutre", "Que s'est-il passé ?"),
    D("ludovic", "triste", "Les bandits. Ils ont attaqué le village, tué la moitié des habitants, brûlé nos maisons. Notre seigneur n'a rien fait. Trop occupé par ses propres affaires."),
    D("karl", "neutre", "Continue, Ludovic. Raconte la suite."),
    D("ludovic", "neutre", "C'est là qu'ils sont arrivés. Les soldats de la Colonie. En noir et gris, comme mademoiselle Stein maintenant. Ils ont chassé les bandits en quelques heures. Nous étions… reconnaissants."),
    D("alexandra", "neutre", "Et ensuite ?"),
    D("ludovic", "inquiet", "Ils nous ont dit qu'ils nous protégeraient. Que nous étions sous leur protection, désormais. Le prince de Valdris n'était pas d'accord. Il a envoyé ses troupes."),
    CHOIX([
      { t: "Glisser, d'une voix neutre : « Une erreur tactique de sa part. »", tag: "Froideur", effets: { colonie: 2, alexandra: -2, rel: { karl: 1 } }, suite: [
        A("neutre", "Une erreur tactique de sa part."),
        D("alexandra", "surprise", "…Que s'est-il passé, avec le prince ?"),
        D("ludovic", "neutre", "Sa principauté a été… rasée. Libérée, disent-ils. Les soldats de la Colonie sont très… efficaces."),
        D("karl", "rireMoqueur", "Valdris avait des idées de grandeur. Nous l'avons aidé à redescendre sur terre.")
      ] },
      { t: "Se taire. Laisser Ludovic raconter jusqu'au bout.", tag: "Silence", effets: { traits: { empathie: 1, lucidite: 1 } }, suite: [
        N("Adelheid ne dit rien. Ludovic continue, plus bas."),
        D("ludovic", "triste", "Sa principauté a été rasée. Libérée, disent-ils. Les soldats de la Colonie sont très efficaces."),
        D("karl", "rireMoqueur", "Valdris avait des idées de grandeur. Nous l'avons aidé à redescendre sur terre.")
      ] },
      { t: "« Combien d'enfants, Ludovic ? » Pour qu'Alexandra entende le reste.", tag: "Vérité", effets: { alexandra: 2, traits: { empathie: 2 }, rel: { karl: -1 }, colonie: -1, drapeaux: { ludovicOuvert: true } }, suite: [
        A("neutre", "Combien d'enfants avez-vous, Ludovic ?"),
        N("Ludovic la regarde, surpris. Karl aussi."),
        D("ludovic", "triste", "…Trois, mademoiselle. Deux filles et un garçon. Le garçon avait quatre ans quand je l'ai vu pour la dernière fois. Il doit en avoir sept."),
        D("karl", "colereFroide", "Stein. Ce n'est pas l'heure des confidences."),
        P("Si. C'est exactement l'heure. Elle doit entendre ça avant le village, pas après.")
      ] }
    ]),
    D("alexandra", "neutre", "Et vous, Ludovic ?"),
    D("ludovic", "neutre", "J'ai été conscrit. Parce que je sais lire et écrire, on m'a affecté comme aide de camp de l'Oberleutnant. C'est… un honneur, paraît-il."),
    N("Le ton est neutre. Les yeux disent autre chose."),
    D("alexandra", "inquiet", "Vous n'aviez pas le choix ?"),
    N("Un silence pesant. Karl s'arrête et se retourne. Il fixe Ludovic."),
    D("karl", "sourireCruel", "Le choix ? Bien sûr qu'il avait le choix. Il pouvait servir la Colonie, ou retourner aux cendres de son village. N'est-ce pas, Ludovic ?"),
    D("ludovic", "neutre", "Oui, Oberleutnant. J'ai choisi de servir."),
    D("alexandra", "inquiet", "Mais votre famille, Ludovic ? Où est-elle ?"),
    D("ludovic", "neutre", "Ma femme et mes enfants sont dans un camp de relogement de la Colonie. En sécurité. Bien traités. Tant que je sers fidèlement."),
    N("Alexandra assimile. On voit l'information descendre en elle, lentement, comme une pierre dans l'eau."),
    D("alexandra", "triste", e => "C'est comme ça que fonctionne votre monde, " + appel(e) + " ?"),
    CHOIX([
      { t: "« C'est comme ça que fonctionne le monde. L'ordre et la protection ne sont jamais gratuits. »", tag: "Doctrine", effets: { colonie: 2, traits: { discipline: 1, lucidite: 1 }, alexandra: -1 }, suite: [
        A("neutre", "C'est comme ça que fonctionne le monde, petite duchesse. L'ordre et la protection ne sont jamais gratuits."),
        N("Alexandra ne répond pas. Elle marche plus près de Ludovic, à partir de là, que de sa préceptrice.")
      ] },
      { t: "« C'est comme ça que fonctionne le mien. Le vôtre peut faire autrement. »", tag: "Honnêteté", effets: { alexandra: 3, traits: { empathie: 1, lucidite: 1 }, soupcons: 2, colonie: -2, drapeaux: { mondeAutrement: true } }, suite: [
        A("neutre", "C'est comme ça que fonctionne le mien. Le vôtre peut encore faire autrement."),
        D("alexandra", "neutre", "Comment ?"),
        A("neutre", "Je ne sais pas. On ne me l'a pas appris."),
        N("Karl a entendu. Il ne dit rien. Il marche un peu plus vite.")
      ] },
      { t: "« Ludovic est vivant. Ses enfants aussi. À Valdris, beaucoup ne le sont plus. »", tag: "Relativiser", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A("neutre", "Ludovic est vivant. Sa femme et ses enfants aussi. À Valdris, ceux qui ont résisté ne le sont plus. C'est le choix qu'on lui a laissé."),
        D("alexandra", "triste", "Ce n'est pas un choix. C'est une menace avec des mots polis autour."),
        P("Une menace avec des mots polis autour. Elle vient de décrire le Gouverneur sans l'avoir jamais vu.")
      ] }
    ]),
    D("karl", "neutre", "Assez de bavardages. Nous arrivons au premier village. Ludovic, prépare les proclamations. Il est temps de montrer à l'héritière comment on gère efficacement une population."),
    SORT("ludovic"), SORT("karl"),
    ALLER("c4_village")
  ]);

  LC.scene("c4_village", { acte: 18, lieu: "village-sud", nomLieu: "Le village central du sud", tenue: "colonie", garde: "aucune", presents: ["alexandra:fatigue"] }, [
    N("Ils arrivent au village central en fin d'après-midi. Les habitants des trois villages s'y sont rassemblés, comme l'avaient ordonné les émissaires."),
    N("Alexandra, épuisée par la marche, s'appuie contre un muret de pierre."),
    A("neutre", "Vous transpirez beaucoup dans cette robe, petite duchesse. Peut-être devriez-vous porter l'uniforme de la Colonie. Plus pratique qu'une robe, pour ce genre d'expédition."),
    D("alexandra", "inquiet", "Je… je ne sais pas. Ça ne ferait pas bizarre ?"),
    A("neutre", "La praticité prime sur les convenances, jeune duchesse."),
    P("Je viens de lui proposer notre uniforme. Je l'ai fait sans y penser. Ou j'y pense depuis cinq ans."),
    ENTRE("karl", "neutre"),
    N("Au loin, la voix de Karl résonne déjà entre les maisons de torchis et de pierre."),
    D("karl", "colereCri", "Vous avez trois heures ! Prenez l'essentiel et dégagez les lieux ! Pas de discussion, pas de négociation !"),
    N("Aucune compassion. Aucune ouverture. Les premiers récalcitrants se manifestent, hommes, femmes et enfants mêlés."),
    V("La foule", "Nos maisons ! Nos terres !"),
    V("Une femme", "Où est-ce qu'on va aller ?"),
    V("Un homme", "Vous n'avez pas le droit !"),
    N("Le sénéchal n'entend rien. Le visage impassible, les mains croisées derrière le dos."),
    N("Une pierre survole la foule. Karl l'esquive d'un simple pas sur le côté, avec cette aisance méprisante qu'il met dans tous ses gestes."),
    N("Les chevaliers du duché s'avancent aussitôt."),
    V("Un chevalier", "Qui a fait ça ? Qu'il se dénonce !"),
    D("karl", "neutre", "Laissez, messieurs. Je m'en occupe. Stein, venez."),
    N("Les deux silhouettes en noir s'avancent vers la foule agitée. Alexandra, en retrait, regarde avec une fascination mêlée d'inquiétude."),
    N("Une deuxième pierre. Esquivée de justesse, cette fois. Le lanceur est repéré."),
    ENTRE("frondeur", "colere"),
    D("karl", "neutre", "Stein ?"),
    D("frondeur", "colereCri", "Oui, c'est moi ! Qu'est-ce que tu vas faire, la catin du Duc ? Vous n'avez aucun droit de…"),
    CHOIX([
      { t: "« Verstanden, Oberleutnant. » Ajuster les gants. Frapper.", tag: "Violence", effets: { colonie: 5, alexandra: -5, soupcons: 3, traits: { discipline: 2, empathie: -1 }, rel: { karl: 2 }, drapeaux: { bagarre: "brutale" } }, suite: [
        A("neutre", "Verstanden, Oberleutnant."),
        N("Elle ajuste ses gants noirs en marchant vers l'homme."),
        EFFET("coup"),
        N("Le poing l'atteint à la gorge. Un uppercut à l'estomac lui fait cracher du sang. Il s'effondre en gémissant."),
        EFFET("sang"),
        N("Dans la foule, plusieurs paysans se jettent sur elle. Ils lui saisissent les bras. Un coup de genou dans le bas-ventre du premier. Elle saisit le bras du deuxième, l'immobilise au sol et lui déboîte l'épaule d'un geste sec. L'homme hurle."),
        EFFET("secousse"),
        N("La mêlée enfle. Elle encaisse ses premiers coups. Elle rend le double de chacun."),
        D("alexandra", "peur", e => Appel(e) + "… qu'est-ce qu'elle fait ?"),
        EFFET("tir"),
        N("Un boum assourdissant fige la scène. Karl a tiré en l'air. Le bruit, inconnu ici, terrorise tout le monde. Les paysans, les chevaliers."),
        D("karl", "mepris", "Barbares."),
        D("karl", "colereFroide", "Obéissez. Ou le prochain qui résiste n'aura pas que les os brisés, mais le corps entier perforé. Et je vous assure que ce sera pire : nous vous laisserons sur place à l'arrivée des Targaiens."),
        N("La bagarre cesse d'un coup. Adelheid s'est figée, une main prête à fracasser une mâchoire, une jambe qui maintient un autre homme au sol. Une marque bleue lui monte à la joue. Elle est calme, impassible. Ni fatiguée, ni en colère."),
        N("Elle se redresse, secoue son uniforme pour en ôter le sang, et se range derrière Karl."),
        D("alexandra", "peur", e => Appel(e) + "… tu as été… assez violente."),
        P("Assez. Elle a cherché un mot qui ne m'accuse pas tout à fait. Elle l'a trouvé.")
      ] },
      { t: "Le désarmer proprement. Une clé de bras, au sol, rien de plus.", tag: "Maîtrise", effets: { colonie: 2, alexandra: -1, soupcons: 2, traits: { discipline: 2 }, rel: { karl: -1 }, drapeaux: { bagarre: "propre" } }, suite: [
        N("Elle avance. L'homme lève une troisième pierre. Elle lui prend le poignet au vol, pivote, et il se retrouve face contre terre, le bras tordu dans le dos, avant d'avoir compris."),
        EFFET("coup"),
        A("neutre", "Lâchez. La pierre."),
        N("Il lâche. Deux autres hommes s'avancent. Elle les regarde, sans bouger, le genou toujours dans le dos du premier. Ils s'arrêtent."),
        EFFET("tir"),
        N("Karl tire en l'air quand même. Le bruit fige tout le village."),
        D("karl", "colereFroide", "Barbares. Obéissez, ou le prochain aura le corps entier perforé."),
        N("Puis, à Adelheid, en allemand, assez fort pour qu'elle seule comprenne :"),
        D("karl", "mepris", "Trop gentille, Stein. Il fallait qu'ils aient peur de vous, pas qu'ils vous admirent. Je le noterai."),
        D("alexandra", "surprise", "Tu… tu ne lui as même pas fait mal."),
        P("Si. Un peu. Mais elle ne l'a pas vu, et c'était le but.")
      ] },
      { t: "Se mettre entre Karl et la foule. Parler aux paysans, dans leur langue.", tag: "Parole", effets: { alexandra: -2, colonie: -1, traits: { empathie: 2 }, drapeaux: { frondeurMort: true, bagarre: "parole" } }, suite: [
        N("Elle se place entre Karl et l'homme, les mains ouvertes, et elle parle aux paysans dans leur langue, avec l'accent du château."),
        A("neutre", "Écoutez-moi. Les Targaiens arrivent dans trois jours. Si vous restez, ils vous trouveront ici. Nous ne vous chassons pas : nous vous mettons à l'abri. Au printemps, vous reviendrez. Le Duc l'a juré."),
        N("Quelques têtes se baissent. L'homme à la pierre hésite. Elle sent la foule basculer, comme une charrette au sommet d'une côte."),
        P("Encore une phrase. Une seule. Et ils me suivront."),
        EFFET("mort-balle:frondeur"),
        N("Le coup de feu part derrière elle. L'homme à la pierre tombe en arrière, un trou noir au milieu de la poitrine. Le sang éclabousse le muret, les jambes de la femme d'à côté, le visage d'un enfant."),
        SORT("frondeur"),
        D("karl", "neutre", "Vous parliez trop, Stein. Ils n'ont pas besoin de comprendre. Ils ont besoin d'obéir."),
        D("karl", "colereFroide", "Trois heures. Le prochain qui résiste n'aura pas que les os brisés, mais le corps entier perforé."),
        N("Plus personne ne résiste. Le village entier s'est tu."),
        N("Alexandra est restée près du muret. Elle regarde le corps. Elle ne pleure pas. Elle respire très vite, par la bouche, comme un animal qui a couru."),
        D("alexandra", "peur", e => Appel(e) + ". Ils te suivaient. J'ai vu. Ils allaient te suivre."),
        P("Elle a vu. Elle a vu que j'avais raison, et que ça n'a servi à rien. C'est la pire leçon que je pouvais lui donner. Ce n'est pas moi qui l'ai donnée.")
      ] },
      { t: "Refuser. « Non, Oberleutnant. Pas devant l'héritière. »", tag: "Refus", verrou: e => e.traits.empathie >= 12 || e.jauges.alexandra >= 60, raison: "Tu n'en as pas la force. Pas encore.", effets: { colonie: -8, alexandra: 2, rel: { karl: -3 }, traits: { empathie: 1 }, drapeaux: { frondeurMort: true, refusKarl: true, bagarre: "refus" } }, suite: [
        A("neutre", "Non, Oberleutnant. Pas devant l'héritière."),
        N("Karl tourne la tête vers elle. Très lentement. Son œil unique ne cligne pas."),
        D("karl", "colereFroide", "Insubordination devant la troupe. Noté."),
        N("Il sort son arme. Il ne la pointe pas vers elle. Il marche vers l'homme à la pierre, qui recule, qui trébuche sur le muret."),
        EFFET("mort-balle:frondeur"),
        N("Il tire à bout portant. L'homme tombe contre la pierre. Le sang coule le long du muret, lentement, jusqu'à la poussière."),
        SORT("frondeur"),
        D("karl", "neutre", "Voilà, Stein. Vous n'avez pas eu à le faire. C'est ce que vous vouliez ?"),
        D("karl", "colereFroide", "Trois heures. Le prochain qui résiste n'aura pas que les os brisés, mais le corps entier perforé."),
        N("Alexandra regarde sa préceptrice. Puis le corps. Puis Karl. Il y a dans ses yeux quelque chose qui ne retournera pas d'où ça vient."),
        D("alexandra", "larmes", "Tu as dit non. Tu as dit non, et il l'a tué quand même."),
        P("J'ai dit non. Ça ne l'a pas sauvé. Ça m'a seulement rendue propre. Karl a raison : c'est ce que je voulais.")
      ] }
    ]),
    N("Quelques heures plus tard, les paysans rassemblent leurs maigres possessions. Un homme essaie de démonter une partie de son toit de chaume, les poutres, la paille."),
    D("karl", "exaspere", "Qu'est-ce qu'il fait, celui-là ? Il croit qu'il va déménager sa maison entière ? J'ai dit l'essentiel ! Nous n'avons pas de temps à perdre !"),
    D("karl", "neutre", "Chevaliers. Brûlez ses affaires en trop. S'il résiste, vous savez quoi faire."),
    N("Les chevaliers se regardent. Jamais ils n'ont brûlé les biens d'un sujet sans procès. Mais l'œil de Karl les transperce. Ce n'est pas une demande."),
    N("Ils s'exécutent. Les flammes dévorent les poutres, la paille, une table, un berceau."),
    EFFET("flash"),
    D("alexandra", "peur", e => "Pourquoi… pourquoi on brûle leurs affaires, " + appel(e) + " ?"),
    CHOIX([
      { t: "« Son insubordination ralentit tout le groupe. C'est égoïste. Nous faisons justice. »", tag: "Doctrine", effets: { colonie: 2, alexandra: -2, traits: { discipline: 1, empathie: -1 } }, suite: [
        A("neutre", "Son insubordination ralentit le groupe entier. C'est très égoïste de sa part. Nous faisons preuve de justice, petite duchesse."),
        N("Alexandra regarde le berceau brûler. Elle ne demande pas ce qu'il avait d'égoïste.")
      ] },
      { t: "« Pour que les autres aient peur. C'est la vraie raison. Je ne vous mentirai pas. »", tag: "Vérité", effets: { alexandra: 2, traits: { lucidite: 2 }, colonie: -1 }, suite: [
        A("neutre", "Pour que les autres aient peur, et marchent plus vite. C'est la vraie raison. Je ne vous mentirai pas là-dessus."),
        D("alexandra", "colere", "Et ça marche ?"),
        A("neutre", "Regardez."),
        N("Autour d'eux, les paysans ont accéléré. Personne ne démonte plus de toit. On noue des baluchons, on attelle, on se tait."),
        D("alexandra", "triste", "…Ça marche."),
        P("C'est ce qui est terrible, petite duchesse. Ça marche presque toujours.")
      ] },
      { t: "Aller aider l'homme à charger le berceau sur la charrette avant qu'il brûle.", tag: "Geste", effets: { alexandra: 4, rel: { karl: -2 }, colonie: -3, traits: { empathie: 2 }, drapeaux: { berceauSauve: true } }, suite: [
        N("Elle traverse la place, enjambe une poutre fumante, saisit le berceau par les montants et le porte jusqu'à la charrette de l'homme. Il la regarde faire, la bouche ouverte."),
        D("karl", "colereFroide", "Stein !"),
        A("neutre", "Il ne pèse rien, Oberleutnant. Il ne ralentira personne."),
        N("Karl la fixe. Puis il crache dans la poussière et se détourne."),
        D("alexandra", "surprise", "…Tu lui as tenu tête. Pour un berceau."),
        P("Pour un berceau. Il me le fera payer pour plus cher.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c4_colonne")
  ]);

  LC.scene("c4_colonne", { acte: 18, lieu: "colonne-nuit", nomLieu: "La route du nord, la nuit", tenue: "colonie", nuit: true, garde: "aucune", presents: ["alexandra:fatigue"],
    echecs: { rappel: { titre: "Le traité rompu", texte: ["Deux cavaliers targaiens tués par une femme en noir, à l'aube, sur des terres qu'on venait de leur céder.", "Les Targaiens n'en demandent pas plus. Ils ont toujours pensé que c'était une ruse.", "Le lendemain, ils brûlent la colonne des déportés sur la route du nord. Puis ils remontent vers le château.", "Karl fait son rapport au Gouverneur. Une phrase suffit. On rappelle Stein. On ne la revoit plus."] } } }, [
    N("Le soleil disparaît à l'horizon quand quelqu'un suggère de partir le lendemain matin."),
    ENTRE("karl", "neutre"),
    D("karl", "colereFroide", "Vous marcherez cette nuit. Nous ne perdrons pas une minute de plus ici. Marche forcée !"),
    N("Les paysans obéissent, résignés. Vieillards et enfants se traînent dans la colonne. Ceux qui ont encore résisté gisent là où ils sont tombés, leur avenir incertain."),
    D("karl", "neutre", "Les Targaiens s'occuperont des poids morts."),
    SORT("karl"),
    N("La nuit, la longue colonne traverse un chemin invisible, éclairé par les torches des chevaliers. Le cortège ressemble à un convoi de prisonniers plus qu'à une escorte."),
    N("Une vieille femme s'assied au bord du chemin. Elle ne se relève pas. Son petit-fils la tire par la main. Elle lui dit d'avancer sans elle."),
    ENTRE("villageoise", "fatigue"),
    CHOIX([
      { t: "Dire à Alexandra d'ordonner aux chevaliers de prendre les vieux en croupe. C'est l'héritière.", tag: "Autorité", effets: { alexandra: 4, traits: { lucidite: 1, empathie: 1 }, rel: { karl: -1 }, drapeaux: { vieuxACheval: true } }, suite: [
        A("neutre", "Jeune duchesse. Les chevaliers sont les hommes de votre père. Pas de Karl. Donnez-leur un ordre."),
        N("Alexandra la regarde. Elle comprend. Elle se redresse, et elle a soudain la voix de son père."),
        D("alexandra", "determination", "Chevaliers. Les vieillards montent en croupe. Ceux qui ne peuvent pas marcher. Tous."),
        N("Les chevaliers obéissent tout de suite. Avec soulagement, presque. On hisse la vieille femme sur un cheval de guerre ; elle s'accroche à la ceinture d'un homme en armure en marmonnant une prière."),
        N("Karl voit la scène. Il ne dit rien. La colonne avance aussi vite qu'avant."),
        P("Elle vient de donner son premier ordre. Contre un officier de la Colonie. Je le lui ai soufflé.")
      ] },
      { t: "Retourner au village chercher ceux qui sont restés à terre. Avant l'aube.", tag: "Retour", effets: { traits: { empathie: 1 }, rel: { karl: -2 }, drapeaux: { retourVillage: true } }, suite: [
        A("neutre", e => d(e).gardeAlex ? "Gardes. Vous ne quittez pas l'héritière. Je reviens avant l'aube." : "Ludovic. Restez près de l'héritière. Je reviens avant l'aube."),
        N("Elle retourne vers le sud, seule, à pied, en noir dans le noir."),
        N("Au village, à l'aube, il reste quatre hommes à terre. Deux sont morts dans la nuit. Un respire encore. Le quatrième est un garçon de douze ans, la jambe cassée, qui s'était caché dans un four à pain."),
        N("Et les Targaiens sont déjà là. Trois cavaliers, en avance sur les autres. Des peaux sur les épaules, des tresses, des haches. L'un d'eux est penché sur l'homme qui respire encore."),
        EFFET("decoupe"),
        N("La hache descend. L'homme ne respire plus. Le Targaien essuie sa lame sur la paille et se tourne vers le four à pain, où quelque chose a bougé."),
        P("Trois. J'en tue deux avant qu'ils comprennent. Le troisième, peut-être."),
        P("Et le traité est mort avec eux."),
        CHOIX([
          { t: "Les tuer. Sauver le garçon.", tag: "Fureur", effets: { colonie: -100 }, suite: [
            EFFET("decoupe"),
            N("Le premier tombe sans un cri, la dague sous l'oreille. Le deuxième a le temps de lever sa hache. Il n'a pas le temps de la baisser."),
            EFFET("mort"),
            N("Le troisième fuit au galop vers le sud. Elle lui tire dessus deux fois. Elle le manque deux fois."),
            P("Il va raconter. Les hommes noirs ont menti.")
          ] },
          { t: "S'avancer, les mains ouvertes, dans l'uniforme noir. « Le garçon est à nous. »", tag: "Uniforme", effets: { traits: { lucidite: 2 }, alexandra: 3, drapeaux: { garconFour: true } }, suite: [
            N("Elle s'avance au milieu de la place, les mains ouvertes, l'uniforme noir bien visible dans la lumière grise."),
            A("neutre", "Le garçon est à nous. Le traité dit : les terres. Pas les gens."),
            N("Les Targaiens la regardent. Ils ne comprennent pas les mots. Ils comprennent l'uniforme : on leur a parlé des hommes noirs qui ont négocié pour le Duc, qui ont une arme qui tonne."),
            N("Le plus vieux dit quelque chose. Les deux autres rient. Puis il fait un geste vers le four, et vers le nord. Prends-le. Va-t'en."),
            N("Elle sort le garçon du four. Elle le porte sur son dos jusqu'à la colonne. Huit lieues. Elle les rattrape à midi."),
            P("Ils ne m'ont pas laissé partir par pitié. Ils m'ont laissée partir parce qu'ils ont peur de nous. Pour une fois, ça a servi.")
          ] },
          { t: "Reculer sans être vue. Rejoindre la colonne.", tag: "Repli", effets: { traits: { discipline: 1 }, drapeaux: { garconFourMort: true } }, suite: [
            N("Elle recule, pas à pas, jusqu'au chemin creux. Derrière elle, un cri d'enfant, bref. Puis plus rien."),
            P("Le traité tient. Le garçon du four ne saura jamais qu'il le tenait à lui tout seul."),
            N("Elle rejoint la colonne à midi. Alexandra lui demande où elle était. Elle répond : en reconnaissance.")
          ] }
        ])
      ] },
      { t: "Ne rien faire. Marcher. Elle se relèvera, ou non.", tag: "Indifférence", effets: { colonie: 1, alexandra: -2, traits: { empathie: -1 } }, suite: [
        N("Adelheid continue de marcher. Alexandra se retourne deux fois vers la vieille femme assise au bord du chemin. La troisième fois, on ne la voit plus : la nuit l'a prise."),
        N("Le petit-fils marche à côté de la colonne, seul, en pleurant sans bruit.")
      ] }
    ]),
    SORT("villageoise"),
    N("Alexandra marche en silence, bouleversée. Elle vient d'assister à sa première leçon pratique des méthodes de la Colonie."),
    D("alexandra", "triste", e => Appel(e) + "… C'est ça, gouverner ?"),
    N("Adelheid regarde la file des paysans déplacés devant elles. Les torches. Les dos courbés."),
    CHOIX([
      { t: "« C'est la méthode la plus efficace que nous connaissions. Dans mon monde, les autres ont failli détruire ma patrie. »", tag: "Doctrine", effets: { colonie: 3, traits: { discipline: 1, lucidite: 1 } }, suite: [
        A("neutre", "C'est la méthode la plus efficace que nous connaissions, petite duchesse. Dans mon monde, les autres ont failli détruire ma patrie."),
        SI(e => d(e).motHambourg || d(e).hambourgMontre || d(e).confidenceTerre, [
          D("alexandra", "neutre", "Hambourg. La cendre qui tombait du ciel."),
          A("neutre", "Oui."),
          D("alexandra", "triste", "Alors vous avez appris à faire peur, pour ne plus avoir peur."),
          P("Je n'aurais pas mieux dit. Je n'aurais pas osé.")
        ])
      ] },
      { t: "« Non. C'est ça, obéir. Gouverner, c'est décider s'il faut obéir. »", tag: "Lucidité", effets: { alexandra: 3, traits: { lucidite: 2, empathie: 1 }, colonie: -2, soupcons: 1 }, suite: [
        A("neutre", "Non. Ça, c'est obéir. Gouverner, c'est décider s'il faut obéir. Votre père a décidé. Karl et moi, nous obéissons."),
        D("alexandra", "neutre", "Et si papa avait décidé autrement ?"),
        A("neutre", "Alors les Targaiens auraient brûlé ces villages dans trois jours, avec les gens dedans."),
        D("alexandra", "triste", "Donc il n'y avait pas de bonne décision."),
        A("neutre", "Il n'y en a presque jamais. Il y a des décisions moins mauvaises, et des gens qui les prennent quand même.")
      ] },
      { t: "« Oui. Et un jour, ce sera vous qui donnerez l'ordre. »", tag: "Héritage", effets: { alexandra: -1, traits: { discipline: 2 }, colonie: 2 }, suite: [
        A("neutre", "Oui. Et un jour, ce sera vous qui donnerez l'ordre."),
        N("Alexandra ne répond pas. Elle regarde ses pieds nus, noirs de poussière, puis les torches devant."),
        P("Je l'ai dit pour la préparer. Elle l'a entendu comme une condamnation.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c4_retour")
  ]);
})();
