/* Chapitre III — le cauchemar, la leçon de rhétorique, le retour à Herrel. */
(function () {
  const LC = window.LA_COLONIE;
  const { role, blessee } = LC.c3;

  LC.scene('c3_cauchemar', { acte: 12, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice, la nuit', garde: 'faible', nuit: true, presents: [] }, [
    N('Cette nuit-là, on gratte à sa porte. Pas deux petits coups : un grattement, comme un chat.'),
    N('Elle ouvre. Alexandra, en chemise de nuit, pieds nus sur la pierre froide. Elle tremble. Elle a pleuré.'),
    ENTRE('alexandra', 'larmes'),
    SI(e => e.drapeaux.film === 'fondateur', [D('alexandra', 'larmes', 'J\'ai rêvé du petit garçon. Il était dans la plaine et il pleurait et moi je pouvais pas l\'atteindre. Et après c\'était moi, dans la plaine.')]),
    SI(e => e.drapeaux.film === 'inconnue', [D('alexandra', 'larmes', 'J\'ai rêvé de la ville cassée. Le ciel devenait blanc et après il y avait plus rien. Et Vermillon était cassé aussi.')]),
    SI(e => e.drapeaux.film === 'plaine', [D('alexandra', 'larmes', 'J\'ai rêvé que le poulain tombait et qu\'il se relevait plus. Et que l\'orage revenait.')]),
    D('alexandra', 'larmes', 'Je veux pas aller chez Maman. Elle va dire que c\'est votre faute.'),
    P('Elle a raison. C\'est ma faute.'),
    P('Et c\'est exactement ce que le manuel appelle « le transfert du refuge ». Page soixante-dix. Quand l\'enfant vient chercher le réconfort auprès du tuteur plutôt que du parent.'),
    CHOIX([
      { t: 'La laisser entrer. Lui donner la couverture. Veiller.', tag: 'Refuge', effets: { alexandra: 6, traits: { empathie: 1 }, rel: { duchesse: -1 }, drapeaux: { nuitRefuge: true } }, suite: [
        N('Elle s\'écarte. L\'enfant entre, grimpe sur le lit étroit, s\'enroule dans la couverture rêche.'),
        N('Adelheid s\'assoit sur la chaise, à côté. Elle ne la touche pas. Elle reste là.'),
        D('alexandra', 'fatigue', 'Vous restez ?'),
        A('neutre', 'Je reste.'),
        N('L\'enfant s\'endort en quelques minutes. Adelheid ne dort pas. Elle regarde le plafond, la bougie, la petite forme qui respire.'),
        P('Page soixante-dix. « Le transfert du refuge est la consolidation définitive de l\'attachement. »'),
        P('Je n\'ai pas pensé à la page soixante-dix en ouvrant la porte. J\'y pense maintenant. C\'est pire.', 'triste'),
        N('À l\'aube, elle la ramène dans sa chambre avant que la nourrice se réveille. Mais la nourrice était réveillée.'),
        EFFETS({ soupcons: 2 })
      ] },
      { t: 'La raccompagner jusqu\'à sa chambre. Rester jusqu\'à ce qu\'elle dorme.', tag: 'Juste mesure', effets: { alexandra: 3, rel: { nourrice: 1 } }, suite: [
        A('neutre', 'Venez. Je vous raccompagne.'),
        N('Elle prend une bougie. Elles traversent les couloirs, la petite main dans la sienne.'),
        N('Dans la chambre d\'Alexandra, les licornes de bois sur l\'étagère. Elle borde l\'enfant. Elle s\'assoit au bord du lit.'),
        D('alexandra', 'fatigue', 'Racontez-moi une histoire. Une vraie. Pas une de la boîte.'),
        CHOIX([
          { t: 'Lui raconter le bonhomme de neige gris de son frère.', tag: 'Souvenir', effets: { alexandra: 3, traits: { empathie: 1 }, soupcons: 1 }, suite: [
            A('neutre', 'Il était une fois un petit garçon qui vivait dans un pays où la neige était grise. Un jour, il a fait un bonhomme de neige quand même.'),
            D('alexandra', 'fatigue', '…Gris ?'),
            A('neutre', 'Gris. Avec deux cailloux pour les yeux. C\'était le plus beau bonhomme du monde.'),
            N('L\'enfant s\'endort avant la fin. La fin, de toute façon, c\'est la brosse et le sang sur les mains. Elle ne l\'aurait pas racontée.')
          ] },
          { t: 'Lui fredonner la valse dont elle se souvient à peine.', tag: 'Mère', effets: { alexandra: 2, traits: { empathie: 2 } }, suite: [
            N('Elle ne raconte rien. Elle fredonne. Trois mesures d\'une valse, à mi-voix, celle d\'une femme qui sentait le savon.'),
            N('Elle ne connaît pas la suite. Elle recommence les trois mesures. L\'enfant s\'endort à la cinquième fois.'),
            P('C\'est la seule chose qui me reste d\'elle. Je viens de la donner.')
          ] }
        ])
      ] },
      { t: '« Retournez dans votre lit. Les rêves ne sont que des rêves. »', tag: 'Fermeté', effets: { alexandra: -4, traits: { discipline: 2 } }, suite: [
        A('neutre', 'Retournez dans votre lit, petite duchesse. Les rêves ne sont que des rêves. Une duchesse ne court pas dans les couloirs la nuit.'),
        D('alexandra', 'larmes', '…'),
        N('Elle repart. Ses pieds nus ne font aucun bruit sur la pierre.'),
        P('Le manuel dit aussi ça. Page soixante et onze. « Le refus calculé du refuge renforce l\'autonomie. »'),
        P('Le manuel dit tout et son contraire. Comme le Parti.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_seconde_bobine')
  ]);

  LC.scene('c3_rhetorique', { acte: 12, lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: ['alexandra:determination'] }, [
    A('neutre', 'Exercice. Vous voulez quelque chose que je refuse de vous donner. Convainquez-moi.'),
    D('alexandra', 'joie', 'N\'importe quoi ?'),
    A('neutre', 'N\'importe quoi.'),
    D('alexandra', 'determination', 'Je veux qu\'on fasse la leçon de demain dans le jardin.'),
    A('neutre', 'Non.'),
    D('alexandra', 'neutre', 'Pourquoi ?'),
    A('neutre', 'Parce que vous serez distraite par les oiseaux.'),
    D('alexandra', 'neutre', '…Alors on fait la leçon sur les oiseaux. Comme ça je serai pas distraite, je serai attentive.'),
    P('Elle retourne mon argument. Première technique. Elle ne la connaît pas : elle l\'a trouvée.'),
    CHOIX([
      { t: '« Non. Les oiseaux ne sont pas au programme. »', tag: 'Résistance', effets: { traits: { lucidite: 1 } }, suite: [
        A('neutre', 'Les oiseaux ne sont pas au programme.'),
        D('alexandra', 'neutre', 'Vous avez dit que le programme, c\'est vous qui le faites. Devant Papa. Le soir où vous êtes allée le voir.'),
        P('Elle était derrière la porte. Ou son père lui a raconté. Dans les deux cas, elle s\'en sert.'),
        D('alexandra', 'determination', 'Donc vous pouvez mettre les oiseaux au programme. Donc votre raison, c\'est pas une vraie raison.'),
        A('neutre', '…'),
        D('alexandra', 'joie', 'J\'ai gagné ?'),
        A('neutre', 'Vous avez gagné. Demain, le jardin.'),
        EFFETS({ alexandra: 3, traits: { lucidite: 1 } })
      ] },
      { t: 'Céder tout de suite. « Bien joué. »', tag: 'Encouragement', effets: { alexandra: 2 }, suite: [
        A('neutre', 'Bien joué. Demain, le jardin.'),
        D('alexandra', 'moue', 'C\'est tout ? Vous avez cédé trop vite. C\'était pas un vrai exercice.'),
        P('Elle m\'accuse de ne pas avoir résisté assez. Elle veut un adversaire, pas une récompense.'),
        P('Elle grandit plus vite que mon programme.')
      ] },
      { t: 'Lui retourner la technique. « Alors faites la leçon vous-même. Demain. »', tag: 'Contre-attaque', effets: { traits: { discipline: 1, lucidite: 1 }, alexandra: 1 }, suite: [
        A('neutre', 'Excellent. Puisque vous savez si bien ce qui doit être au programme, vous ferez la leçon vous-même. Demain. Sur les oiseaux. Une heure.'),
        D('alexandra', 'surprise', '…Une heure ?'),
        A('neutre', 'Dans le jardin, puisque vous y tenez.'),
        N('Le lendemain, Alexandra fait une heure de leçon sur les oiseaux, debout dans le jardin, à une préceptrice assise sur le bord du puits. Elle invente la moitié. Elle ne s\'arrête pas une seule fois.'),
        P('Elle a parlé une heure devant quelqu\'un qui la jugeait. Elle ne le sait pas, mais c\'est la vraie leçon de rhétorique.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_village')
  ]);

  LC.scene('c3_herrel', { acte: 12, lieu: 'village', nomLieu: 'Herrel, au printemps', garde: 'forte', presents: ['alexandra:neutre'] }, [
    N('Au printemps, le Duc autorise une promenade à cheval jusqu\'à Herrel. Deux gardes, la préceptrice, l\'héritière sur son poney gris qui commence à être trop petit pour elle.'),
    N('Le moulin tourne. Les champs sont verts. Devant une maison au toit refait, un homme répare une clôture.'),
    D('alexandra', 'surprise', 'C\'est… c\'est l\'homme qu\'ils battaient. L\'an dernier.'),
    ENTRE('paysan', 'neutre'),
    SI(e => e.drapeaux.fraudeExposee || e.drapeaux.fraudePrivee, [
      N('L\'homme lève la tête. Il reconnaît l\'enfant. Il ôte son chapeau et s\'agenouille dans la boue.'),
      D('paysan', 'joie', 'Jeune dame. La taille est revenue à trois setiers, depuis l\'automne. Les clercs du château sont venus refaire les comptes. On dit que c\'est vous qui avez trouvé l\'erreur, dans la halle.'),
      D('alexandra', 'surprise', '…Moi ?'),
      D('paysan', 'joie', 'Mes enfants mangent cet hiver, jeune dame. Grâce à vous.'),
      N('Alexandra se tourne vers sa préceptrice. Ses yeux brillent d\'une chose nouvelle.'),
      P('Elle vient de comprendre ce qu\'un chiffre juste peut faire. Aucune leçon ne lui aurait appris ça.'),
      EFFETS({ alexandra: 4, traits: { empathie: 1, lucidite: 1 } })
    ]),
    SI(e => e.drapeaux.levierSenechal, [
      N('L\'homme lève la tête. Il reconnaît l\'enfant. Il ne s\'agenouille pas.'),
      D('paysan', 'neutre', 'Jeune dame. La taille est toujours à six setiers. Le sénéchal est mort, mais ses comptes sont restés.'),
      D('alexandra', 'triste', '…Mais j\'avais trouvé l\'erreur. Dans la halle. Et mademoiselle Stein m\'a dit que je m\'étais trompée.'),
      N('Elle se tourne vers sa préceptrice. Elle ne dit rien. Elle a compris.'),
      CHOIX([
        { t: '« Je vous ai menti. Votre somme était juste. »', tag: 'Aveu', effets: { alexandra: 2, traits: { lucidite: 2 }, rel: { duc: 0 }, drapeaux: { avouHerrel: true } }, suite: [
          A('neutre', 'Je vous ai menti, ce jour-là. Votre somme était juste.'),
          D('alexandra', 'colere', 'Pourquoi ?'),
          A('neutre', 'Parce que je voulais garder ce chiffre pour moi. Pour m\'en servir un jour contre le sénéchal.'),
          D('alexandra', 'colere', 'Et lui ? Et ses enfants ?'),
          A('neutre', 'Je ne les avais pas comptés.'),
          N('Le soir même, Alexandra va voir son père avec le folio trente-sept recopié de mémoire. Le lendemain, la taille de Herrel est ramenée à trois setiers.'),
          P('Elle a corrigé mon erreur. Elle m\'a dénoncée à moi-même. Elle a raison.')
        ] },
        { t: 'Se taire. Soutenir son regard.', tag: 'Silence', effets: { alexandra: -5, traits: { discipline: 1 } }, suite: [
          N('Adelheid ne dit rien. Elle soutient le regard de l\'enfant, longtemps.'),
          N('C\'est Alexandra qui baisse les yeux. Mais ce n\'est pas de la soumission. C\'est autre chose. Une porte qui se ferme, quelque part.'),
          P('Elle s\'en souviendra. Elle saura, désormais, que je peux lui mentir en la regardant dans les yeux.')
        ] }
      ])
    ]),
    SI(e => !(e.drapeaux.fraudeExposee || e.drapeaux.fraudePrivee || e.drapeaux.levierSenechal), [
      N('L\'homme lève la tête. Il les regarde passer sans les reconnaître. Il se remet au travail.'),
      D('alexandra', 'neutre', 'Il ne se souvient pas de nous.'),
      A('neutre', 'Nous n\'avons rien fait dont il puisse se souvenir.'),
      P('Ni bien ni mal. Rien. C\'est peut-être la pire chose qu\'un seigneur puisse laisser derrière lui.')
    ]),
    SORT('paysan'),
    SORT('alexandra'),
    ALLER('c3_interception')
  ]);
})();
