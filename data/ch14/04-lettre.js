/* Chapitre XIV — acte 69 : les dix-sept ans d'Alexandra (le 23 janvier), la salle d'étude, le vieux cahier de géographie.
   Puis la lettre de l'empereur de Romen, arrivée le 13 janvier par un marchand de sel pendant qu'Adel était au col.
   Alexandra la montre si elle a confiance ; sinon Adel l'apprend par la nourrice.
   drapeaux.c14.lettre : 'direktorin' (transmise), 'brulee' (gardée entre elles), 'reponse' (une réponse pour gagner du temps), 'ignoree'.
   La Direktorin lit le canal des marchands de sel depuis mai (c13.brecy) : dans ce cas, elle sait. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lie } = LC.c13;
  const { K, k, ducLa, lichtIci, lichtEcole, clerc } = LC.c14;
  const confiance = e => e.jauges.alexandra + (d(e).appelleAdel ? 8 : 0) + (C(e).ballon === "alex" && !C(e).menti ? 5 : 0) - (K(e).veuve === "adel" ? 3 : 0);
  const montre = e => confiance(e) >= 50;
  const evaSait = e => !!C(e).brecy || C(e).brecySort === "retourne";
  LC.c14.evaSait = evaSait;

  LC.scene("c14r_anniversaire", { acte: 69, titre: "Dix-sept ans", lieu: "grande-salle", nomLieu: "Vermillon, le 23 janvier", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Adelheid rentre du col le 14 janvier. Le 23, Alexandra a dix-sept ans."),
    N("Il n'y a pas de fête. Elle l'a interdit, à cause de la levée. Il y a seulement, le matin, dans la grande salle, les cadeaux que les gens envoient quand même : une paire de gants fourrés des tanneurs du bourg, un jambon des Fosses, une lettre en allemand des élèves, signée par tous, avec trois fautes, et un sac de farine."),
    ENTRE("alexandra", "neutre"),
    SI(e => C(e).ostrelle === "installes", [
      N("Le sac de farine vient des gens d'Ostrelle. Ils ont brodé sur la toile le nom de leur village brûlé, comme sur leur bannière de la foire. C'est la farine de leur première récolte. Ils n'en ont pas beaucoup.")
    ]),
    SI(e => C(e).fosses === "pendus" || C(e).fosses === "pierre", [
      N("Le jambon des Fosses arrive sans un mot. Le porteur le pose sur la table et repart avant qu'on lui demande son nom. Alexandra le fait goûter par le cuisinier avant de le servir. Elle ne dit pas pourquoi. Le cuisinier sait pourquoi.")
    ]),
    SI(lichtEcole, [
      N("Il y a aussi une lettre de Trières, de l'école des officiers. Licht a écrit quatre pages. Trois sur le froid, les marches de nuit et un instructeur qui a perdu une oreille en Pologne. La quatrième, Alexandra la lit à part, debout près de la fenêtre.")
    ]),
    SI(lichtIci, [
      ENTRE("licht", "neutre"),
      N("Licht est descendu du gisement à cheval, la veille, dans la neige, sans permission. Karl lui a mis deux jours d'arrêts pour le retour. Il apporte un livre de Trières, en allemand, sur les oiseaux d'Europe, avec des planches en couleur. Il n'y en a aucun ici."),
      D("licht", "neutre", "Ce sont des oiseaux que tu ne verras jamais. Je me suis dit que c'était bien, pour une fois, quelque chose qui ne sert à rien."),
      SORT("licht")
    ]),
    SI(ducLa, [
      ENTRE("duc", "neutre"),
      N("Le vieux Duc lui offre son échiquier. L'ancien, celui de son propre père, avec la reine noire recollée. Il dit qu'il n'a plus personne contre qui jouer, maintenant qu'elle a toujours autre chose à faire. Il ne le dit pas comme un reproche."),
      SORT("duc")
    ]),
    SORT("alexandra"),
    LIEU("etude"),
    N("Le soir, Alexandra monte à la salle d'étude. Elle a demandé à Adelheid de venir, sans dire pourquoi. Il y a du feu, deux tasses, et sur la table, un cahier d'écolier à couverture bleue, gondolé par l'humidité. La nourrice l'a rendu ce matin."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Mon cahier de géographie. J'avais neuf ans. Regarde, " + appel(e) + "."),
    N("Sur la première page, il y a une carte d'Argoos que la petite fille a recopiée, mal, avec les fleuves en bleu et les frontières en rouge. Dans les marges, partout, des chevaux. Certains ont des cavaliers. L'un d'eux porte une couronne trop grande, qui lui tombe sur les yeux."),
    D("alexandra", "neutre", "Tu disais que les fleuves étaient plus importants que les chevaux. Que les armées suivent les fleuves, et les marchands, et les maladies. Je ne te croyais pas. Je dessinais des chevaux pour te faire enrager. Tu ne t'es jamais mise en colère. Ça m'enrageait, moi."),
    D("alexandra", "neutre", "Fais-moi la leçon. Comme avant. Une seule. Avec cette carte-là."),
    N("Adelheid prend la craie. Le tableau noir a toujours, dans le coin en bas, le calcul de tir à moitié effacé. Elle ne l'efface pas. Elle dessine à côté le contour d'Argoos, de mémoire : l'Himeron, la côte, le fleuve."),
    A("neutre", "Reyon."),
    D("alexandra", "neutre", "N'existe plus. Ferrand l'a pris il y a deux ans et demi."),
    A("neutre", "Calden."),
    D("alexandra", "neutre", "Allemand. Avec un gouverneur et des écoles, dit-on à l'auberge."),
    A("neutre", e => "Vermillon."),
    D("alexandra", "neutre", e => roy(e) ? "Vermhen. Un royaume. Sur ma carte, c'était un duché de la taille d'un ongle. Je l'avais colorié en premier." : "Un duché qui a doublé. Sur ma carte, il faisait la taille d'un ongle. Je l'avais colorié en premier."),
    N("Elles font le tour du continent comme ça, pays par pays. Il faut vingt minutes. À la fin, il y a sur le tableau une carte qui ne ressemble presque plus à celle du cahier. Les fleuves, eux, n'ont pas bougé."),
    D("alexandra", "neutre", "Tu avais raison, pour les fleuves. Ils sont les seuls à n'avoir pas changé de maître."),
    D("alexandra", "neutre", e => "Tu te souviens du chemin de ronde ? La leçon dehors, que j'avais demandée trois fois ? Tu avais froid, et tu ne voulais pas le dire. Et le soir où j'ai lu tes cahiers pendant que tu dormais. Tu as cru que j'avais lu les autres. Je l'ai vu à ta figure, le lendemain. Je ne savais même pas qu'il y en avait d'autres."),
    D("alexandra", "neutre", "Est-ce que tu regrettes, quelquefois ? D'être venue. De m'avoir eue, moi, plutôt qu'une autre."),
    CHOIX([
      { t: "« Non. »", tag: "Non", effets: { alexandra: 2, fn: e => { K(e).regret = "non"; } }, suite: [
        A("neutre", "Non."),
        N("Alexandra attend la suite. Il n'y a pas de suite. Elle hoche la tête, lentement, comme quand Adelheid lui donnait une note sans commentaire, autrefois, et qu'elle ne savait pas si c'était bon signe."),
        D("alexandra", "neutre", "Tu as toujours répondu comme ça aux questions difficiles. Avec un mot. J'ai mis des années à comprendre que c'était pour ne pas mentir avec les autres.")
      ] },
      { t: "« Certains jours. Pas ceux qui comptent. »", tag: "Certains jours", effets: { alexandra: 2, traits: { lucidite: 0.5 }, fn: e => { K(e).regret = "parfois"; } }, suite: [
        A("neutre", e => "Certains jours. " + (C(e).cave === "deux" || C(e).cave === "seule" ? "Le jour de la cave, au puits sept. " : "") + "Le jour de Marcy. Pas les jours qui comptent. Pas ce soir."),
        D("alexandra", "neutre", "Moi aussi. Les mêmes jours, je crois. On devrait les écrire quelque part, pour savoir si ce sont bien les mêmes."),
        A("neutre", "Ne les écris nulle part. Tout ce qui est écrit finit à Trières.")
      ] },
      { t: "Lui rappeler le premier soir, au banquet : une petite fille de neuf ans qui l'a fixée pendant tout le repas.", tag: "Le premier soir", effets: { alexandra: 3, traits: { empathie: 0.5 }, fn: e => { K(e).regret = "souvenir"; } }, suite: [
        A("neutre", "Le premier soir, au banquet, tu m'as regardée pendant tout le repas, sans cligner des yeux, par-dessus ta timbale. Ta mère t'a reprise deux fois. Et quand on nous a présentées, tu m'as demandé si je souriais jamais pour de vrai."),
        D("alexandra", "rire", "Je m'en souviens ! J'étais sûre que tu étais une espionne, parce que tu ne souriais pas. Les espionnes, dans les histoires de la nourrice, ne souriaient jamais."),
        A("neutre", "Les histoires de la nourrice étaient mal renseignées."),
        N("Alexandra rit encore. Puis elle s'arrête. Il y a une guerre. Elles y pensent en même temps, et elles se taisent en même temps.")
      ] }
    ]),
    N("Alexandra regarde la main gauche d'Adelheid, posée sur le cahier. Les deux derniers doigts, qui ne se déplient plus depuis la forêt de l'est. Elle ne les touche pas."),
    D("alexandra", "neutre", "Ça te fait mal, l'hiver ?"),
    A("neutre", "Un peu. Ça rappelle l'heure."),
    SI(montre, [
      N("Alexandra se lève, va à son bureau, ouvre le tiroir du bas avec une petite clé qu'elle porte au cou depuis l'été. Elle en sort une lettre pliée en trois, avec un sceau rouge cassé."),
      ALLER("c14r_lettre_montree")
    ], [
      N("Elles restent encore un moment à regarder la carte du tableau. Puis Alexandra dit qu'elle est fatiguée, qu'elle a un conseil à huit heures. Elle reprend le cahier bleu sous son bras et le garde."),
      ALLER("c14r_lettre_cachee")
    ])
  ]);

  // la lettre elle-même, telle qu'Alexandra ou Adel la lit
  const lecture = [
    V("La lettre de l'empereur", e => "« Nous, Aurèle, empereur des Romains d'Argoos, à notre très chère cousine " + (roy(e) ? "Alexandra, reine de Vermhen" : "Alexandra, duchesse de Vermillon") + ", salut. »"),
    V("La lettre de l'empereur", e => "« Nous reconnaissons " + (roy(e) ? "votre couronne et vos frontières" : "votre duché pour royaume, et vos frontières") + (reyon(e) ? ", Reyon compris" : "") + ". Nous vous offrons la main de notre petit-fils Marcian, quand vous aurez dix-huit ans. Nous garantissons que nul de vos sujets ne sera emmené hors de vos terres pour aucun travail ni aucune guerre. »"),
    V("La lettre de l'empereur", "« Quand nos armées descendront, à l'été, nous vous demandons seulement de garder vos hommes chez vous, de fermer votre route et votre pont aux voitures des étrangers, et de nous confier le puits d'huile en garde, jusqu'à la paix. Nos chevaliers ne passeront pas chez vous. »"),
    V("La lettre de l'empereur", "« Le porteur attendra votre réponse jusqu'à la fin de l'hiver. Il n'attendra pas plus. »")
  ];
  // ce qu'en pense Alexandra, selon ce qu'elle est devenue
  const avisAlex = [
    SI(e => e.traits.lucidite >= 15, [
      D("alexandra", "neutre", e => "C'est la même lettre que celle de la Direktorin, " + appel(e) + ". Un pays où l'on veut vivre, des frontières garanties, une condition. Seulement, lui, il la met par écrit. Et il croit que je ne sais pas avec qui il a dîné le 20 septembre.")
    ], [
      SI(e => e.traits.empathie >= 15, [
        D("alexandra", "neutre", e => "« Nul de vos sujets ne sera emmené. » Il a dû entendre parler de la levée. Et de Hohlstein. Il a bien choisi sa phrase, " + appel(e) + ". C'est la seule que j'ai relue.")
      ], [
        SI(e => e.traits.discipline >= 15, [
          D("alexandra", "neutre", e => "J'ai signé avec la Colonie, " + appel(e) + ". Mon père d'abord, et moi après lui. Je ne reprends pas ma signature parce qu'un vieil homme m'écrit « très chère cousine ».")
        ], [
          D("alexandra", "neutre", e => "Je ne sais pas quoi en penser, " + appel(e) + ". Je l'ai lue vingt fois. Chaque fois, je pense autre chose.")
        ])
      ])
    ])
  ];
  // ce qu'Adel en fait
  const decision = [
    CHOIX([
      { t: "La transmettre à la Direktorin, avec le nom du porteur.", tag: "Trières", effets: { alexandra: -4, fn: et(k("eva", 3), e => { K(e).lettre = "direktorin"; }) }, suite: [
        A("neutre", "Elle partira demain pour Trières. Avec le nom du marchand, et le jour. Si elle l'apprend par quelqu'un d'autre, elle ne s'occupera pas de la lettre. Elle s'occupera de toi."),
        D("alexandra", "neutre", e => e.traits.lucidite >= 12 ? "Tu as raison. C'est pour ça que je te l'ai montrée, je crois. Pour que quelqu'un la porte à ma place." : "Je te l'ai montrée parce que c'était à toi que je voulais la montrer. Pas à elle."),
        N("La lettre part le lendemain, dans une enveloppe de la Colonie, cachetée deux fois. Le marchand de sel est arrêté à Varenne le 2 février. Il dit qu'il ne sait pas lire. C'est probablement vrai.")
      ] },
      { t: "La brûler, ici, et ne rien dire à personne. Romen n'aura pas de réponse, la Direktorin n'aura pas de lettre.", tag: "La brûler", effets: { alexandra: 3, fn: et(k("romen", 1), e => { K(e).lettre = "brulee"; }) }, suite: [
        A("neutre", "Donne-la-moi."),
        N("Adelheid plie la lettre en quatre et la pose sur les braises. Le sceau fond le premier, en faisant une petite flaque rouge qui grésille. Alexandra la regarde brûler jusqu'au bout."),
        D("alexandra", "neutre", "Le porteur attendra la fin de l'hiver, et il repartira sans rien. L'empereur saura ce que ça veut dire."),
        A("neutre", "Il saura que tu n'as pas dit non.")
      ] },
      { t: "Qu'Alexandra réponde, poliment, sans rien promettre : qu'elle a reçu la lettre, et qu'elle y pensera au printemps. Gagner du temps.", tag: "Répondre", effets: { alexandra: 1, fn: et(k("romen", 2), e => { K(e).lettre = "reponse"; }) }, suite: [
        A("neutre", "Réponds-lui. Que tu as reçu sa lettre, que tu remercies l'empereur, que tu y penseras au printemps, quand les routes seront ouvertes. Rien d'autre. Il comptera les jours. On aura des jours."),
        D("alexandra", "neutre", "Et s'il prend ça pour un oui ?"),
        A("neutre", "Il le prendra pour ce qui l'arrange. Comme tout le monde."),
        N("Alexandra écrit la réponse le soir même, de sa main, en latin de cour. Six lignes. Elle la relit trois fois, change un mot, la cachette avec son sceau. Le marchand de sel repart vers le nord le 30 janvier.")
      ] }
    ])
  ];

  LC.scene("c14r_lettre_montree", { acte: 69, lieu: "etude", nomLieu: "La salle d'étude, le soir du 23 janvier", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    ENTRE("alexandra", "neutre"),
    EFFETS({ fn: e => { K(e).montree = true; } }),
    D("alexandra", "neutre", e => "Elle est arrivée le 13, pendant que tu étais au col. Un marchand de sel de Varenne. Il l'avait dans la doublure de son sac, comme Brécy. Il a dit qu'il attendrait la réponse jusqu'à la fin de l'hiver, à l'auberge du pont. Je voulais te la montrer avant de savoir ce que j'en pense."),
    ...lecture,
    N("Adelheid replie la lettre. Le papier est épais, presque du carton, avec un filigrane : un aigle tenant une clé."),
    ...avisAlex,
    ...decision,
    SORT("alexandra"),
    ALLER("c14r_canal")
  ]);

  LC.scene("c14r_lettre_cachee", { acte: 69, lieu: "cuisine", nomLieu: "La cuisine, le 26 janvier", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { K(e).montree = false; } }),
    ENTRE("nourrice", "neutre"),
    N("Trois jours plus tard, à la cuisine, la nourrice parle en triant les lentilles. Elle parle toujours en triant quelque chose."),
    D("nourrice", "inquiet", "Le 13, pendant que vous étiez au nord, un marchand de sel est monté chez elle, le soir. Le garde l'a laissé passer, il avait un papier du château. Il est resté un quart d'heure. Il est redescendu sans son sac. Le sac, je l'ai vu le lendemain, dans sa chambre. Vide."),
    D("nourrice", "neutre", "Je ne vous dis pas ça pour que vous fassiez quelque chose, mademoiselle. Je vous le dis parce que je ne sais pas à qui le dire d'autre. À elle, je ne peux pas. Je l'ai torchée."),
    SORT("nourrice"),
    P("Un marchand de sel. Comme Brécy. Pendant que j'étais au col, où le Légat m'a parlé du courrier des reines, l'hiver. Elle ne m'a rien dit le soir de son anniversaire. Elle a eu toute une soirée pour le faire."),
    CHOIX([
      { t: "Lui demander, directement, ce soir.", tag: "Demander", effets: { fn: e => { K(e).cachee = "demande"; } }, suite: [
        LIEU("etude"),
        ENTRE("alexandra", "neutre"),
        A("neutre", "Le marchand de sel du 13. Qu'est-ce qu'il t'a apporté ?"),
        SI(e => confiance(e) >= 35, [
          N("Alexandra pâlit, puis elle rougit. Elle ouvre le tiroir du bas, avec la petite clé, sans rien dire, et lui tend la lettre."),
          D("alexandra", "neutre", e => "J'allais te la montrer, " + appel(e) + ". Le soir de mon anniversaire. Et puis on a parlé des chevaux, et je n'ai pas voulu gâcher ça. C'est vrai. Je sais que ça a l'air faux."),
          EFFETS({ alexandra: -1, fn: e => { K(e).montree = "tard"; } }),
          ...lecture,
          ...avisAlex,
          ...decision
        ], [
          D("alexandra", "neutre", "Du sel. Pour la cuisine. La nourrice se fait des idées. Elle se fait des idées depuis que j'ai dix ans."),
          N("Elle soutient le regard d'Adelheid. Elle a appris à le faire, et c'est Adelheid qui le lui a appris. Elle le fait bien."),
          P("Elle ment. Elle ment bien. Je ne sais pas si je dois en être fière."),
          EFFETS({ alexandra: -2, fn: e => { K(e).lettre = "ignoree"; K(e).menti = true; } })
        ]),
        SORT("alexandra")
      ] },
      { t: "Ouvrir son tiroir, la nuit, pendant qu'elle dort, et lire la lettre.", tag: "Le tiroir", effets: { traits: { discipline: 0.5 }, fn: e => { K(e).cachee = "tiroir"; } }, suite: [
        N("La clé est au cou d'Alexandra. Mais la serrure du tiroir est celle d'origine, du temps de son grand-père, et Adelheid en a ouvert de plus difficiles au Reich, avec une épingle. Il faut quatre minutes."),
        ...lecture,
        N("Adelheid remet la lettre exactement à sa place, pliée dans le même sens, le sceau tourné vers le fond. Le lendemain matin, Alexandra la salue comme tous les jours. Elle ne sait pas. Ou elle sait, et elle fait comme si."),
        CHOIX([
          { t: "La recopier et envoyer la copie à Trières.", tag: "Trières", effets: { fn: et(k("eva", 2), e => { K(e).lettre = "direktorin"; K(e).copie = true; }) }, suite: [
            N("La copie part le 28, de la main d'Adelheid, avec le nom du marchand. Le marchand est arrêté à Varenne le 2 février. À Vermillon, personne ne fait le lien. Alexandra fait le lien en une demi-journée."),
            EFFETS({ alexandra: -5 })
          ] },
          { t: "Ne rien faire, et attendre de voir ce qu'Alexandra répondra.", tag: "Attendre", effets: { fn: e => { K(e).lettre = "ignoree"; } }, suite: [
            N("Adelheid attend. Le marchand de sel repart vers le nord le 30 janvier, avec un sac neuf. Elle ne sait pas ce qu'il y a dans la doublure. Elle aurait pu le savoir.")
          ] }
        ])
      ] },
      { t: "Prévenir la Direktorin qu'un émissaire de Romen est venu au château, sans savoir ce qu'il a apporté.", tag: "Prévenir", effets: { alexandra: -2, fn: et(k("eva", 1), e => { K(e).cachee = "prevenir"; K(e).lettre = "direktorin"; }) }, suite: [
        N("Le message part le soir même, par radio, en code. La réponse arrive le lendemain : « Je sais. Merci de me l'avoir dit avant que je vous le demande. » Rien d'autre."),
        N("Le marchand de sel est arrêté à Varenne le 2 février, avec une réponse cousue dans la doublure. On ne sait pas ce qu'elle disait. La Direktorin le sait. Elle ne le dit pas.")
      ] }
    ]),
    ALLER("c14r_canal")
  ]);
})();
