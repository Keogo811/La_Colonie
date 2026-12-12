/* Chapitre I — scènes 5 à 7 : le verdict, les parents seuls, la première nuit. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c1_verdict', { acte: 1, lieu: 'bureau', nomLieu: 'Cabinet du Duc', garde: 'forte', presents: [] }, [
    N('Il fait nuit quand on vient la chercher.'),
    N('Un garde la conduit à travers trois couloirs et deux escaliers. Les torches crachent une lumière rousse. Au loin, quelques chants d\'ivrognes : la fête s\'éteint dans les cours.'),
    P('Escalier en colimaçon, sens horaire. Dix-neuf marches. Une porte basse à gauche, gardée. Une fenêtre sans barreaux à mi-hauteur.'),
    P('Je compte sans y penser. Je ne sais plus faire autrement.'),
    N('Le cabinet sent la cire et le parchemin. Des registres jusqu\'au plafond. Une seule chandelle sur la grande table.'),
    ENTRE('duc', 'fatigue'),
    ENTRE('duchesse', 'mepris'),
    N('Le Duc a ôté sa chaîne d\'or. Il paraît plus vieux sans elle. La Duchesse est debout près de la fenêtre noire, les bras croisés sous son voile.'),
    D('duc', 'fatigue', 'Asseyez-vous, mademoiselle Stein.'),
    CHOIX([
      { t: 'S\'asseoir.', effets: { rel: { duc: 1 } }, suite: [
        N('Elle s\'assoit, le dos droit, les mains sur les genoux.'),
        D('duc', 'neutre', 'Bien. Au moins, quelqu\'un m\'obéit ce soir.')
      ] },
      { t: 'Rester debout, les mains derrière le dos.', effets: { soupcons: 2, traits: { discipline: 0 }, drapeaux: { resteDebout: true } }, suite: [
        A('neutre', 'Je préfère rester debout, Monseigneur.'),
        N('Les mains jointes derrière le dos, les talons serrés. Un réflexe.'),
        D('duchesse', 'mepris', 'On se croirait devant un soldat.'),
        P('Idiote. Mains devant. Trop tard.', 'colere')
      ] }
    ]),
    D('duc', 'neutre', 'J\'ai reçu onze candidats. Dix m\'ont parlé de Reyon, de Dieu ou de leurs mérites.'),
    D('duc', 'neutre', 'Vous êtes la seule qui m\'ait parlé de ma fille.'),
    D('duchesse', 'colere', 'Elle a parlé de se tenir droite, Claude. C\'est ce qu\'on dit aux chevaux.'),
    D('duc', 'neutre', 'Et Alexandra n\'a regardé qu\'elle de tout le banquet.'),
    N('Un silence. Le Duc pose les deux mains à plat sur la table.'),
    D('duc', 'neutre', 'Vous aurez la charge, mademoiselle Stein. À l\'essai.'),
    P('Oui.', 'neutre'),
    P('Rien sur le visage. Rien. Mais à l\'intérieur, quelque chose se desserre qui était serré depuis la Colonie.'),
    D('duc', 'neutre', 'Il y a des conditions.'),
    D('duc', 'neutre', 'La nourrice d\'Alexandra assistera à vos leçons. Les premières semaines, au moins.'),
    D('duc', 'neutre', 'Vos courriers passeront par mon cabinet. Je ne vous cache pas que je les ferai lire.'),
    D('duc', 'neutre', 'Et vous logerez dans l\'aile des études, près de la salle de classe. Pas dans l\'aile des invités.'),
    P('Une chambre de domestique. Un chaperon. Une censure. Il ne me fait aucune confiance, et il me le dit en face.'),
    P('C\'est presque honnête.'),
    CHOIX([
      { t: 'Tout accepter, sans discuter.', effets: { soupcons: -4, rel: { duc: 1 } }, suite: [
        A('neutre', 'J\'accepte, Monseigneur. Toutes vos conditions.'),
        D('duchesse', 'mepris', 'Toutes ? Si vite ?'),
        A('neutre', 'Je n\'ai rien à cacher, Altesse. Et un père qui ne surveillerait pas une étrangère auprès de sa fille serait un mauvais père.'),
        D('duc', 'neutre', '…Vous voyez, ma mie. Elle me comprend mieux que mes conseillers.')
      ] },
      { t: 'Accepter, mais négocier la nourrice : elle gênera l\'enfant.', effets: { rel: { duchesse: -2, duc: 1 }, soupcons: 2, drapeaux: { nourriceLimitee: true } }, suite: [
        A('neutre', 'J\'accepte les courriers et la chambre. Pour la nourrice, je vous demande une limite.'),
        A('neutre', 'Une semaine. Une enfant n\'apprend pas sous les yeux de celle qui la console. Elle se tournera vers elle à chaque difficulté.'),
        D('duchesse', 'colere', 'C\'est exactement ce qu\'elle doit faire !'),
        D('duc', 'neutre', 'Deux semaines. Ensuite, nous verrons selon les progrès.'),
        P('Deux semaines. C\'est mieux qu\'une saison.')
      ] },
      { t: 'Aller plus loin : proposer elle-même d\'être surveillée de près.', tag: 'Lucidité', effets: { soupcons: -7, rel: { duc: 2, duchesse: 1 }, drapeaux: { surveillanceOfferte: true } }, suite: [
        A('neutre', 'J\'accepte. Et j\'ajoute une chose : faites assister la nourrice à toutes les leçons, aussi longtemps que vous le jugerez utile.'),
        A('neutre', 'Et que la Duchesse vienne, si elle le souhaite. Je préfère être jugée sur ce que je fais que sur ce qu\'on imagine.'),
        D('duchesse', 'surprise', '…'),
        D('duc', 'joie', 'Voilà qui est inhabituel.'),
        P('Une surveillance qu\'on réclame, personne ne s\'en méfie. On s\'en lasse. Dans un mois, la nourrice s\'endormira sur sa chaise.')
      ] }
    ]),
    D('duc', 'neutre', 'Une dernière chose. Pourquoi vous ?'),
    D('duc', 'neutre', 'Votre pays aurait pu m\'envoyer un vieillard à barbe blanche. Il m\'envoie une jeune femme. Pourquoi ?'),
    P('Parce que mes camarades étaient trop intimidants, a dit le Gouverneur. Parce qu\'une femme jeune n\'inquiète personne.'),
    P('Parce que je suis la meilleure de ma promotion, et qu\'on me jette ici comme une pierre dans un puits pour écouter le bruit qu\'elle fera.'),
    CHOIX([
      { t: '« Parce qu\'une enfant se confie plus à une femme. »', effets: { rel: { duc: 1 } }, suite: [
        A('neutre', 'Parce qu\'une enfant se confie plus volontiers à une femme, Monseigneur. Et parce que je m\'y connais en enfants : j\'ai élevé mon frère.'),
        D('duc', 'neutre', 'Votre frère. Il est resté là-bas ?'),
        A('neutre', 'Il étudie. Il m\'écrira.'),
        D('duc', 'neutre', 'Alors ses lettres passeront par ici aussi. J\'espère qu\'il écrit bien.'),
        P('Il écrit sous la dictée d\'un officier. Il écrit parfaitement.')
      ] },
      { t: '« Parce que j\'étais la meilleure. »', effets: { rel: { duc: 1, duchesse: -1 }, soupcons: 1 }, suite: [
        A('neutre', 'Parce que j\'étais la meilleure, Monseigneur.'),
        D('duchesse', 'mepris', 'Et modeste, avec ça.'),
        A('neutre', 'La modestie est un luxe, Altesse. Je n\'ai pas été élevée dans le luxe.'),
        D('duc', 'neutre', 'Hm. Nous verrons si vous l\'êtes.')
      ] },
      { t: '« On ne me l\'a pas dit. On ne me dit jamais pourquoi. »', tag: 'Vérité', effets: { rel: { duc: 2 }, soupcons: 3, traits: { empathie: 0 } }, suite: [
        A('neutre', 'On ne me l\'a pas dit, Monseigneur. On ne me dit jamais pourquoi. On me dit où aller.'),
        N('Le Duc la regarde un long moment.'),
        D('duc', 'triste', '…Je connais ça. Mon père était comme vos maîtres.'),
        P('Pourquoi j\'ai dit ça ?', 'surprise'),
        P('Parce que c\'est vrai. Et qu\'il fallait qu\'il entende quelque chose de vrai.')
      ] }
    ]),
    D('duc', 'neutre', 'Vous commencerez après-demain. Le temps que la maison se remette de la fête.'),
    D('duc', 'fatigue', 'Allez dormir, mademoiselle Stein. Bienvenue à Vermillon.'),
    N('Elle s\'incline. Le poing fermé derrière le dos, selon l\'usage de sa patrie, puis une révérence locale par-dessus, pour ne pas heurter.'),
    N('La porte se referme derrière elle.'),
    ALLER('c1_parents')
  ]);

  LC.scene('c1_parents', { acte: 1, lieu: 'bureau', nomLieu: 'Cabinet du Duc', adel: false, garde: 'forte', presents: ['duc:fatigue', 'duchesse:colere'] }, [
    D('duchesse', 'colere', 'Tu as perdu la tête.'),
    D('duc', 'fatigue', 'Peut-être.'),
    D('duchesse', 'colere', 'On ne sait rien d\'eux, Claude. Ils sont sortis des montagnes il y a un an et demi, et depuis, plus personne ne passe le col de Trières.'),
    SI(e => e.drapeaux.ageRevele,
      [D('duchesse', 'colere', 'Et elle a dix-sept ans ! Elle l\'a dit devant toute la cour !')],
      [D('duchesse', 'mepris', 'Et elle ment sur son âge. Je le vois sur son visage. Une femme sait ces choses.')]),
    D('duc', 'neutre', 'Tu as vu Aubrac ? Tu as vu ton cousin Ernald, qui louchait sur mon siège plus que sur notre fille ?'),
    D('duc', 'neutre', 'Ce sont des chiens galeux. Tous. Ils veulent mettre leur ambition dans la tête d\'Alexandra.'),
    D('duc', 'neutre', 'Cette fille-là ne doit rien à Reyon, rien à nos voisins, rien à personne ici. C\'est ce qui la rend précieuse.'),
    D('duchesse', 'inquiet', 'Elle doit tout à quelqu\'un d\'autre. Quelqu\'un que nous ne connaissons pas.'),
    D('duc', 'neutre', 'Alors nous la surveillerons. Le capitaine s\'en chargera.'),
    N('La Duchesse se détourne vers la fenêtre noire.'),
    D('duchesse', 'triste', 'Alexandra n\'a regardé qu\'elle. Ça me fait peur, Claude. Pas à toi ?'),
    D('duc', 'fatigue', '…Si.'),
    ALLER('c1_chambre')
  ]);

  LC.scene('c1_chambre', { acte: 1, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('La chambre est étroite. Un lit poussé contre le mur. Une table de bois brut. Une étagère aux planches usées, quelques volumes d\'étude. Un placard aux portes mal ajustées.'),
    N('Une fenêtre, et, pour une fois, du verre dedans. Le froid de la nuit reste dehors.'),
    SI(e => e.drapeaux.valiseFouillee,
      [N('La valise noire l\'attend au pied du lit. Les fermoirs sont fermés. Exactement comme elle les avait laissés.'),
        P('Trop exactement. Il l\'a ouverte. Il a remis chaque chose à sa place.', 'colere'),
        N('Elle soulève le double fond. Le pistolet est là. Les trois chargeurs aussi.'),
        P('Il ne l\'a pas trouvé. Ou il l\'a trouvé et il ne sait pas ce que c\'est.'),
        P('Un morceau de fer noir, lourd, avec un trou au bout. Pour un homme d\'ici, ça peut être un outil. Un poids. Un jouet.'),
        P('Il ne saura pas. Pas tant que je ne m\'en sers pas.')],
      [N('La valise noire l\'attend au pied du lit, incongrue sur la pierre et le bois.')]),
    P('Ce sera donc mon quotidien. Pour des années.', 'fatigue'),
    N('Elle s\'assoit sur le lit. Il grince. Elle reste immobile un long moment, les mains à plat sur la couverture rêche.'),
    P('J\'ai la charge.'),
    P('Le Duc m\'a choisie trop facilement. Il a ses raisons. Je dois les trouver avant qu\'il trouve les miennes.'),
    P('La Duchesse me déteste. Pas un problème. Tant que l\'enfant me suit, les parents suivront.'),
    SI(e => e.jauges.alexandra >= 24,
      [P('L\'enfant… L\'enfant me regardait comme on regarde une énigme. C\'est un bon début.')],
      [P('L\'enfant me regarde comme on regarde une énigme désagréable. Il faudra corriger ça.')]),

    N('Elle ouvre la valise sur le lit.'),
    SI(e => !e.drapeaux.sansUniforme,
      [N('Sous les robes, sous le double fond : l\'uniforme noir de coupe féminine, plié au cordeau. Les insignes discrets. La ceinture de cuir. La dague.')],
      [N('Sous les robes, sous le double fond : la dague, seule, dans son fourreau de cuir. Rien d\'autre ne rappelle la Colonie.')]),
    SI(e => e.drapeaux.pistolet, [N('Et le pistolet, lisse et noir, avec ses chargeurs alignés.')]),
    P('On ne laisse pas ça dans une valise qu\'un capitaine a déjà convoitée.'),
    CHOIX([
      { t: 'Sous une dalle du sol, derrière le lit. Elle la descelle avec la dague.', effets: { drapeaux: { cache: 'dalle' } }, suite: [
        N('Elle tâte les dalles une à une. La troisième derrière le pied du lit bouge sous la pression.'),
        N('Vingt minutes de travail avec la pointe de la dague, en silence. Dessous, un creux sec, de la taille d\'un livre.'),
        P('Personne ne soulève les dalles d\'une chambre de domestique.'),
        P('Sauf un capitaine qui cherche quelque chose.')
      ] },
      { t: 'Dans le double fond. Les fouilles ne reviennent jamais deux fois au même endroit.', effets: { drapeaux: { cache: 'valise' } }, suite: [
        N('Elle referme le double fond et pose la valise sous le lit, bien en vue.'),
        P('Ce qui se cache est cherché. Ce qui traîne sous un lit est oublié.'),
        P('J\'espère.')
      ] },
      { t: 'Cousue dans la doublure du matelas.', effets: { drapeaux: { cache: 'matelas' } }, suite: [
        N('Elle décout le matelas sur une largeur de main, glisse tout à l\'intérieur, recoud au point le plus fin.'),
        SI(e => e.drapeaux.pistolet, [P('Je dormirai sur le pistolet. Ce ne sera pas la première fois.')], [P('Je dormirai sur ma lame. Ce ne sera pas la première fois.')]),
        P('Si les servantes retournent le matelas, il faudra que je sois là.')
      ] }
    ]),

    N('Elle s\'approche de la fenêtre. Dehors, rien que le sommet des arbres et le noir de la falaise. Plus bas, très loin, quelques lueurs : des fermes.'),
    N('Et au-dessus, la lune. Pleine, nette, sans voile de cendre.'),
    P('À Hambourg, on ne voyait pas la lune. On savait qu\'elle était là parce que le gris devenait un peu moins gris.'),
    CHOIX([
      { t: 'Se laisser se souvenir. Un instant.', effets: { traits: { empathie: 0 }, drapeaux: { souvenirHambourg: true } }, suite: [
        N('Elle appuie le front contre le verre froid.'),
        LIEU('souvenir:village-gris'),
        P('Un village gris près de Hambourg. La cendre aussi présente que l\'herbe.'),
        P('La main de mon petit frère dans la mienne, petite et chaude. À gauche, Père, sa prothèse de fer qui grince à chaque pas.'),
        P('« Sans notre Leader, nous n\'aurions rien », disait-il. Et il souriait.'),
        LIEU('souvenir:hambourg-ruines'),
        P('Mère n\'était plus. Un bombardement, pendant la dernière guerre. Père ne s\'en plaignait jamais.'),
        P('De la ville, je ne garde qu\'une image : la flèche de l\'église, debout au milieu de tout ce qui était tombé. Et la file devant le camion de vivres.'),
        P('Je lui ai demandé un jour s\'il était triste. Il m\'a répondu : « Je préfère nourrir les familles que tuer. »', 'triste'),
        LIEU('souvenir:village-gris'),
        P('Le jour où je suis partie à l\'université, il m\'a prise dans ses bras. Il a dit qu\'il était fier.'),
        P('Il pleurait. Ses larmes n\'avaient pas l\'air si joyeuses. Je n\'ai jamais compris pourquoi.'),
        LIEU('chambre'),
        N('La buée de son souffle s\'efface sur la vitre.'),
        P('Ces champs, en bas, sont pour lui. Pour des hommes comme lui. Je ne dois pas l\'oublier.', 'neutre')
      ] },
      { t: 'Couper court. La nostalgie est une faiblesse.', effets: { traits: { discipline: 0 }, colonie: 1 }, suite: [
        N('Elle se détourne de la fenêtre avant que l\'image ait le temps de se former.'),
        P('Non. Pas ici. Pas maintenant.'),
        P('Au centre d\'entraînement, on nous montrait des films. Des corps empilés. La vermine. On nous apprenait à regarder sans détourner les yeux.'),
        P('On nous apprenait aussi à ne pas regarder en arrière. C\'est plus difficile.'),
        N('Elle tire le rideau.')
      ] }
    ]),
    N('Elle prend une feuille vierge sur la table, trempe la plume, et commence à noter. Le nombre de marches. Les portes. Les visages.'),
    N('La bougie baisse. Elle écrit jusqu\'à ce que la mèche se noie dans la cire.'),
    P('Trois heures de sommeil. On nous a appris à n\'en avoir besoin que de peu.', 'fatigue'),
    ALLER('c1_jour_libre')
  ]);
})();
