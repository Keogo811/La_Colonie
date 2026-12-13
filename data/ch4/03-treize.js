/* Chapitre IV — Les années : treize ans. La sécheresse, la lettre de Trières, le premier raid targaien. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, blessee, lotharLa, appel, Appel } = LC.c4;

  LC.scene("c4_treize", { acte: 15, lieu: "champs-secs", nomLieu: "Le chemin de ronde, les treize ans", garde: "faible", presents: ["alexandra:neutre"] }, [
    EFFETS({ drapeaux: { ageAlex: 13 } }),
    N("Le deuxième été sans pluie. Du chemin de ronde, on voit les champs du bas passer du vert au jaune, puis du jaune au brun, en six semaines."),
    N("Alexandra a treize ans. Elle est montée sur le chemin de ronde sans demander la permission, ce qu'elle fait maintenant sans y penser. Elle est presque aussi grande que sa préceptrice."),
    SI(e => d(e).equitation === "dure", [N("Elle a les mains calleuses de la bride. Elle monte Braise à cru jusqu'au bourg et retour, et le maître d'écurie a cessé de protester.")]),
    SI(e => d(e).equitation === "douce", [N("Elle sent le cheval. Braise la suit dans la cour comme un chien, et elle lui parle plus qu'aux gens.")]),
    D("alexandra", "neutre", e => "Le puits du bourg est à sec, " + appel(e) + ". Ils montent chercher l'eau au château, avec des seaux. Papa a dit oui. L'intendant a dit que la citerne tiendra jusqu'en septembre. Pas après."),
    D("alexandra", "inquiet", "Tu as déjà vu ça ? Chez toi ?"),
    P("Chez moi. La plaine grise après la guerre. La terre qui ne donnait plus rien parce que la cendre était tombée dessus pendant trois ans."),
    CHOIX([
      { t: "« Oui. Après la guerre. La terre était morte. On l'a ressuscitée, champ par champ. »", tag: "Confidence", effets: { alexandra: 4, soupcons: 2, traits: { empathie: 1, lucidite: 1 }, drapeaux: { confidenceTerre: true } }, suite: [
        A("neutre", "Oui. Après la guerre, chez moi, la terre était morte. Pas sèche : morte. Quelque chose était tombé du ciel et l'avait empoisonnée."),
        D("alexandra", "surprise", "Quelque chose du ciel ?"),
        A("neutre", "Des cendres. Pendant des années. On a enlevé la terre à la pelle, une paume de profondeur, sur des lieues. On en a rapporté d'ailleurs. Mon père a fait ça. Avec une seule jambe."),
        SI(e => d(e).motHambourg || d(e).hambourgMontre, [D("alexandra", "neutre", "C'est à Hambourg ? La ville du film ?"), A("neutre", "Autour. Oui.")]),
        D("alexandra", "triste", "Ici, c'est pas la cendre. C'est juste le ciel qui oublie de pleuvoir."),
        A("neutre", "Alors c'est plus simple. Il suffit de survivre jusqu'à ce qu'il s'en souvienne."),
        P("Je viens de lui dire que mon pays a reçu du poison du ciel. Elle n'a pas demandé qui l'avait lancé. Elle le demandera.")
      ] },
      { t: "« Les sécheresses passent. Les seigneurs qui les gèrent mal, non. »", tag: "Leçon", effets: { traits: { lucidite: 2 }, alexandra: 1 }, suite: [
        A("neutre", "Les sécheresses passent, jeune duchesse. Ce qu'on retient, c'est ce que le seigneur a fait pendant."),
        D("alexandra", "determination", "Papa ne fait rien. Il attend que ça passe."),
        A("neutre", "Il donne l'eau de sa citerne. C'est quelque chose."),
        D("alexandra", "neutre", "C'est pas assez. Il faudrait des canaux. Le fleuve n'est qu'à deux lieues. Si on creusait…"),
        A("neutre", "Avec quels bras ? Quarante hommes sont partis pour Reyon."),
        N("Alexandra ne répond pas. Elle regarde le fleuve, au loin, qui coule tranquillement entre des champs morts."),
        P("Elle voit la solution, et elle voit qu'on ne peut pas la faire. C'est le début de la colère des gens qui gouvernent.")
      ] },
      { t: "Mentir. « Jamais. Chez moi, il pleut tout le temps. »", tag: "Couverture", effets: { soupcons: -2, alexandra: -1 }, suite: [
        A("neutre", "Jamais. Chez moi, il pleut tout le temps. Les gens se plaignent du contraire."),
        D("alexandra", "moue", "Tu mens. Tu fais la bouche, quand tu mens. Un tout petit peu, à gauche."),
        P("…Je fais la bouche."),
        A("neutre", "Qui vous a appris ça ?"),
        D("alexandra", "joie", "Toi. Tu m'as dit de regarder les visages pendant les audiences de papa. Je regarde aussi le tien."),
        P("Treize ans, et elle lit mes mensonges sur ma bouche. Il faudra que je réapprenne à mentir devant elle. Ou que j'arrête.")
      ] }
    ]),
    N("En bas, sur la route du bourg, une file de femmes monte vers le château avec des seaux vides. Elles ne parlent pas. On entend les anses grincer."),
    SORT("alexandra"),
    ALLER("c4_lettre_trieres")
  ]);

  LC.scene("c4_lettre_trieres", { acte: 15, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Trières", garde: "faible", presents: [] }, [
    N("La lettre de son frère arrive en août, par le colporteur. Le papier n'est plus le même : épais, blanc, avec un en-tête imprimé qu'on a découpé aux ciseaux."),
    EFFET("lettre"),
    N("Ma chère sœur,"),
    N("Je t'écris de Trières. Les montagnes sont plus hautes que tout ce que tu m'avais raconté. On voit la plaine du haut de la caserne, et le soir les feux de la vallée, très loin."),
    N("La semaine dernière, le Gouverneur a passé la revue de notre promotion. Il s'est arrêté devant moi. Il connaissait mon nom. Il connaissait le tien."),
    N("Il a dit que tu étais « notre institutrice chez les barbares », et tout le monde a ri, et lui aussi. Puis il a dit que tu faisais le travail le plus important de la Colonie, et plus personne n'a ri."),
    SI(e => d(e).frereDissuade, [N("Tu m'avais dit de ne pas me presser. Je ne t'ai pas écouté. Pardon. Je voulais être près de toi.")]),
    SI(e => d(e).demandePere, [N("Père a eu un médecin. Un vrai, de la Colonie, qui est venu de la ville. Il tousse moins. Il dit qu'il ne sait pas pourquoi on lui fait cette faveur.")]),
    N("Ton frère qui t'adore."),
    EFFET("lettre-fin"),
    P("Le Gouverneur connaît le nom de mon frère. Il s'est arrêté devant lui. Il a fait rire une promotion, puis il l'a fait taire."),
    P("Il me montre qu'il a mon frère sous la main. Et il me le montre avec un compliment. C'est sa manière de signer."),
    SI(e => d(e).demandePere, [P("Et Père a eu un médecin. La faveur, c'est moi qui l'ai demandée. Le prix, ce n'est pas moi qui le fixerai.")]),
    CHOIX([
      { t: "Répondre avec fierté. Pour le Gouverneur qui lira aussi.", tag: "Loyauté", effets: { colonie: 3, famille: 2 }, suite: [
        N("Elle écrit : « Je suis fière de toi. Sers bien. Le Gouverneur est un grand homme et un grand Allemand. Ce qu'il dit de moi, je le mérite chaque jour. »"),
        P("Un grand homme et un grand Allemand. Il aime qu'on lui parle du pays. Il aime qu'on lui parle de lui comme d'un morceau du pays.")
      ] },
      { t: "Répondre à son frère seulement. Des souvenirs, la maison, rien sur la Colonie.", tag: "Famille", effets: { famille: 4, colonie: -1, traits: {} }, suite: [
        N("Elle écrit des choses qu'elle n'avait pas écrites depuis des années. Le poêle de la cuisine. Les dessins qu'il glissait dans ses lettres quand il avait six ans. La prothèse de Père qui grinçait l'hiver."),
        N("Pas un mot sur le Gouverneur. Pas un mot sur la vallée."),
        P("Le bureau de censure trouvera ça mièvre. Mon frère, lui, la gardera dans sa poche.")
      ] },
      { t: "Glisser dans les marges : « Frère : affectation loin de Vermillon, si possible. »", tag: "Protection", effets: { famille: 2, colonie: -3, soupcons: 1, drapeaux: { frereEloigne: true } }, suite: [
        N("Dans la marge, une montagne et un oiseau qui s'envole. Personne n'a jamais utilisé ces deux signes ensemble. Elle compte sur quelqu'un pour comprendre."),
        P("Je ne veux pas de mon frère dans cette vallée. Pas quand elle commencera à brûler pour de bon.")
      ] }
    ]),
    ALLER("c4_targaiens")
  ]);

  LC.scene("c4_targaiens", { acte: 15, lieu: "camp-refugies", nomLieu: "Sous les murs du château, l'hiver des treize ans", garde: "forte", presents: [] }, [
    N("L'hiver des treize ans, les Targaiens descendent plus loin qu'ils ne sont jamais descendus. Ils passent la rivière du sud à gué, gelée, et ils brûlent deux hameaux à une journée du château."),
    N("Les survivants arrivent au matin, avec ce qu'ils ont pu porter. Ils s'installent sous les murs, contre la pierre, là où le vent tape moins."),
    N("Alexandra vient chercher sa préceptrice dans l'étude, en courant. Elle n'a pas pris de manteau."),
    ENTRE("alexandra", "peur"),
    D("alexandra", "peur", e => appel(e) + ", viens. Il y a un enfant. Il a une flèche dans le bras depuis trois jours. Le guérisseur dit qu'il faut couper. Sa mère crie."),
    N("En bas, sous un abri de toile, un garçon de huit ou neuf ans. Le bras gauche noir jusqu'au coude, gonflé, brûlant. Une odeur douce, écœurante, qu'Adelheid connaît."),
    ENTRE("villageoise", "larmes"),
    D("villageoise", "larmes", "Ma dame, ma dame, ne les laissez pas lui couper le bras. C'est son bras d'ouvrage. Qu'est-ce qu'il fera, avec un bras ?"),
    P("La gangrène a commencé. Couper au-dessus du coude, aujourd'hui, et il a une chance. Demain, il n'en a plus."),
    SI(blessee, [P("Ma main gauche. Ce que ça fait, quand quelqu'un décide à votre place de ce qu'on garde.")]),
    CHOIX([
      { t: "La pharmacie de la Colonie. Les comprimés blancs. Le garder en vie, et son bras peut-être.", tag: "Miracle", si: e => !!d(e).pharmacie || !!d(e).sulfamides, effets: { alexandra: 5, soupcons: 5, traits: { empathie: 2 }, colonie: -1, drapeaux: { garconSauve: "bras" } }, suite: [
        N("Elle monte chercher la boîte de fer. Elle redescend avec un tube de verre, un couteau qu'elle a fait bouillir, et de l'eau-de-vie."),
        N("Elle ouvre la plaie, nettoie, enlève ce qui est mort. Le garçon hurle jusqu'à ce qu'il s'évanouisse. Elle écrase deux comprimés dans la plaie, en fait avaler deux autres."),
        EFFET("sang"),
        N("Trois jours de fièvre. Le quatrième, le noir recule. Le septième, le garçon bouge les doigts."),
        D("villageoise", "larmes", "Une sorcière. Une bonne sorcière. Que Dieu vous bénisse, ma dame étrangère."),
        N("Le guérisseur du château vient voir. Il regarde la plaie, puis la préceptrice, puis le tube de verre vide qu'elle n'a pas pensé à cacher."),
        P("La poudre blanche du QG. Il en parlera au chapelain, le chapelain à la Duchesse. « La poudre de l'étrangère. » Un enfant garde son bras, et j'ai un nouveau secret à porter."),
        D("alexandra", "surprise", "Comment tu as fait ? C'était quoi ?"),
        A("neutre", "Un remède de chez moi. Ne demandez pas lequel.")
      ] },
      { t: "Couper. Proprement, maintenant, de ses mains. Le guérisseur tremble trop.", tag: "Nécessité", effets: { alexandra: 2, soupcons: 3, traits: { discipline: 2, empathie: 1 }, drapeaux: { garconSauve: "ampute" } }, suite: [
        A("neutre", "Le guérisseur tremble. Donnez-moi sa scie. Tenez la mère dehors."),
        D("alexandra", "peur", "Tu… tu sais faire ça ?"),
        A("neutre", "Tenez-lui la tête. Parlez-lui. Ne regardez pas mes mains, regardez ses yeux."),
        N("Alexandra tient la tête du garçon. Elle lui parle de Braise, de l'étoile blanche sur le front de Braise. Elle ne regarde pas les mains."),
        EFFET("decoupe"),
        N("Le bras tombe dans le seau. Adelheid cautérise au fer rouge, ligature avec du fil de soie de la couturière. Moins d'une minute. Le garçon ne s'est pas réveillé."),
        N("Il vit. Il aura une manche vide. Sa mère ne remercie personne. Elle a vu le bras dans le seau."),
        P("Le centre nous apprenait à couper des membres sur des cochons morts. Je ne pensais pas que je le ferais un jour devant une enfant de treize ans qui raconte une histoire de cheval."),
        D("alexandra", "larmes", e => "Tu l'as sauvé. Hein, " + appel(e) + " ? Tu l'as sauvé ?"),
        A("neutre", "Il vivra. Ce n'est pas la même chose, mais c'est déjà ça.")
      ] },
      { t: "Laisser le guérisseur. Une préceptrice ne coupe pas les bras.", tag: "Couverture", effets: { soupcons: -3, alexandra: -4, traits: { discipline: 1, empathie: -1 }, drapeaux: { garconMort: true } }, suite: [
        A("neutre", "Ce n'est pas mon métier, jeune duchesse. Le guérisseur sait ce qu'il fait."),
        N("Le guérisseur ne sait pas. Il hésite un jour de trop, parce que la mère crie. Quand il se décide, le noir a passé l'épaule."),
        N("Le garçon meurt le cinquième jour, au matin, sous l'abri de toile. On l'enterre au pied du mur, dans la terre gelée, à la pioche."),
        D("alexandra", "larmes", "Tu savais. Tu as regardé son bras, et tu savais. Je l'ai vu."),
        P("Elle a vu. Elle lit mon visage, maintenant."),
        A("neutre", "Je savais qu'il allait peut-être mourir. Je ne pouvais pas le sauver sans me trahir."),
        D("alexandra", "colere", "Te trahir comment ? Tu es préceptrice !"),
        P("Exactement.")
      ] }
    ]),
    SORT("villageoise"),
    N("Le capitaine fait une sortie avec vingt hommes. Il revient deux jours plus tard avec trois chevaux targaiens et un prisonnier : un homme immense, roux de barbe, avec des tresses et des peaux sur les épaules, qui ne parle pas la langue du pays."),
    N("On le pend sur la place du bourg, pour l'exemple. Alexandra regarde depuis la fenêtre de l'étude. Elle ne détourne pas les yeux."),
    D("alexandra", "neutre", "Ils viennent parce qu'ils ont froid. C'est ce que dit le maître d'écurie. Chez eux, l'hiver, il n'y a rien. Alors ils descendent."),
    D("alexandra", "determination", "Si on leur donnait de la place, l'hiver, peut-être qu'ils ne brûleraient rien."),
    P("Treize ans. Elle vient de trouver, seule, l'idée qui nous ferait gagner ce duché. Personne ne l'écoutera. Pas encore."),
    EFFETS({ drapeaux: { ideeTargaiens: true } }),
    SORT("alexandra"),
    ALLER("c4_duc")
  ]);
})();
