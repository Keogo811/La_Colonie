/* Chapitre XIV — acte 68 : le col de la frontière. Romen a avancé un poste de trois kilomètres. Adel négocie avec le Légat Severan,
   dans la neige, devant la porte de bronze. drapeaux.c14.col : 'ferme', 'echange', 'commission' ou 'menti'. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lie } = LC.c13;
  const { K, k } = LC.c14;
  const clovisLa = e => K(e).clovis === "avec";

  LC.scene("c14r_col", { acte: 68, titre: "Le Col", lieu: "station-radio", nomLieu: "La tour est, le 20 décembre", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Le 20 décembre, la Direktorin appelle à onze heures moins dix, comme d'habitude. Il neige depuis la veille. L'antenne a pris du givre et la voix arrive par morceaux."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. Romen a construit une tour en bois au col de la frontière, à trois kilomètres en deçà de la borne. Douze chevaliers, une quarantaine d'arbalétriers, un drapeau. Le poste de la Colonie les regarde faire depuis le 2."),
    V("La Direktorin Achenhaus", "Le Légat Severan est de l'autre côté. Il demande à parler à quelqu'un qu'il connaît. Il vous connaît. Vous serez au col le 3 janvier. Vous me rapporterez la tour, ou une raison."),
    V("La Direktorin Achenhaus", "Je n'ai pas besoin d'une guerre en janvier. J'en aurai une en été. Fin."),
    N("Il faut onze jours pour aller du sud au col en hiver : la route neuve, Trières, puis la route du nord, qui monte pendant deux jours à travers les terres annexées. Adelheid part le 23 avec un camion, six soldats de la garnison et un sac de couchage en duvet de Trières."),
    SI(clovisLa, [
      ENTRE("clovis", "neutre"),
      N("Clovis vient aussi, avec le manteau de laine. Il a un carnet dans lequel il note les noms des villages, en deux langues quand il y a un panneau. Dans les terres annexées, il y a toujours un panneau."),
      D("clovis", "neutre", e => "Ils ont rebaptisé les villages, " + appel(e) + ". Celui-là s'appelait Morvaux. Maintenant c'est Morwald. Les gens disent encore Morvaux. Les enfants disent Morwald."),
      SORT("clovis")
    ]),
    LIEU("col-hiver"),
    N("Le poste de la Colonie est une maison de douane en briques, avec un poêle, une radio et quatorze hommes. Le lieutenant qui le commande a trente ans, une barbe de trois semaines et un chien du pays qu'il a appelé Bismarck."),
    ENTRE("lieutenant", "neutre"),
    D("lieutenant", "neutre", "Bienvenue au bout du monde, Oberleutnant. Là-haut, c'est leur tour. Ils l'ont montée en neuf jours, avec du bois coupé de notre côté. On a compté les troncs. Quarante et un."),
    D("lieutenant", "neutre", "Les gens d'ici étaient au prince de Haute-Marche, avant. Quatre ans qu'on les a annexés. Ils paient l'impôt en marks d'occupation, ils envoient leurs fils à l'école de Morwald, et ils vendent du fromage aux chevaliers de Romen par-dessus la borne. Tout le monde est content. Personne n'est d'accord."),
    D("lieutenant", "neutre", "Le vieux prince est mort l'an dernier dans son château, qui est une caserne maintenant. Il avait gardé deux pièces. On l'a enterré avec les honneurs. Le Gouverneur avait envoyé une couronne."),
    N("Le chien s'est couché contre le poêle. C'est un bâtard de berger, gris et noir, avec une oreille qui ne se relève pas."),
    A("neutre", "Votre chien, Leutnant. Changez-lui son nom avant qu'on l'entende à Trières. Un chien de montagne qui porte le nom du Chancelier de fer, on y verra un affront. Des hommes sont partis au bataillon de travail pour moins que ça."),
    D("lieutenant", "neutre", "Le commissaire qui est passé en octobre m'a dit la même chose, en criant plus fort. Il a fait un rapport. Depuis, sur le registre du poste, le chien s'appelle Hund. Les hommes l'appellent toujours Bismarck. Lui, il vient quand on siffle."),
    SORT("lieutenant"),
    ALLER("c14r_severan")
  ]);

  LC.scene("c14r_severan", { acte: 68, lieu: "col-hiver", nomLieu: "Le col de la frontière, le 3 janvier", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La rencontre a lieu à la borne, entre la tour de Romen et la maison de douane, sous une tente que les gens de Romen ont dressée la veille. Il y a un brasero, deux tabourets pliants, une carafe de vin chaud. Il fait moins quatorze."),
    ENTRE("legat", "neutre"),
    N("Le Légat Severan est arrivé en litière jusqu'à cent mètres, puis à pied, appuyé sur un domestique. Il s'assoit lentement, en dépliant sa mauvaise jambe avec les deux mains."),
    D("legat", "neutre", "Oberleutnant Stein. Deux fois en quatre mois. L'empereur va croire que nous sommes amis."),
    D("legat", "neutre", "Je vais vous dire pourquoi la tour est là, puisque votre Direktorin ne vous l'a pas dit. La borne a été déplacée il y a cinq ans, par votre Gouverneur, de trois kilomètres vers nous. Nous avons protesté une fois. Il nous a montré un char. Nous avons remis la borne où elle était. Nous n'avons pas de char. Nous avons une tour."),
    P("Il a peut-être raison. Le Gouverneur déplaçait les bornes comme d'autres déplacent les meubles. Personne n'a jamais vérifié, parce que personne n'avait le droit de vérifier."),
    D("legat", "neutre", "Les chevaliers de Valdris qui arrivent chez nous n'ont plus d'armure. Ils l'ont vendue en route pour manger. Ils racontent la plaine. À la cour, on les écoute, puis on les envoie dormir à l'écurie, parce qu'il n'y a plus de place au palais. L'empereur n'aime pas les écuries pleines de princes. Il trouve que ça fait désordre."),
    SI(e => K(e).clovis === "avec", [
      ENTRE("clovis", "neutre"),
      D("legat", "neutre", e => "Et voici le frère de " + reine(e) + ". L'héritier. L'empereur a un petit-fils un peu plus âgé que vous, jeune homme. Il lit beaucoup. Vous liriez ensemble, peut-être, un jour."),
      N("Clovis ne répond pas. Il a rougi jusqu'aux oreilles. Il regarde Adelheid, qui ne le regarde pas."),
      SORT("clovis")
    ]),
    D("legat", "neutre", "Alors. Qu'est-ce que vous me proposez, pour ma tour ?"),
    CHOIX([
      { t: "« Vous la démontez avant le 10. Sinon, le char de Trières montera la démonter lui-même, avec ce qu'il y a dedans. »", tag: "L'ultimatum", effets: { fn: et(k("eva", 2), k("romen", 2), e => { K(e).col = "ferme"; }) }, suite: [
        A("neutre", "Vous la démontez avant le 10 janvier, Légat. Sinon, le char de Trières montera la démonter, avec ce qu'il y a dedans. Je n'ai pas d'autre proposition."),
        D("legat", "neutre", "Il montera, je n'en doute pas. Vous êtes des gens qui font ce qu'ils disent. C'est très reposant, d'une certaine façon."),
        N("Le 9 janvier, la tour est démontée. Les chevaliers emportent les troncs. Le 11, à la cour de Romen, l'empereur lit devant ses barons la lettre où son Légat raconte la menace, mot pour mot. On applaudit. Quelqu'un tient le compte des applaudissements."),
        P("Il avait besoin d'une phrase. Je la lui ai donnée. C'est ce que la Direktorin voulait aussi : qu'on voie que la Colonie ne recule pas. Chacun aura ce qu'il voulait.")
      ] },
      { t: "« La tour recule jusqu'à l'ancienne borne. En échange, vos marchands de sel passent sans le péage de la Colonie jusqu'à l'été. »", tag: "L'échange", effets: { fn: et(k("eva", -1), k("romen", 1), k("pays", 1), e => { K(e).col = "echange"; }) }, suite: [
        A("neutre", "La tour recule jusqu'à l'ancienne borne, celle d'avant le Gouverneur. Personne ne la dépasse. En échange, vos mulets de sel passent sans le péage de la Colonie jusqu'au 1er juillet."),
        D("legat", "neutre", "Le sel. Vous êtes la première personne de votre camp à me parler de sel au lieu de chars. Je le dirai à l'empereur. Je ne sais pas s'il le prendra bien."),
        N("La tour recule de trois kilomètres en une semaine. Les mulets passent. À Vermillon, le prix du sel baisse de trois sous en février. La Direktorin apprend l'accord par le rapport du lieutenant du poste, qui l'a recopié de la main du Légat, en latin, avant le vôtre.")
      ] },
      { t: "« Une commission des bornes au printemps : vos arpenteurs, les nôtres, les vieux registres. D'ici là, personne ne bouge. »", tag: "La commission", effets: { traits: { lucidite: 0.5 }, fn: et(k("eva", -2), e => { K(e).col = "commission"; }) }, suite: [
        A("neutre", "Une commission des bornes. En avril, quand la neige aura fondu. Vos arpenteurs, les nôtres, les registres des deux côtés. D'ici là, la tour reste où elle est, et personne n'y ajoute un tronc."),
        D("legat", "neutre", "En avril. Vous savez comme moi ce qu'il y aura en avril."),
        A("neutre", "Des arpenteurs. Si vous les envoyez."),
        D("legat", "neutre", "Je les enverrai. Ils mesureront. Peut-être même qu'ils mesureront juste. Ce serait une première."),
        N("Personne ne gagne rien. Personne ne perd rien. La tour reste, avec son drapeau, gelé raide dans le vent du nord.")
      ] },
      { t: "Laisser la tour, et écrire à Trières que la borne a toujours été là. Le Gouverneur est mort, personne ne vérifiera.", tag: "Le rapport", effets: { fn: et(k("romen", 2), e => { K(e).col = "menti"; }) }, suite: [
        A("neutre", "Gardez votre tour, Légat. J'écrirai que la borne a toujours été là, et que la tour est de votre côté. Vous me devrez ça."),
        D("legat", "neutre", "Je vous devrai ça. Je n'oublie pas mes dettes. L'empereur non plus. C'est même tout ce qu'il retient."),
        P("Le lieutenant du poste a compté quarante et un troncs coupés de notre côté. Il a un carnet. Il faudra que son carnet dise la même chose que mon rapport.")
      ] }
    ]),
    N("Avant de partir, le Légat se fait aider pour se lever. Il reste debout un moment, les deux mains sur sa canne, à regarder la vallée du côté de la Colonie, les cheminées de Morwald, le camion."),
    D("legat", "neutre", e => "Saluez " + reine(e) + " pour moi. Elle reçoit beaucoup de courrier, l'hiver, j'imagine. On s'ennuie tant, dans les châteaux, l'hiver."),
    SORT("legat"),
    P("Il ne dit jamais rien pour rien. Il a dit ça pour que je l'entende, ou pour que je l'entende trop tard."),
    LIEU("station-radio"),
    N("Le soir même, de la maison de douane, Adelheid appelle Trières. La Direktorin prend la communication à minuit vingt. Elle ne dort pas, ou elle ne dort pas là où on croit."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => ({
      ferme: "Une menace. Elle sera dans tous les discours de Romen d'ici le printemps. Ils en avaient besoin, vous la leur avez donnée, et la tour est démontée. Je préfère ça. Fin.",
      echange: "Le sel. Vous avez acheté trois kilomètres avec du sel qui ne vous appartenait pas. C'est habile, et ce n'est pas à vous de le faire. Le péage était à moi. Fin.",
      commission: "Une commission. En avril. Vous avez acheté trois mois avec des arpenteurs. Je n'avais pas besoin de trois mois, Stein. J'avais besoin d'une tour en moins. Fin.",
      menti: "La borne a toujours été là. Bien. Je classe. Fin."
    })[K(e).col]),
    SI(e => K(e).col === "menti", [
      P("Elle a dit « je classe ». Elle ne classe jamais rien. Elle range.")
    ]),
    ALLER("c14r_anniversaire")
  ]);
})();
