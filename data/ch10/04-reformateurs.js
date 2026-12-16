/* Chapitre X — route réformatrice (Vahl Gouverneur) : une paix fragile. Le procès du lance-flammes, l'enveloppe du Leader,
   la mission de Vahl, les fidèles de Karl à Vermillon. Plus court que la route radicale. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, rom, ducMort, vivant } = LC.c10;

  LC.scene("c10f_proces", { acte: 41, titre: "Le Procès", lieu: "salle-conseil", nomLieu: "Trières, le tribunal militaire, un mois après", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Un mois après la guerre, Vahl ouvre le premier procès. Il l'a voulu public : une salle de l'école allemande, des bancs pour quarante personnes, un sténographe."), N("Trois juges, deux de l'Administration civile et un officier de l'état-major qui n'a pas pris parti pendant les quatre jours."),
    N("Les accusés sont six. Les hommes du lance-flammes de la rue des Tanneurs. Quatorze maisons brûlées le premier matin, avec les familles réfugiées dans les caves."), N("Le sergent qui commandait la section s'appelle Marquardt. Il a vingt-six ans et une voix très calme."),
    N("Adelheid est citée comme témoin. Elle était dans la rue des Tanneurs le deuxième jour. Elle a vu les caves."),
    ENTRE("vahl", "neutre"),
    N("Vahl n'est pas juge. Il assiste au fond de la salle, assis, sans uniforme, comme un simple auditeur. Tout le monde sait qu'il est là."),
    V("Le président", "Oberleutnant Stein. Vous avez vu les caves de la rue des Tanneurs le deuxième jour. Dites au tribunal ce que vous avez vu."),
    V("Le sergent Marquardt", "Avant qu'elle réponde, je voudrais dire une chose. Nous avons exécuté l'ordre du Gouverneur, diffusé à la radio : éliminer la souillure."), V("Le sergent Marquardt", "Les maisons étaient tenues par les réformateurs. Nous ne savions pas qu'il y avait des familles dans les caves."),
    P("Il ne ment pas tout à fait. Il ne dit pas tout non plus. On entendait les enfants depuis la rue."),
    CHOIX([
      { t: "Dire exactement ce qu'elle a vu, y compris qu'on entendait les enfants depuis la rue.", tag: "Tout dire", effets: { alexandra: 2, traits: { lucidite: 1 }, drapeaux: { temoignage: "complet" } }, suite: [
        A("neutre", "Dix-neuf corps dans les caves des numéros 12 à 30. Des femmes et des enfants allemands, des familles d'ingénieurs. Les soupiraux donnaient sur la rue."), A("neutre", "Le premier matin, on entendait ce qui se passait dans les caves depuis le carrefour. J'y étais à sept heures. Les lance-flammes ont commencé à huit."),
        N("Le silence dans la salle. Marquardt ne la regarde pas."),
        V("Le président", "Merci, Oberleutnant.")
      ] },
      { t: "Dire ce qu'elle a vu dans les caves, sans affirmer ce qu'ils pouvaient entendre.", tag: "Les faits", effets: { traits: { discipline: 1 }, drapeaux: { temoignage: "prudent" } }, suite: [
        A("neutre", "Dix-neuf corps dans les caves des numéros 12 à 30. Des familles d'ingénieurs. Je ne peux pas dire ce que les hommes de la section savaient. Je peux dire que les soupiraux donnaient sur la rue."),
        V("Le président", "Merci, Oberleutnant. Le tribunal tirera ses conclusions.")
      ] }
    ]),
    N("Le verdict tombe le soir. Marquardt et deux de ses hommes : la mort. Les trois autres, qui portaient les réservoirs et n'ont pas actionné les lances : dix ans de travaux."),
    N("Dans la rue, devant l'école, une cinquantaine de soldats attendent. Des réformateurs, des radicaux ralliés."), N("Ils voulaient six condamnations à mort. Quand on leur annonce le verdict, ils ne disent rien. Ils se dispersent lentement, sans applaudir."),
    D("vahl", "neutre", "Ils trouvent ça trop doux. À Berlin, on trouvera ça trop lent. Les deux ont raison, et je n'ai pas d'autre méthode."),
    A("neutre", "Ils auraient préféré les fusiller eux-mêmes, Herr Gouverneur, le deuxième soir. C'est vous qui les en avez empêchés, par la radio."),
    D("vahl", "neutre", "Oui. Et maintenant je dois leur montrer que l'attente valait la peine. Sinon, la prochaine fois, ils ne m'écouteront plus."), D("vahl", "neutre", "Un procès est une promesse faite aux gens qui voulaient se venger. Il faut la tenir mieux qu'eux ne l'auraient fait."),
    SORT("vahl"),
    ALLER("c10f_paix")
  ]);

  LC.scene("c10f_paix", { acte: 42, titre: "La Paix", lieu: "village", nomLieu: "Le bourg de Vermillon, jour de marché", tenue: "colonie", garde: "faible", presents: [] }, [
    N("À Vermillon, la paix a une drôle de forme. La garnison a été reconstituée avec ce qu'il restait : douze anciens hommes de Karl, réintégrés après avoir signé une déclaration de loyauté, et huit réformateurs de la section de Fiedler."), N("Ils mangent à des tables séparées. Ils montent la garde par paires mélangées, sur ordre, et ne se parlent pas."),
    N("Le jour du marché, Adelheid traverse le bourg avec Alexandra. La nouvelle école allemande a rouvert. Le dispensaire aussi."), N("Sur la porte de la mairie, quelqu'un a cloué l'affiche de l'amnistie de Vahl ; quelqu'un d'autre a écrit dessus, au charbon, un seul mot : « Tiède »."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Ils ne se sont pas battus ici, " + appel(e) + ". Ils n'étaient même pas à Trières. Et ils se détestent quand même."),
    A("neutre", "Ils se détestent pour ce qu'ils auraient fait s'ils y avaient été. C'est plus difficile à pardonner que ce qu'on a vraiment fait : on ne peut pas le juger."),
    N("Devant l'auberge, une bousculade. Deux soldats de la garnison, un de chaque côté, et un troisième qui essaie de les séparer. Une table renversée, des marchandes qui reculent."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Le troisième, c'est Licht. Il s'est mis entre les deux sans arme, les mains ouvertes."), N("Il prend un coup de poing à la mâchoire, et ne le rend pas. Il attend que l'autre comprenne qu'il ne le rendra pas."),
      D("licht", "neutre", "C'est fini. Vous n'êtes ni l'un ni l'autre à Trières. Ici, il y a la duchesse qui regarde."),
      N("Les deux soldats voient Alexandra au coin de la rue, avec la préceptrice. Ils se redressent. Ils ramassent la table. Ils s'en vont chacun de leur côté."),
      N("Alexandra traverse la rue. Elle prend le menton de Licht dans sa main pour regarder sa mâchoire, devant tout le marché, sans se soucier de qui la voit."),
      D("alexandra", "neutre", "Tu aurais pu le rendre."),
      D("licht", "neutre", "Si je le rendais, il y en aurait un autre demain. Et c'est moi qu'on accuserait d'avoir choisi un camp."),
      EFFETS({ fn: rom("romLicht", 0.5) }),
      SORT("licht")
    ], [
      N("C'est le caporal Weiss qui les sépare, un des hommes de Fiedler. Il prend un coup de poing à la mâchoire et ne le rend pas."), N("Les deux autres voient la duchesse au coin de la rue, se redressent, et s'en vont chacun de leur côté.")
    ]),
    CHOIX([
      { t: "Punir les deux soldats, à égalité. Huit jours d'arrêt chacun.", tag: "À égalité", effets: { traits: { discipline: 1 }, colonie: 1 }, suite: [
        A("neutre", "Huit jours d'arrêt, tous les deux. Le même jour, la même cellule. Ils auront le temps de se parler."),
        P("Ils sortiront en se détestant un peu moins, ou un peu plus. Dans les deux cas, ils sauront que la règle est la même pour tous.")
      ] },
      { t: "Ne punir personne. Faire réparer la table par les deux, ensemble.", tag: "La table", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Personne aux arrêts. Ils répareront la table de l'auberge ensemble, demain, et ils paieront le vin renversé de leur solde. Moitié chacun."),
        D("alexandra", "neutre", "C'est ce que j'aurais décidé, pour deux paysans."),
        A("neutre", "Ce sont deux paysans, Sophie. En uniforme.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c10f_enveloppe")
  ]);

  LC.scene("c10f_enveloppe", { acte: 42, titre: "L'Enveloppe", lieu: "etude", nomLieu: "La chambre de la préceptrice, à Vermillon", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("De retour à Vermillon, elle ouvre enfin l'enveloppe de Berlin. Elle l'a gardée un mois dans sa malle, sous ses uniformes, sans y toucher."),
    N("Une seule feuille de papier épais, pliée en deux, à l'en-tête de la Chancellerie. Une écriture penchée, à l'encre noire, sans rature. La signature est celle d'un conseiller dont elle n'a jamais entendu le nom."),
    N("« Leutnant Stein. Le Gouverneur a écrit à Berlin, le dernier mois, que vous étiez la seule personne de Trières qui lui disait non sans chercher à lui plaire. Il trouvait cela reposant. »"),
    N("« Matthias Vahl aura besoin de cela plus que lui. Il n'a pas l'habitude qu'on le contredise : on l'a toujours trouvé trop raisonnable pour cela. Contredisez-le. Berlin lira vos rapports avec attention. »"),
    N("En dessous, une ligne dactylographiée, d'une autre machine, ajoutée après coup : « Copie pour information : E. Achenhaus, Direction générale. »"),
    P("Berlin m'écrit pour me dire de contredire le nouveau Gouverneur. Et la Direktorin Achenhaus a une copie de la lettre."),
    P("Elle n'est pas venue. Elle lit."),
    CHOIX([
      { t: "Montrer la lettre à Vahl.", tag: "Vahl", effets: { colonie: 1, traits: { discipline: 1 }, drapeaux: { lettreIo: "vahl" } }, suite: [
        P("Je la lui montrerai. Il doit savoir que la Direktorin lit son courrier avant lui. C'est la seule information de la lettre qui compte vraiment.")
      ] },
      { t: "La garder pour soi.", tag: "La garder", effets: { traits: { lucidite: 1 }, drapeaux: { lettreIo: "gardee" } }, suite: [
        P("Je la garde. Le jour où je contredirai Vahl, il vaut mieux qu'il ne sache pas que quelqu'un me l'a demandé.")
      ] },
      { t: "La montrer à Alexandra.", tag: "Alexandra", effets: { alexandra: 3, drapeaux: { lettreIo: "alexandra" } }, suite: [
        ENTRE("alexandra", "neutre"),
        N("Alexandra la lit deux fois. Elle s'arrête sur la dernière ligne, la dactylographiée."),
        D("alexandra", "neutre", e => "La femme aux cheveux gris, " + appel(e) + ". Celle dont le Gouverneur avait peur. Elle n'est pas venue, mais elle est là."),
        A("neutre", "Oui. Elle n'a pas besoin de venir."),
        SORT("alexandra")
      ] }
    ]),
    ALLER("c10f_mission")
  ]);

  LC.scene("c10f_mission", { acte: 43, titre: "La Mission", lieu: "bureau-gouverneur", nomLieu: "Le bureau du Gouverneur Vahl", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Une semaine plus tard, Vahl la fait venir à Trières. Il a pris le bureau de l'aile ouest."), N("Il n'a rien changé, sauf le portrait au mur : la carte du continent a été remplacée par un plan cadastral de la plaine de Trières, avec chaque parcelle numérotée."),
    ENTRE("vahl", "neutre"),
    SI(e => d(e).lettreIo === "vahl", [
      D("vahl", "neutre", "J'ai lu la lettre que vous m'avez montrée. Merci. Je savais qu'elle lisait le courrier de Berlin. Je ne savais pas qu'elle le signait."),
      D("vahl", "neutre", "Et le conseil de Berlin est bon. Je vous demanderai votre avis plus souvent. Vous me direz non quand il le faudra.")
    ]),
    D("vahl", "neutre", "Je vous nomme Oberleutnant, Stein, avec la responsabilité des affaires civiles du sud. Et j'ai une première mission pour vous."),
    D("vahl", "neutre", "La garnison de Vermillon était celle de Strategger. Ses hommes ont été réintégrés, faute de mieux : je n'ai pas assez de soldats pour remplacer tous ceux qui ont suivi le mauvais camp."), D("vahl", "neutre", "Mais certains ne se sont pas rendus avec leurs armes."),
    D("vahl", "neutre", "Un caporal rallié m'a écrit. Il y aurait une cache, quelque part dans le duché. Des fusils, une mitrailleuse, des grenades."), D("vahl", "neutre", "Et un sergent de Strategger, Hüttner, qui attend le prochain portail pour passer de l'autre côté et parler à Berlin, avec une autre version de la guerre."),
    D("vahl", "neutre", "Je les veux vivants. Je veux un procès, comme pour Marquardt. Si nous les tuons en secret, nous ne valons pas mieux que ce que nous avons combattu, et tout le monde le saura dans six mois."),
    A("neutre", "Et s'ils tirent les premiers, Herr Gouverneur ?"),
    D("vahl", "neutre", "Alors vous ferez ce que vous jugerez nécessaire, et vous me l'écrirez. Je ne vous demande pas tout dans vos rapports, Stein."), D("vahl", "neutre", "Je vous demande ce qui est utile, et ce que vous en pensez. Le reste, je préfère ne pas le savoir."),
    P("Le contraire exact de ce que demanderait la Direktorin Achenhaus, si elle était assise à ce bureau. Et elle lit déjà le courrier de cet homme."),
    SORT("vahl"),
    ALLER("c10f_vermillon")
  ]);

  LC.scene("c10f_vermillon", { acte: 44, titre: "Vermillon", lieu: "atelier-verrier", nomLieu: "L'atelier du verrier, au bourg", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("À Vermillon, elle commence par le verrier. Elle ne sait pas exactement pourquoi. Il voit passer tout le monde, depuis quatre ans, derrière ses vitres."),
    ENTRE("agent", "neutre"),
    EFFETS({ drapeaux: { agentNomme: true } }),
    N("Vogel la reçoit dans son atelier, le four allumé. Il lui sert un verre de vin du bourg, sans lui demander si elle en veut."),
    D("agent", "neutre", "Vous venez pour Hüttner. Le Gouverneur m'avait écrit que vous viendriez."),
    A("neutre", "Le Gouverneur vous écrit, Herr Vogel ?"),
    D("agent", "neutre", "Depuis deux ans. Je suis son correspondant à Vermillon. Le code de vos lettres, l'oiseau, c'était le mien bien avant d'être le vôtre."), D("agent", "neutre", "J'ai transmis vos rapports au Gouverneur précédent, et mes évaluations à Vahl. Ce n'était pas la même chose."),
    P("Quatre ans. Il m'évaluait pour Vahl pendant que je croyais qu'il m'évaluait pour le Gouverneur."),
    D("agent", "neutre", "Hüttner a enterré les armes sous le plancher du vieux moulin de Pierremont, celui qui a brûlé."), D("agent", "neutre", "Il y va le jeudi, avec cinq hommes, pour graisser les fusils. Mathis, mon apprenti, pêche là-bas. Il les a vus trois fois."),
    D("agent", "neutre", "Ils ne sont pas pressés. Ils attendent le portail du printemps. Ils pensent que Berlin préférera leur version à celle du Gouverneur, et ils n'ont peut-être pas tort."),
    CHOIX([
      { t: "« Qu'est-ce que vous voulez en échange ? »", tag: "Le prix", effets: { traits: { lucidite: 1 } }, suite: [
        A("neutre", "Qu'est-ce que vous voulez en échange, Herr Vogel ?"),
        D("agent", "neutre", "Rien. Je travaille pour le même homme que vous, maintenant. C'est reposant, pour une fois. Ah, si : que Mathis ne soit pas cité. Il a quatorze ans. Hüttner a de la mémoire.")
      ] },
      { t: "« Vous m'avez évaluée pendant quatre ans. Qu'avez-vous écrit ? »", tag: "L'évaluation", effets: { traits: { empathie: 0.5, lucidite: 0.5 } }, suite: [
        A("neutre", "Vous m'avez évaluée pendant quatre ans. Qu'avez-vous écrit sur moi ?"),
        D("agent", "neutre", "Que vous étiez devenue plus d'ici que de là-bas, et que vous ne le saviez pas. Que vous seriez de notre côté le jour venu, sans l'avoir décidé."), D("agent", "neutre", "Je me suis trompé sur un point : vous l'avez décidé. Dans un couloir, à quatre heures du matin."),
        P("Il savait ce que je ferais avant moi. C'est son métier.")
      ] }
    ]),
    SORT("agent"),
    ALLER("c10f_moulin")
  ]);

  LC.scene("c10f_moulin", { acte: 45, titre: "Le Moulin", lieu: "village-brule", nomLieu: "Le vieux moulin de Pierremont, jeudi soir", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Le jeudi suivant, à la tombée de la nuit. Le moulin brûlé de Pierremont, au bord de la Varenne."), N("Des murs noircis, la roue arrêtée, le toit effondré à moitié. Une lumière, à l'intérieur, au ras du plancher."),
    N("Adelheid a amené huit soldats de la garnison, choisis parmi les réformateurs de Fiedler."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht est venu aussi. Et Alexandra, qui a refusé de rester au château : le moulin est sur ses terres, et elle veut que les hommes de Hüttner le sachent."),
      N("Licht ne s'éloigne pas d'elle de plus de deux mètres. Il a pris le fusil le plus long et il se tient entre elle et le moulin, sans qu'on le lui ait demandé.")
    ], [
      N("Alexandra est venue aussi. Le moulin est sur ses terres, et elle veut que les hommes de Hüttner le sachent.")
    ]),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Ils sont six, " + appel(e) + ". J'ai compté les chevaux."),
    A("neutre", "Ils ont une mitrailleuse, sous le plancher. Si on entre, ils l'auront sortie avant qu'on soit à la porte."),
    CHOIX([
      { t: "Les appeler. Leur promettre un procès, comme celui de Marquardt.", tag: "Négocier", effets: { alexandra: 2, traits: { lucidite: 1 }, drapeaux: { moulin: "reddition" } }, suite: [
        A("neutre", "Sergent Hüttner ! Oberleutnant Stein. Le moulin est encerclé. Vous aurez un procès public à Trières, avec un défenseur. Vous direz votre version au tribunal. Comme Marquardt."),
        N("Un long silence. Puis une voix, à l'intérieur."),
        V("Le sergent Hüttner", "Marquardt a pris la mort, Stein. C'est ça, votre procès ?"),
        A("neutre", "Trois sur six. Les trois autres sont vivants. C'est mieux que ce que votre Directrice aurait fait, si elle était sortie du miroir."),
        N("Encore un silence. Puis la lumière s'éteint. La porte s'ouvre. Hüttner sort le premier, les mains sur la tête, suivi de ses hommes."),
        V("Le sergent Hüttner", "Je viens parce que vous avez dit « Directrice ». Vous savez qu'elle existe. Ça veut dire que vous savez qu'elle peut encore venir. Gardez ça en tête, Oberleutnant.")
      ] },
      { t: "Donner l'assaut par la roue, en silence, avant qu'ils ne sortent la mitrailleuse.", tag: "Assaut", effets: { colonie: 1, traits: { discipline: 1 }, drapeaux: { moulin: "assaut" } }, suite: [
        N("Par la roue du moulin, dans l'eau jusqu'à la taille, les quatre meilleurs soldats et elle. La trappe de la meule. Le plancher."),
        EFFET("tir"),
        N("Deux des hommes de Hüttner meurent avant d'avoir touché leur fusil. Les quatre autres se rendent."), N("Hüttner est blessé à la jambe. Il regarde le plancher arraché, la mitrailleuse encore dans sa toile huilée."),
        EFFET("mort"),
        V("Le sergent Hüttner", "Vahl voulait un procès, je suppose. Il en aura quatre sur six. C'est son chiffre habituel.")
      ] },
      { t: "Laisser Alexandra leur parler. C'est sa terre.", tag: "Alexandra", effets: { alexandra: 4, traits: { empathie: 1 }, drapeaux: { moulin: "alexandra" } }, suite: [
        N("Alexandra s'avance jusqu'à la lumière de la lanterne, à dix mètres de la porte. Licht fait un pas avec elle, puis un autre. Elle lui fait signe de rester. Il ne reste pas."),
        D("alexandra", "neutre", "Sergent Hüttner. Je suis la duchesse de Vermillon. Ce moulin est à moi. Il a déjà brûlé une fois. Je ne veux pas qu'il brûle une deuxième fois."),
        D("alexandra", "neutre", "Sortez, et je témoignerai à votre procès que vous vous êtes rendus sur mes terres sans tirer. Restez, et l'Oberleutnant fera ce qu'elle sait faire."),
        N("Hüttner sort, cinq minutes plus tard. Il ne regarde pas Adelheid. Il regarde Alexandra, longtemps, avec une sorte de curiosité."),
        V("Le sergent Hüttner", "Le Gouverneur disait que vous le citiez contre lui-même. Il ne mentait pas."),
        EFFETS({ fn: rom("romLicht", 0.5) })
      ] }
    ]),
    SI(vivant, [SORT("licht")]),
    SORT("alexandra"),
    ALLER("c10f_lettre")
  ]);

  LC.scene("c10f_lettre", { acte: 45, lieu: "etude", nomLieu: "L'étude, une semaine plus tard", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Une semaine plus tard, une lettre de Vahl. Écrite à la main, deux pages, avec des ratures. Il remercie pour le moulin. Hüttner et ses hommes seront jugés au printemps."),
    N("Au bas de la deuxième page, un paragraphe ajouté d'une autre encre, plus serré, comme écrit tard le soir."),
    N("« Berlin a répondu à mon rapport sur les procès. Berlin approuve. Mais Berlin fait savoir que la Directrice générale Achenhaus inspectera la Colonie à la prochaine ouverture du portail, au printemps, " + "“pour s'assurer que la clémence n'a pas été confondue avec la faiblesse”. »"),
    N("« Je vous demande de préparer Vermillon à cette visite. Je ne sais pas encore ce que cela veut dire. Vous le saurez peut-être mieux que moi. — M. V. »"),
    P("Au printemps. Elle vient voir si Vahl tient. Elle viendra aussi voir qui l'a aidé à tenir."),
    EFFETS({ drapeaux: { fin10: "vahl" } }),
    FIN("c11_debut")
  ]);
})();
