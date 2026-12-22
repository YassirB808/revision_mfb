const dq = (question, options, answer, explanation) => ({ question, options, answer, explanation });
const expose = (id, title, sourcePages, intro, sections, definitions, quiz) => ({
  id,
  title,
  source: "DSFI_10_exposes_verifies (2).pdf",
  sourcePages,
  file: "dynamique/DSFI_10_exposes_verifies (2).pdf",
  intro,
  sections,
  definitions,
  quiz
});

window.COURSE_DATA.dynamique = {
  title: "Dynamique des systèmes financiers",
  description: "Dix exposés séparés : fiches de révision et QCM dédiés, avec la numérotation et les pages du PDF.",
  files: [
    expose(
      "dyn-expose-1",
      "Exposé 1 — Finance et croissance",
      "1",
      "Comment le développement financier influence-t-il la croissance, et à partir de quand un crédit excessif peut-il devenir un frein ?",
      [
        { title: "Mécanismes et auteurs", points: [
          "Schumpeter : le banquier soutient l’innovation en finançant l’entrepreneur qui transforme une idée en activité productive.",
          "Goldsmith observe que le poids des actifs financiers tend à augmenter avec le développement économique.",
          "McKinnon insiste sur l’épargne préalable nécessaire à l’achat d’équipements coûteux; Shaw montre que les dépôts alimentent les financements des intermédiaires.",
          "King et Levine (1993) observent que le développement financier initial aide à prévoir la croissance future; la causalité peut aussi aller de la croissance vers une demande accrue de crédit.",
          "Pour mieux isoler l’effet de la finance, les chercheurs comparent notamment des secteurs plus ou moins dépendants de financements externes."
        ]},
        { title: "Limites et repères marocains", points: [
          "Arcand, Berkes et Panizza (2015) trouvent, dans leur échantillon, qu’au-delà d’environ 100 % du PIB, le crédit privé supplémentaire peut freiner la croissance, par exemple via des bulles. Ce seuil n’est pas universel.",
          "Crédit intérieur au secteur privé au Maroc : 81,5 % du PIB en 2019; 90,9 % en 2020; 77,8 % en 2024; 79,2 % en 2025.",
          "Le ratio crédit/PIB peut augmenter parce que le PIB baisse, même si le crédit ne change pas. Il faut donc examiner la qualité et l’usage des projets financés.",
          "Repères cités : King et Levine (1993), Levine (2005), Arcand, Berkes et Panizza (2015), Banque mondiale WDI (FS.AST.PRVT.GD.ZS)."
        ]}
      ],
      [
        ["Développement financier", "Élargissement et évolution des institutions, marchés et financements d’une économie."],
        ["Crédit privé/PIB", "Encours de crédit intérieur au secteur privé rapporté au PIB; c’est un ratio, pas une mesure directe de la qualité des prêts."],
        ["Causalité inverse", "La finance peut soutenir la croissance, tandis que la croissance peut aussi accroître la demande de financement."],
        ["Dépendance au financement externe", "Degré auquel une entreprise ou un secteur a besoin de fonds extérieurs pour investir."]
      ],
      [
        dq("Quel mécanisme Schumpeter met-il en avant ?", ["Le financement bancaire de l’entrepreneur innovant", "La suppression de toute intermédiation", "La fixation administrative des salaires", "La baisse des importations"], 0, "Le crédit permet de transformer une innovation en activité productive."),
        dq("Que met en évidence l’approche de McKinnon citée ici ?", ["L’importance d’une épargne préalable pour financer des équipements coûteux", "L’inutilité des dépôts bancaires", "La relation entre inflation et chômage", "La revente des actions"], 0, "McKinnon insiste sur l’épargne nécessaire à l’investissement."),
        dq("Pourquoi la relation finance-croissance pose-t-elle un problème de causalité ?", ["Parce que la croissance peut elle-même accroître la demande de crédit", "Parce que le PIB ne peut jamais être mesuré", "Parce que le crédit privé est toujours nul", "Parce que les banques ne financent aucune entreprise"], 0, "La causalité peut aller dans les deux sens."),
        dq("Comment les chercheurs tentent-ils d’isoler l’effet de la finance ?", ["En comparant des secteurs dont la dépendance aux financements externes diffère", "En comparant uniquement les taux de change", "En supprimant toutes les données de crédit", "En observant une seule entreprise sans contrôle"], 0, "Cette comparaison aide à distinguer les effets selon le besoin de financement externe."),
        dq("Le seuil d’environ 100 % du PIB trouvé par Arcand, Berkes et Panizza est…", ["Une règle universelle pour chaque pays", "Un résultat de leur échantillon qui varie selon le contexte", "Le niveau exact du Maroc en 2025", "Un objectif légal de Bank Al-Maghrib"], 1, "Le document précise que ce seuil varie selon le contexte."),
        dq("Que s’est-il passé au Maroc pour le ratio crédit privé/PIB entre 2024 et 2025 ?", ["Il est passé de 77,8 % à 79,2 %", "Il est passé de 90,9 % à 100 %", "Il est resté à 81,5 %", "Il est tombé à 0 %"], 0, "La synthèse donne 77,8 % en 2024 et 79,2 % en 2025."),
        dq("Comment le ratio crédit/PIB peut-il augmenter sans hausse du crédit ?", ["Si le PIB diminue", "Si le nombre de banques augmente", "Si les taux d’intérêt sont nuls", "Si les dépôts deviennent des actions"], 0, "Le dénominateur peut diminuer alors que le crédit demeure constant."),
        dq("Que faut-il examiner au-delà du ratio crédit/PIB ?", ["Les projets effectivement financés", "Uniquement le nombre de billets", "La capitalisation boursière seule", "Le nombre de succursales"], 0, "La synthèse demande d’évaluer aussi l’usage et la productivité des financements.")
      ]
    ),
    expose(
      "dyn-expose-2",
      "Exposé 2 — Pourquoi les intermédiaires financiers existent-ils ?",
      "1",
      "Les banques mutualisent l’information et la surveillance, mais leur transformation des échéances les expose aussi au risque de panique.",
      [
        { title: "Information, surveillance et crédit", points: [
          "Une banque réduit le coût que cent épargnants supporteraient s’ils devaient chacun étudier et surveiller le même emprunteur : c’est la surveillance déléguée (Diamond).",
          "La sélection adverse survient avant le prêt, lorsque le prêteur distingue mal les emprunteurs prudents des emprunteurs risqués.",
          "L’aléa moral survient après le prêt, si l’emprunteur prend des risques supplémentaires avec les fonds obtenus.",
          "Stiglitz et Weiss montrent qu’une hausse du taux peut éloigner les meilleurs emprunteurs et attirer des projets risqués; la banque peut rationner le crédit plutôt que relever encore le taux."
        ]},
        { title: "Échéances, paniques et Maroc", points: [
          "La transformation des échéances consiste à financer des prêts longs avec des dépôts disponibles à vue.",
          "Chez Diamond et Dybvig, l’anticipation de retraits massifs peut pousser chacun à retirer son argent le premier et provoquer une panique, même dans une banque solvable.",
          "La garantie des dépôts réduit l’incitation à retirer son argent par précaution.",
          "Au Maroc, les TPME manquent parfois de garanties ou de comptes détaillés. Les bureaux de crédit renseignent les banques sur les remboursements passés; Tamwilcom, via Damane Express, couvre une partie des pertes éventuelles."
        ]}
      ],
      [
        ["Surveillance déléguée", "La banque surveille un emprunteur pour le compte de nombreux épargnants, en mutualisant les coûts de contrôle."],
        ["Sélection adverse", "Problème d’information avant le prêt : le prêteur distingue difficilement les profils de risque."],
        ["Aléa moral", "Problème après le prêt : l’emprunteur peut modifier son comportement et prendre plus de risques."],
        ["Rationnement du crédit", "Limitation de la quantité de crédit accordée, même lorsque certains emprunteurs accepteraient un taux supérieur."],
        ["Transformation des échéances", "Financement d’actifs/prêts longs avec des ressources exigibles à court terme, comme des dépôts à vue."]
      ],
      [
        dq("Pourquoi une banque peut-elle réduire les coûts de surveillance ?", ["Elle mutualise l’étude et le suivi que chaque épargnant devrait autrement effectuer", "Elle garantit que tous les prêts seront remboursés", "Elle supprime les dossiers des emprunteurs", "Elle transforme les prêts en impôts"], 0, "La surveillance déléguée évite la duplication des contrôles."),
        dq("Quand apparaît la sélection adverse ?", ["Avant l’octroi du prêt", "Après le remboursement final", "Seulement lors d’une faillite", "Lors de la vente d’actions"], 0, "Elle concerne la difficulté à identifier le risque avant le contrat."),
        dq("Quand apparaît l’aléa moral ?", ["Après le prêt, si le comportement de l’emprunteur change", "Avant toute demande de crédit", "Uniquement lorsque la banque centrale baisse son taux", "Lorsqu’un titre est revendu"], 0, "L’aléa moral concerne les actions après l’obtention du financement."),
        dq("Pourquoi une hausse du taux peut-elle encourager le rationnement selon Stiglitz et Weiss ?", ["Elle peut évincer les emprunteurs prudents et attirer des projets plus risqués", "Elle élimine toutes les asymétries d’information", "Elle garantit un meilleur remboursement", "Elle transforme les prêts en dépôts à vue"], 0, "Le taux plus élevé peut modifier la composition des emprunteurs et des projets."),
        dq("Que signifie transformer les échéances ?", ["Financer des prêts longs avec des dépôts disponibles à vue", "Convertir une action en obligation", "Rembourser le principal avec des réserves publiques", "Transformer un taux fixe en inflation"], 0, "Cette activité rend la banque vulnérable à des demandes de retrait rapides."),
        dq("Une panique bancaire est-elle impossible si la banque est solvable ?", ["Oui, la solvabilité empêche toujours les retraits", "Non, des anticipations de retraits massifs peuvent provoquer une panique", "Oui, si les prêts sont longs", "Non, sauf si les dépôts sont garantis à 100 %"], 1, "Diamond et Dybvig décrivent une panique possible par anticipation auto-réalisatrice."),
        dq("Quel effet vise la garantie des dépôts ?", ["Réduire les retraits préventifs et l’incitation à être le premier à retirer", "Augmenter la sélection adverse", "Financer directement toutes les TPME", "Supprimer les banques insolventes"], 0, "La garantie réduit l’incitation à retirer son argent par précaution."),
        dq("Comment les bureaux de crédit aident-ils les banques ?", ["En renseignant sur les antécédents de remboursement", "En remplaçant le capital des banques", "En garantissant tous les prêts", "En fixant le taux directeur"], 0, "L’information de remboursement aide à évaluer les emprunteurs."),
        dq("Que fait Tamwilcom avec un dispositif comme Damane Express ?", ["Couvre une partie des pertes éventuelles pour faciliter le financement des TPME", "Fixe les cours boursiers", "Émet la monnaie centrale", "Garantit le profit de chaque entreprise"], 0, "La garantie partage une partie du risque de crédit, sans supprimer tout risque.")
      ]
    ),
    expose(
      "dyn-expose-3",
      "Exposé 3 — Systèmes fondés sur les banques ou sur les marchés",
      "2",
      "Comparer les architectures financières revient à comparer leurs fonctions et leurs complémentarités, pas seulement la taille des banques et des marchés.",
      [
        { title: "Deux architectures, plusieurs avantages", points: [
          "Dans une économie d’endettement, les banques collectent l’épargne, évaluent les emprunteurs et conservent souvent les crédits à leur bilan. Leur connaissance d’une PME peut compenser le manque d’informations publiques.",
          "La dépendance envers une banque unique peut toutefois diminuer le pouvoir de négociation du client.",
          "Dans une économie de marchés, les entreprises émettent davantage d’actions ou d’obligations; les investisseurs diversifient et peuvent revendre, mais l’émission implique des frais et des obligations de transparence.",
          "L’approche par les services financiers évalue les fonctions fournies quelle que soit l’institution : paiements, regroupement de l’épargne, transfert des ressources dans le temps et l’espace, partage des risques, transmission d’information et contrôle des conflits d’intérêts."
        ]},
        { title: "Repères marocains et comparaisons", points: [
          "Le crédit bancaire reste important pour les PME marocaines; les grandes entreprises peuvent aussi recourir aux émissions de titres.",
          "Fin 2024, les banques avaient prêté 634 milliards de DH aux entreprises non financières; la capitalisation boursière atteignait 752,4 milliards de DH.",
          "Le premier chiffre est un encours de dette à rembourser; le second est une valeur de marché des actions cotées. Ils ne mesurent ni le même objet ni les fonds nouveaux levés au cours de l’année.",
          "Références mentionnées : Allen et Gale (2000), Demirgüç-Kunt et Levine (2001), FMI (FSAP Maroc, 2016), rapport de stabilité financière 2024."
        ]}
      ],
      [
        ["Économie d’endettement", "Architecture où les banques occupent un rôle central dans la collecte, l’évaluation et le financement par crédit."],
        ["Économie de marchés financiers", "Architecture où les entreprises se financent davantage par émission de titres souscrits par des investisseurs."],
        ["Capitalisation boursière", "Valeur de marché des actions cotées; ce n’est pas le montant des fonds nouveaux levés pendant une période."],
        ["Approche par les services financiers", "Évaluation des fonctions financières rendues, indépendamment de l’institution qui les fournit."]
      ],
      [
        dq("Quel avantage une banque peut-elle avoir pour financer une PME peu documentée ?", ["Sa connaissance de la relation et sa capacité d’évaluer le dossier", "L’absence de tout risque de prêt", "La garantie d’un prix de revente", "L’obligation de publier des actions"], 0, "La relation bancaire peut fournir une information que le marché public ne contient pas."),
        dq("Quel désavantage peut découler d’une forte dépendance à une seule banque ?", ["Le client peut avoir un pouvoir de négociation réduit", "La PME devient automatiquement cotée", "Les dépôts deviennent des actions", "Le risque disparaît"], 0, "La dépendance réduit les options de financement et peut affaiblir la négociation."),
        dq("Quel coût est associé au financement de marché dans le document ?", ["Frais d’émission et obligations de transparence", "Absence de toute information", "Remboursement obligatoire d’un dépôt à vue", "Garantie automatique des dividendes"], 0, "Les titres nécessitent des frais et des informations aux investisseurs."),
        dq("Quelle fonction est commune aux architectures financières ?", ["Transférer des ressources entre périodes et régions", "Supprimer l’épargne", "Garantir que les cours ne varient pas", "Éviter toute information"], 0, "Crédits et titres transfèrent les ressources dans le temps et l’espace."),
        dq("À quoi sert l’approche par les services financiers ?", ["À juger les fonctions fournies sans privilégier une forme institutionnelle", "À mesurer uniquement la capitalisation boursière", "À comparer les banques par leur nombre d’agences", "À exclure les marchés de l’analyse"], 0, "Elle évalue les services rendus, que ce soit par banques ou marchés."),
        dq("Que représentent les 634 milliards de DH mentionnés fin 2024 ?", ["Des prêts bancaires aux entreprises non financières", "La capitalisation boursière totale", "Les nouvelles introductions en Bourse", "Les dépôts des ménages"], 0, "C’est le montant des prêts bancaires aux entreprises non financières."),
        dq("Pourquoi ne faut-il pas comparer directement 634 milliards de prêts et 752,4 milliards de capitalisation ?", ["Ce sont des grandeurs différentes : encours de dette et valeur de marché des actions", "Les deux sont des flux de crédit annuels", "L’unité de compte diffère", "Les valeurs sont exprimées en monnaies distinctes"], 0, "Le stock de dette et la capitalisation n’indiquent pas les fonds nouveaux levés sur une année."),
        dq("Quel acteur peut diversifier ses placements dans une économie de marchés ?", ["L’investisseur qui détient différents titres", "Uniquement la banque centrale", "L’entreprise qui ne publie aucune information", "Le teneur de compte"], 0, "Les marchés donnent la possibilité de diversifier des portefeuilles.")
      ]
    ),
    expose(
      "dyn-expose-4",
      "Exposé 4 — Marchés de capitaux et financement de l’économie",
      "2",
      "Le marché primaire apporte des fonds à l’émetteur; le marché secondaire facilite la revente et peut soutenir les émissions futures.",
      [
        { title: "Instruments et marchés", points: [
          "Marché primaire : l’émetteur reçoit les fonds lors d’une nouvelle émission. Marché secondaire : un investisseur revend un titre à un autre investisseur; l’émetteur ne reçoit rien de cette revente.",
          "Le marché monétaire répond aux besoins de trésorerie à court terme. Les obligations sont des emprunts; les actions représentent une part du capital et des droits éventuels aux bénéfices.",
          "Les produits dérivés peuvent servir à couvrir un risque de variation de prix.",
          "Sur un carnet d’ordres, une transaction a lieu quand le prix acheteur et le prix vendeur sont compatibles; à prix égal, les ordres les plus anciens sont généralement prioritaires."
        ]},
        { title: "Liquidité et acteurs marocains", points: [
          "Un faible écart entre les meilleures offres et de nombreux ordres proches du cours facilitent l’échange sans forte variation : c’est la liquidité.",
          "Une obligation liquide est plus attractive; l’investisseur peut accepter un rendement plus faible, ce qui diminue le coût de financement de l’émetteur.",
          "Les assureurs et caisses de retraite placent des ressources de long terme. Les OPCVM regroupent des placements en valeurs mobilières; les OPCI investissent principalement dans l’immobilier; les OPCC apportent notamment des capitaux à des entreprises non cotées.",
          "Références : Mishkin et Eakins; Harris (2003); AMMC, Le marché des capitaux en chiffres 2025; Bourse de Casablanca."
        ]}
      ],
      [
        ["Marché primaire", "Marché de l’émission initiale où l’entreprise ou l’État reçoit les fonds souscrits."],
        ["Marché secondaire", "Marché de revente de titres déjà émis; le paiement va au vendeur du titre."],
        ["Liquidité", "Facilité d’acheter ou de revendre rapidement avec un faible coût et sans variation excessive du prix."],
        ["Carnet d’ordres", "Registre des offres d’achat et de vente; les ordres se confrontent lorsque leurs prix sont compatibles."],
        ["OPCVM / OPCI / OPCC", "Organismes de placement collectif en valeurs mobilières / immobilier / capital, notamment pour entreprises non cotées."]
      ],
      [
        dq("Qui reçoit l’argent lors d’une émission obligataire sur le marché primaire ?", ["L’entreprise émettrice", "L’ancien détenteur du titre", "La Bourse de Casablanca", "Le teneur de compte"], 0, "La souscription primaire apporte des fonds à l’émetteur."),
        dq("Lors d’une revente sur le marché secondaire, qui reçoit le paiement ?", ["Le vendeur du titre", "L’émetteur d’origine", "La banque centrale", "L’AMMC"], 0, "L’entreprise ne reçoit rien de la revente, mais la possibilité de sortir attire les investisseurs."),
        dq("À quel besoin répond le marché monétaire ?", ["Aux besoins de trésorerie à court terme", "Au financement exclusivement par actions", "À la couverture du risque politique", "Au financement des logements uniquement"], 0, "Le marché monétaire répond aux besoins de court terme."),
        dq("Que représente une action ?", ["Une part du capital avec des droits éventuels sur les bénéfices", "Une dette à échéance fixe dans tous les cas", "Un dépôt bancaire à vue", "Un contrat de change fixe"], 0, "L’action est un titre de propriété; une obligation correspond à un emprunt."),
        dq("Quand une transaction sur carnet d’ordres devient-elle possible ?", ["Quand les prix proposés par l’acheteur et le vendeur sont compatibles", "Dès qu’un investisseur consulte le cours", "Quand toutes les actions sont vendues", "Quand l’émetteur rembourse une obligation"], 0, "Les prix acheteur et vendeur doivent se rencontrer."),
        dq("Quels éléments favorisent la liquidité dans la synthèse ?", ["Un faible écart entre meilleures offres et de nombreux ordres proches du cours", "Un seul ordre éloigné du cours", "L’absence d’acheteurs", "Des écarts de prix sans limites"], 0, "Un marché profond et un faible écart facilitent la transaction."),
        dq("Quel effet une meilleure liquidité obligataire peut-elle avoir ?", ["Permettre un rendement exigé plus faible et réduire le coût de financement", "Garantir que l’émetteur ne rembourse jamais", "Supprimer les risques de taux", "Faire parvenir les reventes à l’émetteur"], 0, "La facilité de revente peut rendre le titre plus attractif."),
        dq("Dans quoi les OPCI investissent-ils principalement selon le document ?", ["L’immobilier", "Les seules obligations d’État", "Les dépôts à vue", "Les entreprises cotées uniquement"], 0, "Les OPCI sont présentés comme des organismes investissant surtout dans l’immobilier."),
        dq("Quel organisme apporte notamment des capitaux à des entreprises non cotées ?", ["Les OPCC", "Les OPCI", "Les OPCVM uniquement", "La banque centrale"], 0, "C’est le rôle indiqué pour les organismes de placement collectif en capital.")
      ]
    ),
    expose(
      "dyn-expose-5",
      "Exposé 5 — Monnaie, banque centrale et système financier",
      "3",
      "Le crédit bancaire crée un dépôt; le système de règlement entre banques, les réserves et la politique monétaire encadrent ensuite le financement.",
      [
        { title: "Création monétaire et réserves", points: [
          "Pour un prêt de 100 000 DH, la banque inscrit une créance à l’actif et un dépôt de 100 000 DH au passif : le crédit crée le dépôt.",
          "Le remboursement du principal réduit la monnaie créée par ce crédit. Le paiement vers un client d’une autre banque implique un transfert de réserves entre les banques.",
          "La monnaie centrale émise par Bank Al-Maghrib comprend les billets et les réserves bancaires. Un dépôt est une ressource bancaire, mais chaque prêt n’exige pas un dépôt préalable de même montant.",
          "Les banques doivent néanmoins gérer leur refinancement, respecter les exigences de fonds propres et vérifier la capacité de remboursement."
        ]},
        { title: "Liquidité et transmission monétaire", points: [
          "Le besoin moyen de liquidité des banques marocaines est passé de 119,7 à 131 milliards de DH entre les troisième et quatrième trimestres de 2025; le secteur était globalement en déficit de liquidité.",
          "Les prêts interbancaires redistribuent les réserves existantes sans en créer. Bank Al-Maghrib fournit notamment des avances à sept jours contre garanties.",
          "Ces avances aident à rapprocher le taux interbancaire du taux directeur. Une hausse du taux peut renchérir le crédit, réduire certains achats et investissements et atténuer les pressions sur les prix.",
          "Les anticipations, les prix des actifs et le taux de change participent aussi à la transmission, avec des délais variables."
        ]}
      ],
      [
        ["Création monétaire par le crédit", "À l’octroi d’un prêt, la banque comptabilise une créance et crée un dépôt correspondant au passif."],
        ["Monnaie centrale", "Billets et réserves bancaires émis par la banque centrale."],
        ["Réserves bancaires", "Monnaie centrale utilisée notamment pour les règlements entre banques."],
        ["Taux directeur", "Taux fixé par la banque centrale qui influence les conditions monétaires et les taux de financement."],
        ["Déficit de liquidité bancaire", "Situation où les banques ont globalement besoin d’obtenir des liquidités pour régler leurs paiements et satisfaire leurs besoins."]
      ],
      [
        dq("Lorsqu’une banque accorde un prêt de 100 000 DH, quelle écriture décrit la création monétaire ?", ["Une créance à l’actif et un dépôt correspondant au passif", "Un billet imprimé et une action émise", "Une diminution simultanée des dépôts et des prêts", "Une hausse automatique des fonds propres"], 0, "Le prêt crée une créance pour la banque et un dépôt pour le client."),
        dq("Que se passe-t-il lors du remboursement du principal ?", ["La monnaie correspondante au crédit disparaît", "La banque centrale crée un nouveau billet", "Le dépôt augmente sans dette", "Les réserves du système disparaissent toutes"], 0, "Le remboursement du principal réduit la monnaie scripturale créée par le prêt."),
        dq("Pourquoi la première banque transfère-t-elle des réserves lorsqu’un client paie un fournisseur d’une autre banque ?", ["Pour régler le paiement entre établissements", "Pour financer le fournisseur en actions", "Pour créer de la monnaie centrale", "Pour rembourser la dette publique"], 0, "Les paiements interbancaires sont réglés en réserves."),
        dq("La banque doit-elle recevoir un dépôt préalable égal à chaque prêt ?", ["Oui, chaque prêt nécessite un dépôt préalable équivalent", "Non, mais elle doit gérer financement, liquidité, fonds propres et risque", "Oui, seulement pour les PME", "Non, les contraintes bancaires n’existent pas"], 1, "Le document précise que le dépôt préalable 1:1 n’est pas nécessaire, sans dire que le crédit est sans contraintes."),
        dq("Les prêts entre banques créent-ils des réserves nouvelles ?", ["Oui, toujours", "Non, ils redistribuent des réserves existantes", "Oui, mais seulement à sept jours", "Ils transforment les réserves en billets"], 1, "La création de réserves provient d’autres opérations, pas du simple transfert interbancaire."),
        dq("Quel instrument Bank Al-Maghrib fournit-elle notamment contre garanties ?", ["Des avances à sept jours", "Des obligations d’entreprises", "Des dépôts garantis par Tamwilcom", "Des actions du MASI 20"], 0, "Les avances à sept jours contribuent à gérer la liquidité."),
        dq("Que peut provoquer une hausse du taux directeur ?", ["Un crédit plus cher et une modération de certains achats et investissements", "Une création automatique de dépôts à chaque remboursement", "La disparition du taux interbancaire", "Un accès gratuit aux prêts"], 0, "La transmission monétaire peut réduire la demande et les pressions sur les prix."),
        dq("De combien le besoin moyen de liquidité a-t-il augmenté entre T3 et T4 2025 ?", ["De 119,7 à 131 milliards de DH", "De 81,5 à 90,9 milliards de DH", "De 634 à 752,4 milliards de DH", "De 14,2 à 19,9 milliards de DH"], 0, "Les valeurs données sont 119,7 puis 131 milliards de DH."),
        dq("Quels autres canaux peuvent participer à la transmission monétaire ?", ["Anticipations, prix des actifs et taux de change", "Uniquement les impôts locaux", "Le seul nombre d’agences", "La revente des obligations d’entreprises"], 0, "La transmission est multiple et s’effectue avec des délais variables.")
      ]
    ),
    expose(
      "dyn-expose-7",
      "Exposé 7 — De la répression à la libéralisation financière",
      "3",
      "La libéralisation assouplit les prix et les activités financières, mais ses effets dépendent de la supervision, de la concurrence et du contexte.",
      [
        { title: "Répression financière et réformes", points: [
          "La répression financière peut inclure plafonds de taux, quotas de crédit et obligation de financer certains secteurs. Elle peut réduire le coût de certains crédits, mais des dépôts rémunérés sous l’inflation perdent du pouvoir d’achat.",
          "McKinnon défend une meilleure rémunération réelle de l’épargne afin de soutenir les ressources mobilisables.",
          "À partir des années 1970–1980, des pays déréglementent les prix et activités, suppriment les quotas, décloisonnent les métiers et favorisent la désintermédiation, la dématérialisation et la globalisation.",
          "Rajan et Zingales montrent que les acteurs établis peuvent freiner l’entrée de concurrents; l’ouverture commerciale peut réduire leur pouvoir de blocage. Une crise peut raviver la demande de contrôles."
        ]},
        { title: "Repères chronologiques au Maroc", points: [
          "1991 : désencadrement du crédit. 1993 : réforme bancaire, unification du cadre des établissements de crédit par la loi 34-03.",
          "1996 : libération des taux débiteurs.",
          "Le statut de Bank Al-Maghrib, loi 76-03 de 2006, élargit son autonomie et renforce le cadre de supervision.",
          "2014 : loi 103-12, notamment intégration des banques participatives et des établissements de paiement.",
          "2019 : loi 40-17 sur le statut de Bank Al-Maghrib, renforçant son indépendance."
        ]}
      ],
      [
        ["Répression financière", "Contrôles tels que plafonds de taux, quotas de crédit ou financement obligatoire de secteurs."],
        ["Déréglementation", "Assouplissement ou suppression de règles encadrant les prix et activités."],
        ["Désencadrement", "Suppression ou réduction des quotas qui limitaient l’allocation du crédit."],
        ["Décloisonnement", "Ouverture des frontières entre métiers ou compartiments financiers."],
        ["Désintermédiation", "Recours accru des entreprises aux titres plutôt qu’au seul crédit bancaire."],
        ["Dématérialisation / globalisation", "Remplacement des supports papier par des écritures électroniques / circulation plus large des capitaux entre pays."]
      ],
      [
        dq("Quel est un exemple de répression financière ?", ["Plafonds de taux et quotas de crédit", "La publication d’un prospectus", "L’interopérabilité des portefeuilles", "La revente sur un marché secondaire"], 0, "Ces mesures encadrent prix, quantité ou destination du crédit."),
        dq("Que se passe-t-il si le taux du dépôt reste inférieur à l’inflation ?", ["L’épargne perd du pouvoir d’achat", "L’épargne gagne toujours du pouvoir d’achat", "Le crédit devient automatiquement gratuit", "La monnaie centrale disparaît"], 0, "Le rendement réel devient négatif lorsque la rémunération est inférieure à l’inflation."),
        dq("Quel concept désigne la suppression des quotas de crédit ?", ["Désencadrement", "Décloisonnement", "Dématérialisation", "Désintermédiation"], 0, "Le désencadrement supprime les quotas."),
        dq("Quel concept décrit le recours accru aux titres au lieu du seul crédit bancaire ?", ["Désintermédiation", "Déréglementation", "Globalisation", "Surveillance déléguée"], 0, "La désintermédiation correspond à l’accès direct accru aux marchés."),
        dq("Selon Rajan et Zingales, pourquoi des acteurs établis peuvent-ils freiner les réformes ?", ["Les réformes peuvent faciliter l’entrée de concurrents", "Les réformes interdisent les dépôts", "Elles augmentent les quotas", "Elles éliminent les échanges internationaux"], 0, "Les acteurs en place peuvent défendre leur pouvoir contre de nouveaux entrants."),
        dq("Quelle est la chronologie correcte des premières réformes marocaines citées ?", ["Désencadrement en 1991, réforme en 1993, libération des taux débiteurs en 1996", "Libération en 1991, loi 103-12 en 1993, désencadrement en 1996", "Loi 40-17 en 1991, réforme en 1993, BAM en 1996", "Réforme en 2006, désencadrement en 2014, taux en 2019"], 0, "C’est la chronologie donnée dans la synthèse."),
        dq("Quelle loi marocaine de 2014 intègre notamment les banques participatives et établissements de paiement ?", ["Loi 103-12", "Loi 34-03", "Loi 76-03", "Loi 40-17"], 0, "La synthèse rattache ces évolutions à la loi 103-12."),
        dq("Quel risque accompagne une libéralisation mal encadrée ?", ["Une multiplication de prêts risqués et une demande de contrôles après crise", "La disparition de toute concurrence", "L’impossibilité d’épargner", "Une hausse garantie de la stabilité"], 0, "Le document souligne que des crises peuvent raviver la demande de contrôles."),
        dq("Quel est le rôle possible de l’ouverture commerciale dans l’argument de Rajan et Zingales ?", ["Réduire le pouvoir de blocage des acteurs établis", "Rendre les quotas obligatoires", "Empêcher l’entrée de concurrents", "Remplacer le superviseur"], 0, "L’ouverture peut limiter le pouvoir des intérêts en place."),
        dq("Que modifie la loi 40-17 de 2019 selon la synthèse ?", ["Elle renforce l’indépendance de Bank Al-Maghrib", "Elle crée la Bourse de Casablanca", "Elle instaure les quotas de crédit de 1991", "Elle supprime les établissements de paiement"], 0, "Le statut de 2019 renforce l’indépendance de la banque centrale.")
      ]
    ),
    expose(
      "dyn-expose-8a",
      "Exposé 8A — Transformation du secteur bancaire marocain",
      "4",
      "Les réformes, privatisations et rapprochements ont transformé la banque marocaine; la concentration doit être évaluée à la fois par ses gains possibles et ses effets concurrentiels.",
      [
        { title: "Réformes, concentration et concurrence", points: [
          "Après le désencadrement du crédit et la loi bancaire de 1993, les banques choisissent plus librement leurs clients et diversifient leurs activités.",
          "Privatisations et rapprochements, notamment Banque Commerciale du Maroc–Wafabank en 2004, renforcent les grands groupes.",
          "En 2025, les trois premières banques détiennent 61,2 % des actifs du secteur, contre 61,9 % en 2024.",
          "La taille peut réduire les coûts des réseaux; si les économies sont répercutées, les taux peuvent baisser. À l’inverse, peu de prêteurs peuvent réduire le choix et imposer davantage de garanties aux PME.",
          "Pour évaluer la concurrence, examiner tarifs, barrières à l’entrée et facilité de changer de banque."
        ]},
        { title: "Rentabilité et expansion africaine", points: [
          "Le produit net bancaire provient surtout de la marge d’intérêt, des commissions nettes et des opérations de marché.",
          "Les charges d’exploitation et le coût du risque (dont les provisions pour impayés) diminuent le bénéfice.",
          "Le ROE rapporte le résultat net aux fonds propres moyens.",
          "Les filiales africaines diversifient les revenus et accompagnent des entreprises marocaines à l’étranger; BOA Afrique représente 41 % du résultat net part du groupe Bank of Africa en 2025.",
          "Risque de change et difficultés d’une filiale rendent nécessaire la coordination entre superviseurs du pays d’origine et du pays d’accueil."
        ]}
      ],
      [
        ["Concentration bancaire", "Part importante des actifs ou activités détenue par quelques établissements."],
        ["PNB", "Produit net bancaire, issu notamment de la marge d’intérêt, des commissions nettes et des opérations de marché."],
        ["Coût du risque", "Charges associées aux pertes de crédit possibles, notamment provisions pour impayés."],
        ["ROE", "Rendement des fonds propres : résultat net rapporté aux fonds propres moyens."],
        ["Superviseur d’origine / d’accueil", "Autorité qui supervise la banque dans le pays de son siège / autorité du pays où une filiale opère."]
      ],
      [
        dq("Quelle réforme précède la transformation du secteur bancaire décrite ?", ["Désencadrement du crédit et loi bancaire de 1993", "Loi 15-18 et financement collaboratif", "Création du MASI 20 en 2025", "Loi 40-17 seule"], 0, "La synthèse relie ces changements à la réforme de 1993 et au désencadrement."),
        dq("Quel rapprochement est cité en exemple en 2004 ?", ["Banque Commerciale du Maroc et Wafabank", "Bank Al-Maghrib et Maroclear", "BOA et l’AMMC", "Tamwilcom et OPCI"], 0, "Ce rapprochement renforce les grands groupes."),
        dq("Quelle part des actifs les trois premières banques détiennent-elles en 2025 ?", ["61,2 %", "41 %", "14,2 %", "79,2 %"], 0, "Le chiffre indiqué est 61,2 %, contre 61,9 % en 2024."),
        dq("Quel est un avantage possible de la concentration ?", ["Des économies de coûts grâce à la taille des réseaux", "Une concurrence nécessairement plus forte", "La disparition du risque de crédit", "L’accès garanti au financement pour toutes les PME"], 0, "Les coûts peuvent baisser, mais cela dépend de leur répercussion."),
        dq("Quel est un risque possible de la concentration pour une PME ?", ["Moins de prêteurs concurrents et davantage de garanties exigées", "Une obligation de coter ses actions", "Un remboursement sans intérêt", "Une absence d’information financière"], 0, "Moins de choix de prêteurs peut affaiblir le pouvoir de négociation."),
        dq("Quelles composantes alimentent principalement le PNB ?", ["Marge d’intérêt, commissions nettes et opérations de marché", "Impôts, exportations et salaires", "Capitalisation, dividendes et réserves", "Dépôts, prêts interbancaires et inflation"], 0, "Ce sont les trois sources principales répertoriées dans la fiche."),
        dq("Comment calcule-t-on le ROE ?", ["Résultat net / fonds propres moyens", "PNB / nombre de clients", "Crédit / PIB", "Dépôts à vue / prêts longs"], 0, "Le ROE rapporte le bénéfice net aux fonds propres moyens."),
        dq("Quelle part du résultat net part du groupe BOA représente le pôle BOA Afrique en 2025 ?", ["41 %", "61,2 %", "14,2 %", "34,7 %"], 0, "La synthèse indique 41 % pour 2025."),
        dq("Pourquoi les superviseurs des pays d’origine et d’accueil doivent-ils se coordonner ?", ["Pour suivre les filiales transfrontalières, leurs risques de change et leurs difficultés possibles", "Pour fixer ensemble les notes d’examen", "Pour éviter les paiements entre banques", "Pour garantir tous les cours boursiers"], 0, "L’activité transfrontalière nécessite un suivi coordonné.")
      ]
    ),
    expose(
      "dyn-expose-8b",
      "Exposé 8B — Bourse de Casablanca et son évolution",
      "4",
      "L’introduction en Bourse peut financer une entreprise, à condition de distinguer actions nouvelles, cessions, acteurs de marché, liquidité et protection des investisseurs.",
      [
        { title: "Acteurs et déroulement", points: [
          "La réforme de 1993 modernise la Bourse; la société gestionnaire organise les séances et la cotation.",
          "L’AMMC contrôle l’information financière et protège les investisseurs. Une introduction repose sur un prospectus visé, puis des communications régulières.",
          "Les sociétés de bourse transmettent les ordres; le marché les confronte en continu ou à des horaires déterminés.",
          "Maroclear assure la conservation centralisée et intervient dans le règlement-livraison : transfert des titres contre paiement.",
          "Le marché principal accueille notamment les grandes entreprises; le marché alternatif vise les PME."
        ]},
        { title: "Indices, financement et limites", points: [
          "Le MASI suit l’ensemble des actions cotées; le MASI 20 suit vingt valeurs liquides.",
          "En 2025, trois entreprises entrent en Bourse pour 6 milliards de DH; la place compte 80 sociétés en fin d’année et affiche un ratio de liquidité de 14,2 %.",
          "Seules les actions nouvelles apportent des fonds à l’entreprise; une cession rémunère les anciens actionnaires.",
          "Un flottant limité réduit le nombre de titres disponibles et peut freiner la liquidité. Le financement par actions cotées reste accessible à une minorité d’entreprises.",
          "Le 6 avril 2026, un contrat à terme sur le MASI 20 ouvre une possibilité de couverture contre les variations de l’indice."
        ]}
      ],
      [
        ["Prospectus", "Document d’information publié par l’émetteur lors d’une introduction et visé par l’AMMC."],
        ["Règlement-livraison", "Processus qui transfère les titres à l’acheteur contre le paiement dû au vendeur."],
        ["Flottant", "Part des titres effectivement disponible pour les échanges sur le marché."],
        ["MASI / MASI 20", "Indice des actions cotées de Casablanca / indice portant sur vingt valeurs liquides."],
        ["Action nouvelle / cession", "Action nouvelle émise pour financer la société / vente de titres existants qui rémunère les actionnaires vendeurs."]
      ],
      [
        dq("Quel est le rôle de l’AMMC dans l’introduction en Bourse ?", ["Contrôler l’information financière et viser le prospectus", "Conserver les titres à la place de Maroclear", "Transmettre tous les ordres des clients", "Fixer le taux directeur"], 0, "L’AMMC veille à l’information et à la protection des investisseurs."),
        dq("Qui organise les séances et la cotation ?", ["La société gestionnaire de la Bourse", "Maroclear", "Tamwilcom", "Bank Al-Maghrib seule"], 0, "La société gestionnaire organise le marché."),
        dq("Quel est le rôle de Maroclear ?", ["Conservation centralisée et règlement-livraison", "Visa du prospectus", "Émission du taux directeur", "Garantie de crédit aux PME"], 0, "Maroclear intervient après la transaction pour la conservation et le transfert des titres."),
        dq("À qui s’adresse notamment le marché alternatif ?", ["Aux PME", "Aux banques centrales", "Aux seuls États", "Aux fonds de pension étrangers uniquement"], 0, "Le marché alternatif est destiné aux PME."),
        dq("Quelle différence existe entre le MASI et le MASI 20 ?", ["Le MASI suit toutes les actions cotées; le MASI 20 vingt valeurs liquides", "Le MASI est obligataire; le MASI 20 mesure les taux de change", "Le MASI suit les PME seulement", "Ils suivent exactement une seule action"], 0, "Leurs périmètres sont différents."),
        dq("Dans une introduction, quelles actions apportent directement des fonds à l’entreprise ?", ["Les actions nouvelles", "Toutes les cessions d’actions anciennes", "Les obligations revendues", "Les actions détenues par Maroclear"], 0, "La cession apporte le prix au vendeur existant; seules les actions nouvelles financent l’émetteur."),
        dq("Combien d’entreprises sont entrées en Bourse en 2025 selon la synthèse ?", ["Trois, pour un total de 6 milliards de DH", "Une, pour 14,2 milliards de DH", "Vingt, pour 80 milliards de DH", "Six, pour 3 milliards de DH"], 0, "Ce sont les chiffres indiqués pour 2025."),
        dq("Comment un faible flottant affecte-t-il généralement le marché ?", ["Il peut limiter la liquidité en réduisant les titres disponibles", "Il augmente automatiquement le nombre d’entreprises cotées", "Il garantit un cours stable", "Il permet à l’émetteur de recevoir toutes les reventes"], 0, "Peu de titres disponibles à l’échange peut freiner la liquidité."),
        dq("Quel est l’objet du contrat à terme sur MASI 20 lancé le 6 avril 2026 ?", ["Permettre une couverture contre les variations de l’indice", "Remplacer l’indice par une obligation", "Financer directement la Bourse", "Garantir une hausse de toutes les actions"], 0, "Le contrat à terme donne une possibilité de couverture."),
        dq("Que mesure le ratio de liquidité de 14,2 % cité pour 2025 ?", ["Un indicateur de liquidité de la place selon la synthèse", "Le nombre d’introductions en Bourse", "La part du PNB bancaire", "Le taux directeur de Bank Al-Maghrib"], 0, "Il s’agit du ratio de liquidité mentionné pour le marché marocain.")
      ]
    ),
    expose(
      "dyn-expose-9",
      "Exposé 9 — Inclusion financière, paiement mobile et fintech",
      "5",
      "L’inclusion ne se résume pas à posséder un compte : il faut aussi pouvoir utiliser des services de qualité, à un coût raisonnable et en confiance.",
      [
        { title: "Accès, usage et obstacles", points: [
          "L’inclusion financière s’évalue par l’accès, l’usage et la qualité : détention d’un compte, fréquence des paiements, coûts et traitement des réclamations.",
          "Un compte peut exister sans usage numérique si les commerçants refusent les paiements par téléphone ou carte.",
          "Éloignement des agences, revenus irréguliers et faible familiarité numérique peuvent limiter l’usage, notamment pour les femmes, les jeunes et les populations rurales.",
          "Al Barid Bank rapproche les services; la microfinance est encadrée par la loi 50-20; des établissements de paiement peuvent proposer des comptes de paiement sous la loi 103-12."
        ]},
        { title: "Fintech, paiements et protection", points: [
          "L’interopérabilité permet les transferts entre portefeuilles de fournisseurs différents.",
          "Depuis le 1er mai 2025, de nouveaux acteurs autorisés peuvent proposer l’acceptation des paiements par carte aux commerçants.",
          "Les fintech peuvent coopérer avec les banques; la loi 15-18 encadre le financement collaboratif entre porteurs de projets et financeurs.",
          "L’expérience de M-Pesa au Kenya (Suri et Jack) associe l’accès aux transferts et à des changements d’activité, notamment pour les femmes; les effets au Maroc dépendent du coût, de la confiance et du réseau d’acceptation.",
          "Cybersécurité et protection des données limitent les risques de fraude. L’avant-projet 42-25 prévoit un agrément et une supervision des prestataires de crypto-actifs."
        ]}
      ],
      [
        ["Inclusion financière", "Accès, usage et qualité de services financiers adaptés, évalués notamment par leur coût et le traitement des réclamations."],
        ["Interopérabilité", "Capacité de systèmes ou portefeuilles de fournisseurs différents à effectuer des transferts entre eux."],
        ["Établissement de paiement", "Prestataire autorisé à fournir des services de paiement, notamment des comptes de paiement."],
        ["Financement collaboratif", "Mise en relation encadrée de porteurs de projets et de financeurs."]
      ],
      [
        dq("Quelles sont les trois dimensions de l’inclusion financière ?", ["Accès, usage et qualité", "Crédit, inflation et fiscalité", "Réseau, marge et bénéfice", "Profondeur, change et croissance"], 0, "Le document cite explicitement accès, usage et qualité."),
        dq("Pourquoi la possession d’un compte ne garantit-elle pas l’inclusion effective ?", ["Le compte peut être peu utilisé si les services ou paiements ne sont pas acceptés", "Un compte interdit toute épargne", "Les dépôts ne peuvent pas être retirés", "Un compte est toujours un titre boursier"], 0, "L’usage réel dépend entre autres du réseau d’acceptation."),
        dq("Quel obstacle peut limiter l’usage financier dans les zones rurales ?", ["Éloignement des agences", "Excès de flottant", "Règlement-livraison", "Disponibilité de capitaux propres"], 0, "L’éloignement figure parmi les obstacles évoqués."),
        dq("Que permet l’interopérabilité ?", ["Transférer entre portefeuilles de fournisseurs différents", "Garantir un prêt bancaire", "Supprimer les coûts de réseau", "Convertir tout compte en action"], 0, "Elle rend possible le passage entre systèmes de paiement."),
        dq("Quelle loi encadre la microfinance dans la synthèse ?", ["50-20", "103-12", "15-18", "42-25"], 0, "La microfinance est citée comme encadrée par la loi 50-20."),
        dq("Quel est l’objet de la loi 15-18 mentionnée ?", ["Encadrer le financement collaboratif", "Créer le MASI 20", "Réglementer la Bourse de Casablanca", "Fixer la garantie des dépôts"], 0, "Elle encadre la mise en relation de porteurs de projets et financeurs."),
        dq("Quel résultat le document associe à l’étude de M-Pesa au Kenya ?", ["Facilitation des transferts et changements d’activité, notamment pour des femmes", "Une hausse garantie des cours boursiers", "La suppression du besoin de banque centrale", "Une baisse automatique de tous les coûts au Maroc"], 0, "Suri et Jack rapportent ces effets dans le contexte kényan; leur transposition dépend du contexte."),
        dq("Quels facteurs conditionnent les bénéfices des paiements numériques au Maroc ?", ["Coût, confiance et réseau d’acceptation", "Uniquement la taille des banques", "Les rendements d’échelle agricoles", "Le taux de change fixe"], 0, "La synthèse insiste sur ces conditions."),
        dq("Quel risque la cybersécurité et la protection des données cherchent-elles à limiter ?", ["La fraude", "La sélection des élus", "Le coût des obligations", "La baisse de l’inflation"], 0, "Ces protections sont mentionnées comme réponses au risque de fraude."),
        dq("Que prévoit l’avant-projet 42-25 cité ?", ["Agrément et supervision des prestataires de crypto-actifs", "La suppression des comptes de paiement", "La garantie des actions nouvelles", "Le remplacement de la loi 103-12"], 0, "La synthèse le présente comme un avant-projet relatif aux prestataires de crypto-actifs.")
      ]
    ),
    expose(
      "dyn-expose-10",
      "Exposé 10 — Comment mesurer le développement financier ?",
      "5",
      "Une mesure complète distingue profondeur, accès, efficience et stabilité; aucun indicateur isolé ne résume la performance d’un système financier.",
      [
        { title: "Quatre dimensions", points: [
          "Profondeur : taille des institutions ou marchés, par exemple crédit privé ou capitalisation boursière rapportés au PIB.",
          "Accès : personnes et entreprises pouvant utiliser les services ou émettre des titres.",
          "Efficience : coûts d’intermédiation et facilité des échanges.",
          "Stabilité : résistance aux chocs, appréciée notamment par créances en souffrance, fonds propres et volatilité des cours.",
          "L’indice du FMI combine profondeur, accès et efficience pour institutions et marchés (six sous-indices de base); la stabilité doit être examinée séparément."
        ]},
        { title: "Données d’accès et priorités marocaines", points: [
          "Global Findex 2025 mesure la détention d’un compte en 2024 chez les personnes de 15 ans et plus.",
          "Au Maroc : compte détenu par 34,7 % des femmes et 54,6 % des hommes, soit un écart de 19,9 points.",
          "Écart femmes-hommes : Tunisie 23 points, Jordanie 19,7, Égypte 5,8. Un faible écart peut cependant refléter un accès faible pour les deux groupes; en Égypte, 46 % des hommes ont un compte contre 54,6 % au Maroc.",
          "La synthèse identifie comme priorités l’accès des femmes, le financement des TPME, la liquidité boursière, le coût du crédit et les défauts de paiement."
        ]}
      ],
      [
        ["Profondeur", "Taille des institutions et marchés relativement à l’économie, souvent mesurée par des ratios au PIB."],
        ["Accès financier", "Possibilité pour les personnes et entreprises d’utiliser des services ou de lever des fonds."],
        ["Efficience financière", "Coût et facilité avec lesquels le système intermédiat et permet les échanges."],
        ["Stabilité financière", "Capacité à résister aux chocs, observée notamment par qualité des créances, fonds propres et volatilité."],
        ["Point de pourcentage", "Écart arithmétique entre deux taux; 54,6 % − 34,7 % = 19,9 points."]
      ],
      [
        dq("Quelles sont les quatre dimensions retenues pour mesurer le développement financier ?", ["Profondeur, accès, efficience et stabilité", "Croissance, chômage, inflation et impôts", "Crédit, dépôts, billets et salaires", "Liquidité, rentabilité, fiscalité et change"], 0, "La Banque mondiale distingue ces quatre dimensions dans la synthèse."),
        dq("Quel indicateur illustre la profondeur ?", ["Crédit privé ou capitalisation boursière rapportés au PIB", "Nombre de réclamations traitées seulement", "Taux de refus de paiement", "Part des femmes dans la population"], 0, "La profondeur mesure la taille relative des institutions ou marchés."),
        dq("Quels indicateurs renseignent sur la stabilité dans le document ?", ["Créances en souffrance, fonds propres et volatilité des cours", "Nombre de comptes et coût des réclamations uniquement", "Exportations et importations", "Taux d’alphabétisation uniquement"], 0, "La stabilité concerne la résistance aux chocs."),
        dq("Pourquoi examiner la stabilité séparément de l’indice du FMI décrit ?", ["L’indice combine profondeur, accès et efficience; la stabilité est une dimension distincte", "La stabilité n’a aucune importance", "L’indice ne porte que sur le Maroc", "La stabilité est déjà le seul indicateur"], 0, "La synthèse dit que l’indice combine trois dimensions et qu’il faut évaluer la stabilité à part."),
        dq("Quelle population le Global Findex 2025 mesure-t-il pour la détention d’un compte ?", ["Personnes de 15 ans et plus, en 2024", "Enfants de moins de 10 ans en 2025", "Entreprises cotées en 2026", "Banques centrales en 2024"], 0, "La mesure présentée porte sur les personnes de 15 ans et plus et les comptes en 2024."),
        dq("Quel est l’écart femmes-hommes au Maroc dans ces données ?", ["19,9 points", "19,9 % de croissance", "34,7 points", "54,6 points"], 0, "54,6 % − 34,7 % = 19,9 points."),
        dq("Pourquoi un faible écart femmes-hommes ne suffit-il pas à prouver un accès élevé ?", ["Les deux groupes peuvent avoir un accès faible", "Il mesure uniquement la profondeur", "Il garantit l’usage quotidien", "Il mesure la liquidité des actions"], 0, "Un écart réduit peut coexister avec un niveau de détention bas pour tous."),
        dq("Quel est le taux de détention de compte chez les hommes en Égypte cité dans la synthèse ?", ["46 %", "5,8 %", "19,7 %", "54,6 %"], 0, "La synthèse compare 46 % en Égypte à 54,6 % au Maroc."),
        dq("Quel objectif est cité parmi les priorités du Maroc ?", ["Améliorer l’accès des femmes et le financement des TPME", "Augmenter l’écart d’accès entre les sexes", "Supprimer les mesures de stabilité", "Remplacer les marchés par le seul crédit"], 0, "La synthèse cite l’accès des femmes, les TPME et la liquidité boursière."),
        dq("Pourquoi faut-il suivre aussi le coût du crédit et les défauts de paiement ?", ["Ils complètent la mesure des progrès au-delà de la taille ou de l’accès", "Ils remplacent l’ensemble des quatre dimensions", "Ils mesurent uniquement la parité", "Ils démontrent la causalité à eux seuls"], 0, "Les indicateurs de coût et de risque apportent des informations complémentaires.")
      ]
    )
  ]
};
