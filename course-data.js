const q = (question, options, answer, explanation) => ({ question, options, answer, explanation });

window.COURSE_DATA = {
  dynamique: {
    title: "Dynamique des systèmes financiers",
    description: "Fiche d’examen et sujets de dissertation : repères, mécanismes financiers et plans à maîtriser.",
    files: [{
      id: "dynamique-modele",
      title: "Dynamique des systèmes financiers I — Modèle de dissertation",
      source: "Modele_dissertation_DSFI (1).pdf",
      file: "dynamique/Modele_dissertation_DSFI (1).pdf",
      intro: "Le document fournit une trame de dissertation et dix sujets de cours. Utilise les définitions ci-dessous pour comprendre les notions mobilisées, puis complète chaque plan avec les exemples et les données vus en cours.",
      notice: "Le PDF est une trame d’examen, pas le cours complet : il ne donne ni les développements ni les exemples chiffrés des dix sujets. Cette fiche explicite les notions générales nécessaires pour travailler le plan; ajoute les faits précis du cours, surtout pour le cas marocain.",
      sections: [
        { title: "Construire la dissertation", points: [
          "Introduction : situer le sujet, définir la notion centrale, présenter la tension ou la limite, formuler une problématique et annoncer deux axes.",
          "Partie I : avancer un mécanisme, l’expliquer, puis l’illustrer par un exemple bancaire, boursier ou monétaire pertinent.",
          "Transition : résumer ce que le premier axe établit et faire apparaître la limite ou la question qui justifie la seconde partie.",
          "Partie II : analyser une limite, une évolution ou une différence; conclure par une condition de réussite.",
          "Conclusion : répondre directement à la problématique, rappeler l’apport des deux axes et nommer la priorité concrète pour le Maroc.",
          "Les parenthèses de la trame sont des espaces à remplacer par tes idées; retire-les ensuite et ne récite pas les indications de rédaction."
        ]},
        { title: "Les dix sujets du document", points: [
          "Finance et croissance : opposer le financement de projets productifs au risque d’un excès de crédit.",
          "Intermédiaires financiers : expliquer la surveillance des prêts, puis examiner le risque de panique.",
          "Banques et marchés : comparer leurs avantages et leurs limites, puis expliquer leur complémentarité.",
          "Marchés de capitaux : présenter l’émission de titres et le rôle de leur revente.",
          "Monnaie : relier la création monétaire au crédit et au rôle de Bank Al-Maghrib.",
          "Libéralisation : comparer le crédit encadré aux effets et aux risques de l’assouplissement.",
          "Banques marocaines : traiter les réformes puis la concentration bancaire.",
          "Bourse de Casablanca : relier sa modernisation à l’accès des entreprises au financement.",
          "Inclusion financière : distinguer l’accès à un compte de son usage réel.",
          "Développement financier : articuler profondeur, accès, efficience et stabilité."
        ]},
        { title: "Méthode d’analyse", points: [
          "Pour chaque mécanisme, nomme l’acteur, l’action, la conséquence directe et le lien avec la question.",
          "Pour chaque limite, identifie qui supporte le risque, dans quelles circonstances, et quelle règle ou institution peut l’atténuer.",
          "Un bon exemple ne remplace pas l’argument : explique ce qu’il démontre et ses limites.",
          "Évite les affirmations absolues : le crédit, la libéralisation ou la modernisation peuvent produire des effets différents selon les conditions."
        ]}
      ],
      definitions: [
        ["Système financier", "Ensemble des institutions, marchés, instruments et règles qui organisent l’épargne, le financement et les paiements."],
        ["Intermédiation financière", "Mise en relation des épargnants et des emprunteurs par un intermédiaire, notamment une banque, qui transforme et surveille les financements."],
        ["Marché de capitaux", "Marché où des agents obtiennent ou placent des financements à moyen ou long terme, notamment par l’émission de titres."],
        ["Crédit", "Mise à disposition de fonds aujourd’hui contre un remboursement futur, généralement avec intérêts et selon des conditions convenues."],
        ["Création monétaire par le crédit", "Lorsqu’une banque accorde un prêt, elle inscrit simultanément un dépôt au bénéfice de l’emprunteur; le remboursement du principal réduit cette monnaie scripturale."],
        ["Inclusion financière", "Possibilité d’accéder à des services financiers adaptés et de les utiliser réellement à un coût raisonnable."],
        ["Profondeur financière", "Importance des marchés et des financements relativement à la taille de l’économie; elle ne garantit à elle seule ni un accès équitable ni la stabilité."],
        ["Efficience financière", "Capacité du système à orienter les ressources vers des usages utiles, avec des coûts et une information maîtrisés."],
        ["Stabilité financière", "Capacité du système à assurer ses fonctions essentielles malgré des chocs, sans crise généralisée des institutions ou des marchés."],
        ["Concentration bancaire", "Part importante de l’activité détenue par un petit nombre de banques; elle peut accompagner des économies d’échelle, mais aussi réduire la concurrence."],
        ["Liquidité d’un titre", "Possibilité de l’acheter ou le revendre rapidement sans variation excessive de son prix."],
        ["Bank Al-Maghrib", "Banque centrale du Maroc; elle conduit la politique monétaire et contribue à la régulation et à la stabilité du système bancaire."]
      ],
      quiz: [
        q("Quelle est la fonction générale du système financier décrite dans la trame ?", ["Organiser uniquement les recettes fiscales", "Permettre l’épargne, le financement et les paiements", "Fixer directement tous les prix", "Remplacer les entreprises dans la production"], 1, "Le document présente ces trois fonctions dans sa phrase d’ouverture."),
        q("Dans le sujet « Finance et croissance », quelle tension le plan suggère-t-il ?", ["Projets productifs et excès de crédit", "Épargne publique et impôts", "Exportations et importations", "Inflation et chômage"], 0, "Le PDF propose explicitement « projets productifs → excès de crédit »."),
        q("Quel est le rôle de l’intermédiaire financier dans un prêt ?", ["Garantir que l’emprunteur ne prendra aucun risque", "Évaluer et surveiller le financement, tout en transformant l’épargne en crédit", "Fixer les revenus des ménages", "Supprimer le besoin de remboursement"], 1, "L’intermédiaire met en relation des agents et contribue à surveiller le risque de crédit."),
        q("Que distingue l’inclusion financière ?", ["L’accès à un compte et son usage réel", "Le profit et le chiffre d’affaires", "Le marché primaire et l’impôt", "Le taux nominal et le taux réel"], 0, "Posséder un compte ne prouve pas que les services soient utilisés ou adaptés."),
        q("À quoi sert principalement l’émission de titres sur un marché de capitaux ?", ["À financer un émetteur en levant des fonds auprès des investisseurs", "À annuler les dettes publiques", "À remplacer la monnaie centrale", "À garantir la hausse du titre"], 0, "L’émission correspond à la mise en circulation initiale de titres pour obtenir du financement."),
        q("Pourquoi le document mentionne-t-il la revente des titres ?", ["Elle permet au titre d’être échangé après son émission et concerne sa liquidité", "Elle efface les obligations de l’émetteur", "Elle transforme automatiquement une action en dépôt bancaire", "Elle fixe les taux d’imposition"], 0, "La possibilité de revente est un aspect du fonctionnement du marché secondaire et de la liquidité."),
        q("Que fait une banque lorsqu’elle accorde un prêt bancaire classique ?", ["Elle crée généralement un dépôt correspondant au crédit inscrit", "Elle imprime des billets", "Elle transfère automatiquement des réserves à chaque citoyen", "Elle garantit que la dépense ne causera aucune inflation"], 0, "Le crédit bancaire crée habituellement un dépôt; cela ne signifie pas que les banques créent des billets ou prêtent sans contraintes."),
        q("Quel est le rôle de Bank Al-Maghrib dans les thèmes de la fiche ?", ["La politique monétaire et la contribution à la stabilité financière", "L’administration de toutes les entreprises privées", "La fixation de chaque prix de détail", "La gestion des conseils communaux"], 0, "Le plan relie la monnaie créée par le crédit au rôle de la banque centrale."),
        q("Pourquoi la libéralisation financière doit-elle être analysée avec ses limites ?", ["Parce qu’elle peut modifier l’offre de crédit, mais aussi accroître certains risques", "Parce qu’elle élimine toutes les banques", "Parce qu’elle rend les marchés toujours stables", "Parce qu’elle interdit les paiements"], 0, "Le sujet oppose le crédit encadré aux effets de la libéralisation; les résultats dépendent des conditions et de la supervision."),
        q("Qu’évalue-t-on avec la profondeur financière ?", ["L’ampleur des financements et marchés relativement à l’économie", "Le nombre de billets en circulation dans un seul établissement", "La rentabilité de chaque ménage", "La durée de chaque emprunt"], 0, "La profondeur décrit une dimension de taille; elle ne prouve pas à elle seule l’accès, l’efficience ou la stabilité."),
        q("Un système très profond est nécessairement stable et accessible à tous.", ["Vrai dans tous les cas", "Faux : profondeur, accès, efficience et stabilité sont des dimensions distinctes", "Vrai seulement si les banques sont nombreuses", "Impossible, car la profondeur mesure les prix"], 1, "Le dernier sujet demande précisément d’articuler ces dimensions sans les confondre."),
        q("Quel plan respecte le mieux la trame d’examen ?", ["Une liste d’exemples sans problématique", "Un mécanisme expliqué puis une limite ou condition, avec réponse finale", "Une introduction sans définition et une conclusion sans réponse", "Deux parties qui répètent la même idée"], 1, "La trame exige une démonstration en deux axes et une réponse directe."),
        q("La concentration bancaire peut-elle avoir à la fois des avantages et des risques ?", ["Non, elle est toujours bénéfique", "Oui : économies d’échelle possibles, mais concurrence potentiellement plus faible", "Non, elle signifie que les ménages possèdent les banques", "Oui, mais uniquement lorsqu’il n’y a pas de prêts"], 1, "La fiche doit présenter les deux côtés plutôt qu’affirmer un effet automatique."),
        q("À quoi sert la transition entre les parties ?", ["À répéter mot pour mot l’introduction", "À faire le bilan du premier axe et introduire l’enjeu du second", "À ajouter une nouvelle définition sans rapport", "À remplacer la conclusion"], 1, "La transition relie les étapes du raisonnement."),
        q("Que doit-on faire des passages entre parenthèses du modèle ?", ["Les apprendre comme des faits", "Les remplacer par ses idées et supprimer les parenthèses", "Les recopier sans les modifier", "Les déplacer dans la conclusion"], 1, "C’est l’instruction explicite de la fiche d’examen.")
      ]
    }]
  },

  methodologie: {
    title: "Méthodologie",
    description: "Fiches et QCM organisés document par document pour réviser les 12 PDF du dossier.",
    files: [
      {
        id: "constitution",
        title: "Constitution marocaine de 2011 — Préambule et articles 1 à 180",
        source: "_Nouvelle_Constitution_ Maroc_2011_summary.pdf",
        file: "Methdologie/_Nouvelle_Constitution_ Maroc_2011_summary.pdf",
        intro: "Repères sur l’organisation du texte, les droits, les institutions, les contrôles, les collectivités et la révision constitutionnelle.",
        sections: [
          { title: "Fondements et droits", points: [
            "Le texte de 2011 comprend un préambule et 180 articles répartis en 14 titres. Le préambule fait partie de la Constitution et affirme une identité plurielle.",
            "Articles 1–18 : forme de l’État et souveraineté, religion et langues, primauté de la loi, partis, syndicats, opposition et participation des citoyens.",
            "Articles 14–15 : la motion législative propose une initiative dans le domaine de la loi; la pétition adresse une demande aux pouvoirs publics. Des lois organiques précisent les conditions.",
            "Articles 19–40 : égalité, libertés et garanties individuelles, droits politiques et sociaux, propriété, devoirs et solidarité.",
            "Égalité : jouissance égale des droits reconnus. Parité : recherche d’une participation équilibrée des femmes et des hommes.",
            "Pour analyser un droit : identifier l’article, préciser ses conditions ou restrictions, puis repérer la voie de contrôle. Un droit reconnu et son application concrète sont deux choses distinctes."
          ]},
          { title: "Institutions et contre-pouvoirs", points: [
            "Le Roi exerce des attributions définies par la Constitution; les articles 41 et 42 distinguent notamment la fonction religieuse et le rôle de chef de l’État.",
            "Le chef du gouvernement est nommé dans le parti arrivé en tête aux élections de la Chambre des représentants; les ministres sont nommés sur sa proposition. Le programme gouvernemental doit obtenir la confiance prévue à l’article 88.",
            "Le Parlement comprend deux chambres. Il vote la loi, contrôle l’action du gouvernement et évalue les politiques publiques.",
            "La justice est indépendante du législatif et de l’exécutif. La Cour constitutionnelle contrôle les normes et certains scrutins; une question de constitutionnalité peut être soulevée dans les conditions prévues.",
            "Confiance, censure et interpellation sont des procédures différentes : distingue toujours leur initiateur, leur seuil et leur effet.",
            "Les collectivités territoriales disposent de la libre administration dans les limites de leurs compétences; les transferts de compétences doivent être accompagnés de ressources."
          ]},
          { title: "Contrôle, services publics et révision", points: [
            "Les juridictions financières contrôlent les fonds publics; plusieurs instances spécialisées ont des rôles distincts de médiation, protection ou régulation.",
            "Les services publics doivent notamment rechercher l’égalité d’accès, une couverture équitable du territoire et la continuité.",
            "L’article 175 protège la religion musulmane, la forme monarchique, le choix démocratique et les acquis constitutionnels relatifs aux droits et libertés.",
            "La fiche décrit le texte constitutionnel; elle ne mesure pas, à elle seule, l’application effective de ses dispositions."
          ]}
        ],
        definitions: [
          ["Souveraineté nationale", "Pouvoir attribué à la Nation, exercé par les voies constitutionnelles, notamment le référendum et les représentants."],
          ["Motion législative", "Initiative citoyenne visant à proposer un texte dans le domaine de la loi, selon les conditions fixées par la loi organique."],
          ["Pétition", "Demande adressée aux pouvoirs publics par les citoyens, selon les règles prévues."],
          ["Bicamérisme", "Organisation du Parlement en deux chambres : représentants et conseillers."],
          ["Question de constitutionnalité", "Procédure par laquelle une partie à un procès peut contester une disposition législative applicable au litige, selon les conditions constitutionnelles."],
          ["Compétence transférée", "Attribution confiée à une collectivité territoriale; le transfert doit être accompagné des ressources correspondantes."]
        ],
        quiz: [
          q("Combien d’articles et de titres la Constitution de 2011 comprend-elle selon la fiche ?", ["180 articles et 14 titres", "150 articles et 12 titres", "200 articles et 10 titres", "180 articles et 18 titres"], 0, "La fiche indique un préambule et 180 articles en quatorze titres."),
          q("Que distingue l’article 19 dans la fiche ?", ["Égalité des droits et objectif de parité", "Pétition et référendum", "La loi et le règlement", "Compétence propre et transférée"], 0, "L’égalité porte sur les droits reconnus; la parité met l’accent sur une participation équilibrée."),
          q("Que vise une pétition au sens des articles 14–15 ?", ["Proposer une demande aux pouvoirs publics", "Nommer un ministre", "Dissoudre une chambre", "Annuler une décision judiciaire"], 0, "La motion législative et la pétition ont des objectifs différents."),
          q("Qui nomme le chef du gouvernement selon l’article 47 présenté ?", ["Le Roi, dans le parti arrivé en tête aux élections de la Chambre des représentants", "La Cour constitutionnelle", "La Chambre des conseillers", "Le Conseil supérieur du pouvoir judiciaire"], 0, "C’est le mécanisme résumé par la fiche."),
          q("Quelle est l’une des fonctions constitutionnelles du Parlement ?", ["Voter la loi, contrôler le gouvernement et évaluer les politiques publiques", "Diriger les tribunaux", "Nommer tous les walis", "Conduire seul la politique monétaire"], 0, "La fiche cite ces trois fonctions."),
          q("Quel est l’effet de l’adoption d’une motion de censure dans les conditions requises ?", ["La démission collective du gouvernement", "La dissolution automatique des deux chambres", "L’annulation de la Constitution", "La nomination immédiate d’un nouveau Roi"], 0, "La censure adoptée entraîne la démission collective du gouvernement."),
          q("Que contrôle notamment la Cour constitutionnelle ?", ["Certaines normes et la régularité de certaines élections et référendums", "La gestion quotidienne de toutes les communes", "Chaque contrat privé", "Les dépenses de chaque ménage"], 0, "La fiche décrit le contrôle des lois organiques, règlements parlementaires et scrutins concernés."),
          q("Que doivent accompagner les compétences transférées aux collectivités ?", ["Les ressources correspondantes", "Une obligation de référendum local", "La suppression des conseils élus", "Une tutelle judiciaire"], 0, "La fiche rappelle le principe d’accompagnement des ressources."),
          q("Quel ensemble est protégé par l’article 175 selon le document ?", ["Religion musulmane, forme monarchique, choix démocratique et acquis relatifs aux droits et libertés", "Toutes les politiques publiques en vigueur", "La composition du gouvernement", "Les budgets régionaux"], 0, "Ce sont les quatre limites à la révision listées dans la fiche."),
          q("La fiche prouve-t-elle que chaque droit constitutionnel est effectivement réalisé ?", ["Oui, le texte suffit à prouver l’application", "Non, elle présente l’organisation juridique sans mesurer l’application effective", "Oui, car elle cite les articles 1 à 180", "Non, car la Constitution ne contient pas de droits"], 1, "La fiche précise expressément qu’elle n’évalue pas l’application effective.")
        ]
      },
      {
        id: "oral",
        title: "Comment préparer et donner un exposé ? — Méthodologie de l’oral",
        source: "Comment préparer et donner un exposé S6 SC PO_summary.pdf",
        file: "Methdologie/Comment préparer et donner un exposé S6 SC PO_summary.pdf",
        intro: "Un exposé réussi sélectionne un message, démontre sa pertinence avec des preuves et garde du temps pour la conclusion et les questions.",
        sections: [
          { title: "Les objectifs et la préparation", points: [
            "L’orateur informe, convainc et maintient l’attention. Vérifie le contenu avec trois questions : Quoi ? Pourquoi ? Comment ?",
            "Prépare une à trois idées à laisser au public; annonce-les, étaye-les par des preuves et reprends-les en conclusion.",
            "Les neuf étapes : analyser le public et les contraintes; esquisser; fixer l’objectif; se documenter; organiser; illustrer; préparer l’oral; préparer des notes; répéter.",
            "Le plan comporte généralement deux ou trois parties, cinq au maximum, reliées par des transitions.",
            "Pour une diapositive de résultats, applique QRC : Question dans le titre, Résultat visible et correctement légendé, Conclusion sur ce que les données permettent d’affirmer."
          ]},
          { title: "Support, temps et prestation", points: [
            "Le support recommande un fond sobre, un contraste lisible, trois ou quatre couleurs au plus, une ou deux polices, peu de lignes et des graphiques légendés avec leurs unités.",
            "Pour quinze minutes, un exemple de répartition est 3 minutes d’introduction, 10 minutes de développement et 2 minutes de conclusion.",
            "Répète avec un chronomètre et repère où tu dois être à mi-parcours; raccourcis d’abord un exemple secondaire si tu dépasses.",
            "Le jour J : vérifier la salle et le matériel, regarder le public, adapter volume et débit et utiliser des notes courtes.",
            "Pour les questions : écouter jusqu’au bout, reformuler si nécessaire, répondre brièvement, justifier et signaler une limite."
          ]}
        ],
        definitions: [
          ["Déclencheur", "Accroche qui attire l’attention et conduit directement au sujet."],
          ["Transition", "Phrase qui récapitule un résultat et explique pourquoi le point suivant est nécessaire."],
          ["Iconographie", "Images, graphiques et autres représentations utilisés pour soutenir le raisonnement."],
          ["Aide-mémoire", "Notes brèves qui aident à retrouver un chiffre ou un enchaînement sans lire un texte complet."],
          ["Résultat négatif", "Résultat qui ne confirme pas l’hypothèse; il doit être expliqué ou conduire à un nouveau test."]
        ],
        quiz: [
          q("Quelles sont les trois questions de contrôle du contenu ?", ["Où ? Quand ? Combien ?", "Quoi ? Pourquoi ? Comment ?", "Qui ? Combien ? À quelle heure ?", "Quoi ? Où ? Avec qui ?"], 1, "Elles servent à définir le sujet, faire ressortir son enjeu et exposer la démarche."),
          q("Combien d’idées principales conseille le test de préparation ?", ["Une à trois", "Sept à dix", "Exactement six", "Aucune idée annoncée"], 0, "Le document recommande une à trois idées que l’on veut laisser au public."),
          q("Quelle étape vient après l’esquisse dans les neuf étapes ?", ["Fixer l’objectif", "Répondre au jury", "Conclure", "Mettre en page les notes"], 0, "Après l’esquisse, on formule ce que le public devra savoir ou expliquer."),
          q("Que signifie QRC pour une diapositive de résultats ?", ["Question, Résultat, Conclusion", "Quantité, Recherche, Calcul", "Qualité, Référence, Citation", "Question, Réponse, Correction"], 0, "Le titre pose la question, la figure présente le résultat et une phrase en tire la conclusion."),
          q("Quel découpage de quinze minutes est donné comme exemple ?", ["3 min intro, 10 min corps, 2 min conclusion", "5 min intro, 5 min corps, 5 min conclusion", "1 min intro, 13 min corps, 1 min conclusion", "10 min intro, 3 min corps, 2 min conclusion"], 0, "C’est l’une des répartitions proposées; la répétition permet de l’ajuster."),
          q("Si le temps manque pendant l’exposé, que conseille la fiche ?", ["Parler plus vite jusqu’à la fin", "Raccourcir un exemple secondaire plutôt que sacrifier toute la conclusion", "Supprimer toutes les transitions", "Lire chaque diapositive"], 1, "La recommandation protège le temps consacré aux résultats et à la conclusion."),
          q("Comment répondre à une question ambiguë ?", ["L’ignorer", "La reformuler avant de répondre", "Changer de sujet", "Donner une longue réponse sans vérifier"], 1, "Écouter puis reformuler permet de traiter la question réellement posée."),
          q("Quel est l’objectif d’un résultat négatif en recherche personnelle ?", ["Le cacher", "L’expliquer ou proposer un nouveau test", "Le présenter comme une preuve définitive", "Supprimer les données"], 1, "Le document demande d’expliquer le résultat négatif ou de prévoir un test.")
        ]
      },
      {
        id: "economie-intro",
        title: "Introduction à l’économie — Courants et outils",
        source: "COURS INTRODUCTION A L'ECONOMIE S1 SC POL 1415_summary.pdf",
        file: "Methdologie/COURS INTRODUCTION A L'ECONOMIE S1 SC POL 1415_summary.pdf",
        intro: "Le document associe des outils d’analyse des marchés et de la comptabilité nationale à une lecture historique des rapports de production.",
        sections: [
          { title: "Courants économiques", points: [
            "Mercantilistes : puissance de l’État, commerce extérieur et protection des manufactures. Physiocrates : produit net agricole et circulation des revenus chez Quesnay.",
            "Classiques : production, division du travail et répartition (Smith, Ricardo). Marx : classes, salariat, plus-value et accumulation. Néoclassiques : arbitrages sous contrainte de rareté et utilité marginale.",
            "Keynes : une demande globale insuffisante peut laisser la production sous le plein emploi; l’investissement et les anticipations comptent.",
            "Repères : Malthus compare les rythmes de croissance de la population et des subsistances; Say insiste sur les débouchés; Schumpeter sur l’entrepreneur et l’innovation."
          ]},
          { title: "Marché, choix et calculs", points: [
            "Offre : quantité que les vendeurs souhaitent vendre à un prix donné; demande : quantité que les acheteurs veulent et peuvent acquérir. L’équilibre correspond à l’égalité des deux.",
            "Une demande excédentaire exerce une pression à la hausse; un excédent d’offre exerce une pression à la baisse, toutes choses égales par ailleurs.",
            "Productivité moyenne = production rapportée au travail utilisé; productivité marginale = production supplémentaire obtenue avec une unité de travail de plus.",
            "Élasticité = variation en pourcentage de la grandeur étudiée divisée par la variation en pourcentage du facteur explicatif. Élasticité-prix de la demande généralement négative; l’élasticité croisée positive suggère des substituts, négative des compléments.",
            "Coût d’opportunité : valeur de la meilleure option abandonnée. Externalité : effet sur un tiers qui n’est pas entièrement reflété dans le prix.",
            "Un bien public pur est non rival et non excluable. Les rendements d’échelle décrivent la variation de la production quand tous les facteurs varient."
          ]},
          { title: "PIB, échanges et matérialisme historique", points: [
            "Valeur ajoutée = valeur de production moins consommations intermédiaires. Cette méthode évite le double comptage. PIB par la dépense = consommation + investissement + exportations − importations.",
            "Un stock est mesuré à une date; un flux sur une période. PIB réel/volume neutralise la variation des prix pour comparer la production.",
            "Avantage absolu : produire davantage avec les mêmes ressources. Avantage comparatif : produire à moindre coût d’opportunité; l’échange peut profiter aux deux pays.",
            "Dévaluation : baisse officielle d’une parité en change fixe. Dépréciation : baisse de valeur sur un régime flottant. Droit de douane, quota, subvention et barrière non tarifaire ont des mécanismes distincts.",
            "Matérialisme historique : forces productives + rapports de production forment un mode de production; une formation sociale peut faire coexister plusieurs modes.",
            "Dans l’analyse marxiste du cours, la force de travail est la capacité de travailler; le travail est l’activité accomplie; la plus-value est l’écart entre valeur nouvelle produite et valeur de la force de travail."
          ]}
        ],
        definitions: [
          ["Équilibre de marché", "Situation où la quantité offerte égale la quantité demandée au prix considéré."],
          ["Élasticité-prix", "Variation en pourcentage de la quantité demandée divisée par la variation en pourcentage du prix."],
          ["Valeur ajoutée", "Production moins consommations intermédiaires."],
          ["PIB", "Valeur de la production finale des unités résidentes pendant une période, mesurée selon les conventions de la comptabilité nationale."],
          ["Avantage comparatif", "Capacité à produire un bien avec un coût d’opportunité inférieur à celui d’un partenaire."],
          ["Externalité", "Conséquence d’une activité sur un tiers qui n’est pas entièrement prise en compte par le prix."],
          ["Forces productives", "Travailleurs, savoir-faire, instruments et moyens matériels qui rendent la production possible."],
          ["Rapports de production", "Relations sociales qui organisent la propriété, la direction du travail et la répartition du produit."]
        ],
        quiz: [
          q("Selon les physiocrates présentés, quelle activité dégage le produit net ?", ["L’agriculture", "La spéculation boursière", "Le commerce de détail uniquement", "La collecte de taxes"], 0, "Le tableau économique de Quesnay représente la circulation d’un produit net attribué à l’agriculture."),
          q("Quelle question est centrale chez les néoclassiques dans la fiche ?", ["Comment des agents arbitrent entre des usages de ressources rares", "Comment supprimer tous les marchés", "Comment garantir un prix unique mondial", "Comment mesurer seulement la monnaie"], 0, "La rareté et les arbitrages sont des repères néoclassiques."),
          q("Que signifie une demande excédentaire au prix courant ?", ["La demande dépasse l’offre, créant une pression à la hausse", "L’offre dépasse la demande, créant une pression à la baisse", "L’offre et la demande sont nécessairement égales", "Les échanges sont interdits"], 0, "Un manque de biens exerce généralement une pression à la hausse, toutes choses égales par ailleurs."),
          q("Si les autres facteurs sont fixes, que mesure la productivité marginale ?", ["La production supplémentaire obtenue avec une unité de travail supplémentaire", "La production totale divisée par le prix", "Le salaire moyen de l’entreprise", "La valeur de la meilleure option abandonnée"], 0, "La productivité marginale concerne la contribution d’une unité supplémentaire."),
          q("Une élasticité croisée positive suggère généralement que deux biens sont…", ["Des substituts", "Des compléments", "Des biens publics", "Des biens inférieurs"], 0, "Le signe positif indique que la demande d’un bien augmente quand le prix de l’autre augmente."),
          q("Comment calcule-t-on la valeur ajoutée ?", ["Production moins consommations intermédiaires", "Ventes plus importations", "PIB moins salaires", "Prix divisé par quantité"], 0, "La valeur ajoutée évite de compter plusieurs fois les intrants déjà produits."),
          q("Dans le calcul du PIB par la dépense, les importations sont…", ["Soustraites", "Ajoutées deux fois", "Ignorées dans tous les cas", "Comptées comme investissement"], 0, "On soustrait les importations afin de ne pas attribuer à la production intérieure les biens produits à l’étranger."),
          q("Quelle distinction sépare stock et flux ?", ["Le stock se mesure à une date, le flux pendant une période", "Le stock est toujours monétaire, le flux jamais", "Un stock est une dépense, un flux un prix", "Aucune : les deux termes sont identiques"], 0, "Le patrimoine est un exemple de stock; le revenu sur une période est un flux."),
          q("L’avantage comparatif dépend principalement…", ["Du coût d’opportunité", "Du nombre de travailleurs seulement", "Du taux d’inflation uniquement", "Du prix absolu sans comparaison"], 0, "Un pays peut avoir un avantage comparatif même s’il n’a pas l’avantage absolu."),
          q("Quel est le coût d’opportunité d’un choix ?", ["La valeur de la meilleure option à laquelle on renonce", "La dépense comptable totale, toujours", "Le coût social des impôts", "Le prix de vente du produit"], 0, "Il mesure l’alternative abandonnée, qui n’est pas nécessairement une dépense monétaire."),
          q("Quelle propriété caractérise un bien public pur ?", ["Non-rivalité et non-excluabilité", "Rivalité et exclusion faciles", "Propriété nécessairement étatique", "Prix de marché nul en toute situation"], 0, "Le caractère public économique dépend de ces propriétés, pas seulement du statut du producteur."),
          q("Comment distinguer dévaluation et dépréciation dans la fiche ?", ["Dévaluation en change fixe; dépréciation sur un marché flottant", "Dévaluation pour les prix; dépréciation pour les salaires", "Ce sont des synonymes exacts", "Dévaluation par une entreprise; dépréciation par une banque"], 0, "La distinction dépend du régime de change et du mécanisme de baisse de valeur."),
          q("Qu’est-ce que la plus-value chez Marx dans le document ?", ["L’écart entre valeur nouvelle produite et valeur de la force de travail", "Le prix de revente d’une action", "Un impôt sur les produits", "Le revenu total de l’État"], 0, "Il s’agit de la définition rappelée dans la synthèse du chapitre sur le capitalisme."),
          q("Pourquoi comparer un PIB en volume ?", ["Pour neutraliser la variation des prix et suivre les quantités produites", "Pour inclure les importations deux fois", "Pour mesurer directement le bien-être individuel", "Pour ignorer la période étudiée"], 0, "Le PIB en volume distingue croissance des prix et évolution de la production réelle.")
        ]
      },
      {
        id: "phrase-idee",
        title: "Différence entre phrase, idée et paragraphe",
        source: "différence entre phrase_summary (1).pdf",
        file: "Methdologie/diffe%CC%81rence%20entre%20phrase_summary%20(1).pdf",
        intro: "Un paragraphe efficace développe une seule idée : il l’énonce, l’explique et l’illustre, sans ajouter de phrases hors sujet.",
        sections: [
          { title: "Passer de la phrase à l’idée", points: [
            "La phrase est une forme d’énoncé; l’idée est le message à retenir; le paragraphe organise plusieurs phrases autour d’une idée principale.",
            "Distingue thème et idée : le thème répond à « de quoi parle le texte ? », l’idée à « que dit l’auteur sur ce thème ? ».",
            "Un paragraphe peut suivre : idée principale → explication du pourquoi ou du comment → exemple concret → retour à l’idée.",
            "Le repère de quatre à six phrases est un exercice, pas une règle rigide : la longueur dépend de ce qu’il faut expliquer."
          ]},
          { title: "Connecteurs et révision", points: [
            "D’abord / ensuite organisent; en effet / car justifient; par exemple / notamment illustrent; cependant / pourtant nuancent; ainsi / donc concluent.",
            "Pour relire, résume le paragraphe en une phrase puis vérifie que chaque phrase explique, illustre ou précise le message.",
            "Coupe les phrases trop longues et remplace les connecteurs qui ne correspondent pas au lien logique."
          ]}
        ],
        definitions: [
          ["Thème", "Sujet général dont parle un texte."],
          ["Idée principale", "Message précis que l’auteur veut faire comprendre à propos du thème."],
          ["Paragraphe", "Ensemble organisé de phrases qui développe une idée principale."],
          ["Connecteur logique", "Mot ou expression qui rend explicite le lien entre deux idées ou étapes."]
        ],
        quiz: [
          q("Quelle est la différence entre thème et idée principale ?", ["Le thème est le sujet général; l’idée dit ce que l’auteur affirme sur ce sujet", "Le thème est toujours la conclusion; l’idée est le titre", "Ils sont identiques", "Le thème est un exemple; l’idée un connecteur"], 0, "La question « de quoi parle-t-on ? » repère le thème; « que dit-on ? » repère l’idée."),
          q("À quoi sert principalement un paragraphe ?", ["À développer une idée principale avec des phrases liées", "À rassembler des phrases sans rapport", "À remplacer tous les connecteurs", "À répéter le titre"], 0, "Les phrases doivent se rattacher à la même idée centrale."),
          q("Quel ordre est le plus utile pour développer une idée ?", ["Idée, explication, exemple, retour à l’idée", "Exemple, digression, nouvelle idée, titre", "Conclusion, idée, thème, notes", "Connecteurs seulement"], 0, "Le schéma relie le message à son mécanisme et à une illustration."),
          q("Quel connecteur introduit normalement une nuance ?", ["Cependant", "D’abord", "Par exemple", "Donc"], 0, "« Cependant » signale une opposition ou une restriction."),
          q("Que faut-il faire si un exemple ne soutient pas l’idée principale ?", ["Le supprimer ou expliquer son lien", "Le garder parce qu’il est intéressant", "Le déplacer au hasard", "Le remplacer par une définition"], 0, "Chaque phrase doit expliquer, illustrer ou préciser le message du paragraphe."),
          q("Le repère de quatre à six phrases est-il une obligation absolue ?", ["Non, c’est un repère d’exercice; la longueur dépend de l’explication nécessaire", "Oui, chaque paragraphe doit avoir exactement six phrases", "Oui, une phrase de moins annule le paragraphe", "Non, un paragraphe ne peut contenir qu’une phrase"], 0, "Le document présente ce nombre comme un repère, pas une règle universelle.")
        ]
      },
      {
        id: "farag-foda",
        title: "Farag Foda — La vérité absente",
        source: "Farag_Foda_Fiche_de_lecture (1).pdf",
        file: "Methdologie/Farag_Foda_Fiche_de_lecture%20(1).pdf",
        intro: "Cette fiche restitue l’argumentation de Foda : une promesse de justice doit être examinée à travers des règles, des institutions et des résultats, pas seulement la vertu supposée d’un dirigeant.",
        notice: "Il s’agit de la thèse et de la lecture historique présentées dans l’ouvrage. Distingue les récits rapportés, l’interprétation de Foda et les conclusions politiques qu’il en tire; la fiche n’authentifie pas chaque chronique.",
        sections: [
          { title: "Thèse et premiers califes", points: [
            "Foda demande comment un projet politique précise ses règles, ses institutions, la gestion des ressources, la contestation et le remplacement d’un dirigeant.",
            "La « vérité absente » désigne les conflits et décisions que des récits idéalisés du passé risquent de laisser dans l’ombre.",
            "Les modes de succession des premiers califes diffèrent : délibération et allégeance pour Abou Bakr; désignation d’Omar; conseil de six pour Othman; allégeance à Ali dans une crise.",
            "La crise d’Othman met au premier plan les griefs contre les nominations et la gestion, ainsi que l’absence d’une procédure de révocation admise par tous.",
            "Foda sépare le jugement politique porté sur des décisions publiques d’un jugement sur la foi personnelle des dirigeants."
          ]},
          { title: "Omeyyades, Abbassides et conclusion", points: [
            "Chez les Omeyyades, l’expansion et la capacité administrative peuvent coexister avec la répression; puissance et justice sont donc deux critères distincts.",
            "Sous les Abbassides, le livre examine les représailles, les garanties données aux adversaires, les désaccords juridiques et la mihna, épreuve doctrinale imposée à des savants.",
            "L’ijtihad est un effort humain d’interprétation et d’application; les divergences entre juristes montrent que l’application des règles suppose des choix.",
            "La conclusion défend des garanties permettant de contrôler le pouvoir, discuter les décisions, changer de dirigeants et préserver les droits communs des citoyens.",
            "Pour une lecture critique, sépare toujours la source historique, le récit retenu, l’interprétation de Foda et sa proposition politique."
          ]}
        ],
        definitions: [
          ["Califat", "Institution de gouvernement de la communauté après la mort du Prophète; ses formes historiques ont varié."],
          ["Allégeance", "Engagement de reconnaître un dirigeant; Foda interroge les conditions de son retrait."],
          ["Ijtihad", "Effort de raisonnement pour interpréter une règle et l’appliquer à un cas particulier."],
          ["Fiqh", "Compréhension humaine des règles religieuses, élaborée par des juristes; les écoles peuvent diverger."],
          ["Mihna", "Épreuve doctrinale imposée sous des califes abbassides autour de la question du Coran créé."],
          ["Citoyenneté", "Appartenance politique commune sur laquelle Foda fonde l’égalité des droits."]
        ],
        quiz: [
          q("Que signifie « vérité absente » dans la lecture de Foda ?", ["Les aspects du passé que des récits idéalisés laissent dans l’ombre", "Une vérité mathématique inconnue", "L’absence totale de sources", "Un titre juridique officiel"], 0, "Foda réintroduit conflits, décisions contestées et rapports de pouvoir omis par les récits idéalisés."),
          q("Quel problème la crise d’Othman met-elle notamment en évidence ?", ["L’absence d’une procédure de révocation faisant consensus", "La disparition de toute allégeance", "La création de la Cour constitutionnelle", "La fin des débats religieux"], 0, "La contestation du calife ne se résout pas par une procédure acceptée par tous."),
          q("Quel point commun le livre invite-t-il à distinguer ?", ["La vertu personnelle du dirigeant et les garanties institutionnelles", "La foi et le nombre de provinces", "La guerre et le commerce uniquement", "L’écriture et l’oralité"], 0, "Une garantie doit fonctionner même si le dirigeant n’est pas vertueux."),
          q("Quel exemple sert à discuter le pouvoir dynastique omeyyade ?", ["La succession de Yazid et la répression sous son règne", "La création du Parlement bicaméral", "La Révolution française", "La découverte de l’imprimerie"], 0, "La préparation de l’accession de Yazid est étudiée comme un enjeu de succession dynastique."),
          q("Que montre la mihna dans l’analyse des Abbassides ?", ["Le risque qu’un souverain impose une position doctrinale par la contrainte", "La séparation complète de la politique et de la religion", "La naissance des marchés de capitaux", "La suppression du droit"], 0, "La mihna est présentée comme une épreuve doctrinale imposée aux savants."),
          q("Qu’est-ce que l’ijtihad ?", ["Un effort de raisonnement appliqué à l’interprétation d’une règle", "Un impôt sur les récoltes", "Une forme de succession", "Un tribunal militaire"], 0, "C’est une démarche d’interprétation humaine."),
          q("Pourquoi Foda examine-t-il les cas historiques ?", ["Pour discuter les institutions, la responsabilité et le contrôle du pouvoir", "Pour prouver que toutes les périodes sont identiques", "Pour établir un diagnostic médical", "Pour dresser une liste de dirigeants sans analyse"], 0, "Les récits servent à questionner les garanties politiques et l’application des règles."),
          q("Selon la conclusion résumée, sur quoi fonder des droits politiques communs ?", ["La citoyenneté, indépendamment de la confession", "La proximité avec le souverain", "L’appartenance à une dynastie", "La richesse personnelle"], 0, "La fiche rapporte la défense d’une citoyenneté commune."),
          q("Comment traiter une anecdote historique selon la précaution de lecture ?", ["Distinguer le récit rapporté, son interprétation et la conclusion de l’auteur", "La tenir automatiquement pour un fait vérifié", "Ignorer sa source", "La généraliser à toutes les sociétés"], 0, "La fiche insiste sur le statut différent de ces trois éléments."),
          q("Dans le raisonnement de Foda, la vertu d’un dirigeant suffit-elle à garantir la justice ?", ["Oui, elle rend inutiles les règles de contrôle", "Non, des garanties doivent aussi fonctionner quand cette vertu fait défaut", "Oui, si son règne est long", "Non, car aucune règle n’existe"], 1, "La thèse du livre insiste sur les institutions de contrôle et de contestation.")
        ]
      },
      {
        id: "ouardi",
        title: "Hela Ouardi — Les derniers jours de Muhammad",
        source: "Les derniers jours de muhammad, Hela Ouardi-1_summary.pdf",
        file: "Methdologie/Les%20derniers%20jours%20de%20muhammad,%20Hela%20Ouardi-1_summary.pdf",
        intro: "La fiche suit l’enquête de Ouardi sur les derniers jours de Muhammad et la succession, en accordant une attention particulière aux variantes des sources et aux limites de ce qu’on peut établir.",
        notice: "Les intentions attribuées aux personnages sont des interprétations de l’autrice; une version transmise, une hypothèse et un fait établi n’ont pas le même statut. Ne transforme pas une ambiguïté documentaire en certitude.",
        sections: [
          { title: "Sources et méthode", points: [
            "Le livre croise sîra, hadiths, chroniques et sources extérieures. Les traditions peuvent diverger sur témoins, formulation, circonstances et chronologie.",
            "La question centrale est de savoir comment les récits des derniers gestes ont ensuite servi à justifier des positions religieuses et politiques.",
            "Distingue événement rapporté, transmission, interprétation ultérieure et conclusion de l’autrice; la proximité d’une source ne garantit pas à elle seule son exactitude."
          ]},
          { title: "Épisodes et succession", points: [
            "Les chapitres évoquent Tabûk, le col d’al-‘Aqaba, la mort d’Ibrâhîm, le pèlerinage de l’Adieu, Ghadîr Khumm, Oussâma et les tensions autour d’Ali.",
            "La maladie rend importants l’accès au Prophète, la transmission de ses paroles et les personnes qui le remplacent dans certaines fonctions.",
            "Le « jeudi du testament non écrit » rapporte une demande d’écrire un document, une dispute entre présents et l’absence du texte attendu; son contenu ne peut être reconstitué avec certitude.",
            "La direction de la prière par Abou Bakr est un acte rituel rapporté; l’interpréter comme désignation politique est une inférence, pas le même fait.",
            "Les récits sur maladie, traitement, décès, obsèques et Saqîfa divergent. La proximité entre funérailles et débat de succession ouvre une question, mais ne prouve pas à elle seule un complot."
          ]}
        ],
        definitions: [
          ["Sîra", "Récits biographiques consacrés à Muhammad, mis en ordre à partir d’épisodes transmis."],
          ["Hadith", "Récit rapportant notamment une parole ou un geste; plusieurs versions peuvent différer."],
          ["Historiographie", "Étude de la production, de la sélection et de l’utilisation des sources pour écrire l’histoire."],
          ["Ansâr", "Habitants de Médine ayant soutenu Muhammad et les émigrés."],
          ["Muhâjirûn", "Émigrés ayant quitté La Mecque pour rejoindre Médine."],
          ["Saqîfa", "Lieu de réunion associé au débat de direction qui suit la mort du Prophète."]
        ],
        quiz: [
          q("Quel est l’enjeu méthodologique central du livre selon la fiche ?", ["Distinguer les récits transmis de leurs interprétations et de ce qui peut être établi", "Choisir toujours la version la plus détaillée", "Écarter toutes les sources musulmanes", "Reconstituer avec certitude chaque intention"], 0, "La fiche insiste sur les statuts différents des récits et hypothèses."),
          q("Que désigne la sîra ?", ["Des récits biographiques consacrés à Muhammad", "Une procédure de vote", "Un impôt public", "Un manuscrit constitutionnel"], 0, "La sîra rassemble des récits biographiques."),
          q("Que peut-on conclure du « jeudi du testament non écrit » ?", ["Le contenu certain du texte perdu", "Qu’un document attendu ne fut pas produit dans l’épisode rapporté", "Que tous les présents étaient d’accord", "Qu’il n’y eut aucune discussion"], 1, "La lacune est importante; le contenu d’un texte non écrit ne peut être établi."),
          q("Pourquoi la direction de la prière par Abou Bakr est-elle ambiguë ?", ["Un rôle rituel peut être interprété comme un signe politique, sans équivalence automatique", "La prière n’est mentionnée dans aucune version", "Elle prouve un vote unanime", "Elle a lieu après la Saqîfa"], 0, "L’acte rapporté et l’inférence sur une succession politique doivent être distingués."),
          q("Que fait l’autrice des variantes des traditions ?", ["Elle les compare et examine leur portée", "Elle les fusionne sans le signaler", "Elle les considère toujours identiques", "Elle les remplace par des récits modernes"], 0, "La comparaison est au cœur de sa méthode d’enquête."),
          q("Les récits sur les causes médicales du décès permettent-ils un diagnostic certain ?", ["Oui, ils identifient définitivement une cause", "Non, les sources ne suffisent pas à établir un diagnostic ou une responsabilité criminelle", "Oui, car un seul symptôme est cité", "Non, car aucune maladie n’est évoquée"], 1, "La fiche présente plusieurs hypothèses sans trancher avec certitude."),
          q("Que montre l’épisode de Ghadîr Khumm dans la fiche ?", ["Des paroles sur Ali dont la portée varie selon les traditions", "Une décision unanime de succession attestée dans toutes les versions", "Une réforme des marchés", "La création d’un tribunal"], 0, "Les traditions divergent sur la question de savoir si ces paroles désignent un successeur."),
          q("Qui sont les Ansâr ?", ["Les soutiens médinois de Muhammad et des émigrés", "Les émigrés de La Mecque", "Les historiens modernes", "Les membres d’une dynastie abbasside"], 0, "C’est la définition donnée dans le glossaire."),
          q("La proximité temporelle des obsèques et de la discussion de succession prouve-t-elle une intention concertée ?", ["Oui, nécessairement", "Non, elle invite à s’interroger sans suffire à démontrer une intention", "Oui, si la source est extérieure", "Non, car ces événements ne sont pas mentionnés"], 1, "La fiche avertit contre la transformation d’une question en preuve."),
          q("Que signifie l’historiographie ?", ["L’étude de la manière dont les sources sont produites et utilisées pour écrire l’histoire", "La liste chronologique des dirigeants", "L’étude exclusive des cartes", "La mémorisation des dates sans analyse"], 0, "Elle porte aussi sur les choix et les usages des sources.")
        ]
      },
      {
        id: "recherche",
        title: "Méthodologie de recherche et dissertation",
        source: "METHODOLOGIE DE RECH Dissertation_summary.pdf",
        file: "Methdologie/METHODOLOGIE%20DE%20RECH%20Dissertation_summary.pdf",
        intro: "Méthode de recherche, dissertation, synthèse documentaire et analyse de tableaux ou graphiques : le document apprend à passer d’un constat à une réponse vérifiable.",
        sections: [
          { title: "Recherche et dissertation", points: [
            "Épistémologie : étude de la construction et de la validité des connaissances. Méthodologie : examen des liens entre concepts, raisonnement et conclusions.",
            "Une question de recherche est claire, pertinente, délimitée et réalisable. Une hypothèse propose une réponse provisoire dont on examine les conséquences avec des données.",
            "Analyser un sujet : repérer les notions et le verbe, définir les termes, préciser ce qui varie et ce qui reste constant, puis formuler la difficulté.",
            "Le développement structuré proposé comporte deux parties et deux sous-parties : poser des effets, mécanismes, horizons ou dimensions distincts et articuler leurs résultats.",
            "Un paragraphe affirme, explique le mécanisme, puis l’appuie par un fait en précisant ce qu’il démontre. Introduction en quatre mouvements; conclusion répond explicitement à la question."
          ]},
          { title: "Textes, tableaux et graphiques", points: [
            "Pour un texte : situer auteur, origine, titre et contexte; comprendre la thèse; distinguer argument et illustration; confronter les documents sur la question commune.",
            "Avant un tableau, relever titre, source, dates, unité, champ et signification des lignes et colonnes.",
            "Part d’un total = effectif du groupe / total × 100. Variation relative = (valeur finale − initiale) / initiale × 100. Écart de parts = différence en points de pourcentage.",
            "Pour un graphique : identifier titre, source, axes, échelles, légende et unités; décrire tendance, ruptures et écarts; chiffrer puis discuter une explication.",
            "Une courbe peut monter alors que son taux de croissance baisse. Deux séries évoluant ensemble ne prouvent pas un lien causal.",
            "Solde commercial = exportations − importations; total des échanges = exportations + importations. Ces mesures répondent à des questions différentes."
          ]}
        ],
        definitions: [
          ["Problématique", "Organisation du problème à résoudre, qui montre pourquoi la question mérite une démonstration."],
          ["Question de recherche", "Formulation précise d’un problème, délimitée par une population, une période ou des variables."],
          ["Hypothèse", "Réponse provisoire dont on examine les conséquences à l’aide de données."],
          ["Point de pourcentage", "Unité d’écart entre deux proportions; passer de 27,69 % à 29,65 % représente 1,96 point."],
          ["Taux de variation", "Variation relative calculée par (valeur finale − valeur initiale) / valeur initiale × 100."],
          ["Solde commercial", "Exportations moins importations sur le champ et la période retenus."]
        ],
        quiz: [
          q("Qu’est-ce qu’une hypothèse de recherche ?", ["Une réponse provisoire à examiner à partir de ses conséquences et de données", "Une conclusion qui ne peut être modifiée", "Une bibliographie", "Une définition de dictionnaire"], 0, "L’hypothèse est provisoire et doit être examinée empiriquement."),
          q("Laquelle n’est PAS un critère recommandé pour une question de recherche ?", ["Clarté", "Pertinence", "Délimitation", "Impossibilité de la réaliser"], 3, "La question doit être réalisable avec les ressources accessibles."),
          q("Pourquoi faut-il repérer le verbe dans un sujet de dissertation ?", ["Il indique l’opération demandée et le sens du raisonnement", "Il donne automatiquement le plan complet", "Il remplace les définitions", "Il fournit les résultats statistiques"], 0, "La relation demandée change le raisonnement et le plan."),
          q("Quelle structure le support privilégie-t-il pour le développement structuré ?", ["Deux parties de deux sous-parties", "Une seule partie sans exemples", "Six parties obligatoires", "Une chronologie dans tous les cas"], 0, "C’est la structure présentée dans le document pour le DS."),
          q("Comment exploiter un texte économique ?", ["Situer sa source, isoler sa thèse et distinguer arguments et illustrations", "Recopier chaque phrase", "Ne lire que la conclusion", "Confondre l’avis de l’auteur et son propre jugement"], 0, "La méthode recommande de hiérarchiser les informations et d’identifier la source."),
          q("Un effectif augmente de 899 sur une base de 6 806. Quel calcul mesure le taux de croissance ?", ["899 / 6 806 × 100", "6 806 / 899 × 100", "7 705 − 6 806 en points", "899 × 6 806"], 0, "Le taux relatif rapporte la variation à la valeur initiale."),
          q("Passer de 27,69 % à 29,65 % correspond à quel écart ?", ["1,96 point de pourcentage", "1,96 % de hausse de l’effectif", "29,65 points", "2,96 %"], 0, "Une différence de proportions s’exprime en points; la croissance de l’effectif est un autre calcul."),
          q("Que faut-il relever avant d’interpréter un tableau ?", ["Titre, source, dates, unité, champ et sens des lignes/colonnes", "Seulement le plus grand chiffre", "Uniquement le nom de l’auteur", "La conclusion avant les données"], 0, "Le contexte et les unités déterminent ce que les chiffres mesurent."),
          q("Si les exportations et importations augmentent toutes deux, que peut-on conclure directement ?", ["Le commerce total augmente; le solde dépend de l’écart entre les deux", "Le solde est forcément positif", "Le solde ne change jamais", "Les importations deviennent nulles"], 0, "Le total et le solde sont des mesures différentes."),
          q("Une courbe continue de monter mais son taux de croissance baisse. Quelle description est correcte ?", ["Le niveau augmente à un rythme qui ralentit", "Le niveau baisse", "Le taux de croissance est nécessairement négatif", "La série est constante"], 0, "Niveau croissant et croissance ralentie peuvent coexister."),
          q("Deux variables évoluent ensemble. Cela prouve-t-il que l’une cause l’autre ?", ["Oui, toujours", "Non, une évolution simultanée ne suffit pas à démontrer la causalité", "Oui, si les courbes se croisent", "Non, car les graphiques ne contiennent aucune information"], 1, "La fiche met en garde contre la confusion entre concomitance et causalité."),
          q("Que signifie un coefficient multiplicateur de 3,125 ?", ["La valeur finale vaut 3,125 fois la valeur initiale", "La hausse est de 3,125 %", "La valeur a diminué de 312,5 %", "Le solde vaut 3,125 points"], 0, "Le coefficient multiplicateur est le rapport final / initial.")
        ]
      },
      {
        id: "modele-dissertation-copie",
        title: "Modèle de dissertation — Dynamique des systèmes financiers (copie)",
        source: "Modele_dissertation_DSFI (2).pdf",
        file: "Methdologie/Modele_dissertation_DSFI (2).pdf",
        intro: "Ce PDF est une seconde copie du modèle de dissertation du module Dynamique. La fiche et le QCM sont conservés ici pour respecter le classement séparé par fichier.",
        notice: "Le contenu de ce PDF est identique au document principal « Dynamique des systèmes financiers I — Modèle de dissertation ». Consulte sa fiche Dynamique pour le glossaire et les dix plans détaillés.",
        sections: [
          { title: "La trame à retenir", points: [
            "Introduction : contexte, fait précis du cours, définition, constat nuancé, problématique et annonce de deux axes.",
            "Partie I : argument, explication du mécanisme et exemple marocain interprété.",
            "Partie II : limite ou évolution, effet sur les ménages, entreprises ou banques, puis condition de réussite.",
            "Conclusion : réponse directe, synthèse équilibrée et priorité concrète pour le Maroc.",
            "Les dix sujets portent sur croissance, intermédiaires, banques et marchés, titres, monnaie, libéralisation, banques marocaines, Bourse de Casablanca, inclusion et développement financier."
          ]}
        ],
        definitions: [
          ["Problématique", "Question précise qui articule l’objectif étudié et sa limite."],
          ["Intermédiation", "Mise en relation de l’épargne et du financement par des institutions comme les banques."],
          ["Inclusion financière", "Accès effectif à des services financiers adaptés, et pas seulement possession d’un compte."]
        ],
        quiz: [
          q("Quelle phrase doit apparaître dans la conclusion ?", ["Une réponse directe à la problématique", "Une nouvelle problématique sans réponse", "Une liste de citations", "Un plan sans bilan"], 0, "La conclusion répond à la question posée et rappelle les deux axes."),
          q("Quel exemple la trame demande-t-elle d’interpréter ?", ["Un exemple bancaire, boursier ou monétaire au Maroc", "Un exemple sans lien avec le sujet", "Un exemple uniquement littéraire", "Aucun exemple"], 0, "Il faut expliquer ce que l’exemple montre."),
          q("Quelle différence fait le sujet sur l’inclusion financière ?", ["Accès au compte et usage réel", "Taux de change et taux d’intérêt", "Dette et fiscalité", "Épargne et emploi"], 0, "C’est l’opposition donnée par le plan numéro 9."),
          q("Que doit contenir la première partie ?", ["Un argument et le mécanisme qui le relie à la question", "Une conclusion générale", "Une limite seule", "Une définition répétée"], 0, "La trame demande d’expliquer le mécanisme puis de l’illustrer."),
          q("Quel thème relie monnaie et Bank Al-Maghrib ?", ["Création monétaire par le crédit et rôle de la banque centrale", "Émission de romans", "Organisation des élections", "Productivité agricole"], 0, "C’est le sujet 5 indiqué dans la trame."),
          q("À quoi correspondent les parenthèses dans le modèle ?", ["Des éléments à remplacer par ses propres idées", "Des citations obligatoires", "Des notes de bas de page", "Des réponses déjà remplies"], 0, "Il faut compléter la trame et supprimer les parenthèses."),
          q("Quel sujet oppose explicitement crédit encadré et effets de la libéralisation ?", ["Le sujet 7", "Le sujet 2", "Le sujet 4", "Le sujet 9"], 0, "Le plan 7 porte sur la libéralisation."),
          q("Pourquoi cette entrée est-elle signalée comme copie ?", ["Le fichier est identique au modèle déjà placé dans le dossier Dynamique", "Elle ne contient aucun texte", "Elle remplace les autres PDF", "C’est un QCM vide"], 0, "Les deux PDF portent le même contenu de trame.")
        ]
      },
      {
        id: "politzer-1",
        title: "Georges Politzer — Principes élémentaires de philosophie",
        source: "Principes élémentaires de philosophie G. POLITZER(1)_summary.pdf",
        file: "Methdologie/Principes%20%C3%A9l%C3%A9mentaires%20de%20philosophie%20G.%20POLITZER(1)_summary.pdf",
        intro: "Le cours de Politzer défend le matérialisme marxiste et relie pensée, pratique, changement et rapports sociaux. Les fiches reprennent l’argument du texte, pas une définition neutre de toutes les écoles philosophiques.",
        notice: "Les notions sont résumées dans le cadre théorique proposé par Politzer. Pour une copie critique, présente cette perspective comme celle de l’auteur et appuie son application à un cas par des faits.",
        sections: [
          { title: "Matière, pratique et méthode", points: [
            "La question de départ porte sur la relation entre être et pensée : le matérialisme soutient que la réalité matérielle existe indépendamment de la conscience; l’idéalisme donne la priorité explicative à l’esprit.",
            "L’agnosticisme réserve la possibilité de connaître la réalité en elle-même. Politzer conteste qu’il constitue une troisième voie stable.",
            "La pratique confronte une représentation à ce qui se produit; l’étude et l’expérience doivent se corriger mutuellement.",
            "La méthode métaphysique critiquée par Politzer fige les choses, les isole, absolutise des catégories et sépare des tendances qui coexistent."
          ]},
          { title: "Dialectique et histoire", points: [
            "Quatre lois résumées : changement, action réciproque, contradiction entre tendances réelles, et passage de variations quantitatives à une transformation qualitative.",
            "Un seuil compte dans le passage quantité/qualité (exemple : eau qui bout à pression normale); une contradiction dialectique n’autorise pas une contradiction logique.",
            "Forces productives et rapports de production structurent l’organisation de la production; les classes occupent des places différentes dans ces rapports.",
            "Infrastructure désigne la base économique; superstructure, institutions et formes de conscience liées à cette base. Les idées peuvent aussi agir en retour sur la société.",
            "Évite le déterminisme mécanique : il faut identifier acteurs, intérêts, conditions et faits concrets."
          ]}
        ],
        definitions: [
          ["Matérialisme", "Position selon laquelle la réalité matérielle existe indépendamment de la conscience; la pensée dépend de conditions matérielles."],
          ["Dialectique", "Méthode qui étudie les transformations, les relations et les tensions internes d’un processus."],
          ["Forces productives", "Personnes, savoirs, outils et techniques qui rendent la production possible."],
          ["Infrastructure", "Base économique et rapports de production d’une société dans le vocabulaire du cours."],
          ["Superstructure", "Institutions politiques et juridiques et formes de conscience liées à la base sociale."]
        ],
        quiz: [
          q("Quelle question oppose matérialisme et idéalisme dans le cours ?", ["La priorité explicative de la matière ou de la pensée", "Le choix entre monarchie et république", "La différence entre deux marchés", "La durée d’un mandat"], 0, "Le cours commence par la relation entre être et pensée."),
          q("Quel rôle Politzer attribue-t-il à la pratique ?", ["Confronter les idées aux résultats observés", "Remplacer toute étude théorique", "Éviter toute vérification", "Confirmer automatiquement une théorie"], 0, "L’action peut révéler une erreur et conduire à vérifier idées et conditions."),
          q("Que critique la méthode métaphysique décrite ?", ["La pensée en objets fixes, isolés et séparés", "L’observation empirique", "Toute utilisation de concepts", "La rédaction d’une conclusion"], 0, "Dans le sens particulier du cours, elle oublie relations et transformations."),
          q("Que signifie l’action réciproque ?", ["Les processus peuvent se conditionner mutuellement", "Une seule cause agit toujours", "Les phénomènes sont isolés", "Le passé n’influence jamais le présent"], 0, "La dialectique suit les relations pertinentes entre processus."),
          q("Que décrit le passage de la quantité à la qualité ?", ["Une variation graduelle aboutit à un changement de nature", "Une baisse de prix devient toujours un profit", "Une quantité reste inchangée", "Une contradiction logique"], 0, "L’exemple de l’eau illustre le passage d’un changement quantitatif à un état nouveau."),
          q("Dans le cours, qu’est-ce qu’une contradiction dialectique ?", ["Des tendances réelles opposées coexistant dans un processus", "Une phrase grammaticalement incorrecte", "Une preuve qui n’a pas besoin de faits", "Une erreur de calcul"], 0, "Elle ne dispense pas de raisonner de façon cohérente."),
          q("Que sont les forces productives ?", ["Travailleurs, connaissances, outils et techniques", "Uniquement les institutions juridiques", "Les opinions individuelles seulement", "Les revenus fiscaux uniquement"], 0, "Elles regroupent les capacités matérielles et humaines de produire."),
          q("Comment le cours définit-il une classe sociale ?", ["Par sa place dans les rapports de production", "Par son âge moyen", "Par sa langue uniquement", "Par son lieu de naissance seulement"], 0, "Cette place contribue à former des intérêts communs."),
          q("Que signifie « superstructure » dans le vocabulaire de la fiche ?", ["Institutions et formes de conscience liées à la base économique", "Les machines d’une entreprise", "Les matières premières", "La somme des salaires"], 0, "La fiche oppose infrastructure et superstructure."),
          q("Le cours explique-t-il toute action uniquement par l’argent ?", ["Oui, toute décision est mécanique", "Non, il critique précisément cette lecture mécanique", "Oui, sauf dans les sciences", "Non, car les intérêts sociaux n’existent pas"], 1, "Il demande d’étudier les conditions sans réduire chaque choix à l’argent.")
        ]
      },
      {
        id: "politzer-2",
        title: "Georges Politzer — Principes élémentaires de philosophie (copie)",
        source: "Principes élémentaires de philosophie G. POLITZER_summary.pdf",
        file: "Methdologie/Principes%20%C3%A9l%C3%A9mentaires%20de%20philosophie%20G.%20POLITZER_summary.pdf",
        intro: "Cette seconde version du fichier reprend le même résumé de Politzer : matière et pensée, pratique, dialectique et analyse historique des rapports sociaux.",
        notice: "Le résumé est identique au PDF « Principes élémentaires de philosophie G. POLITZER(1)_summary.pdf ». Cette entrée et son QCM restent séparés car le fichier source est séparé.",
        sections: [
          { title: "Les repères de l’ouvrage", points: [
            "Matérialisme et idéalisme répondent différemment à la question de la priorité entre matière et pensée.",
            "La pratique sert à vérifier des représentations; théorie et observation se corrigent mutuellement.",
            "La démarche dialectique suit le changement, l’interdépendance, les tensions et les seuils de transformation.",
            "Forces productives et rapports de production aident à analyser les sociétés; les idées sont façonnées par les conditions et peuvent agir en retour.",
            "Ne transforme pas la dialectique en formule automatique : établir les faits, les acteurs et les relations du cas."
          ]}
        ],
        definitions: [
          ["Agnosticisme", "Position qui réserve la possibilité de connaître la réalité telle qu’elle existe en elle-même."],
          ["Contradiction dialectique", "Coexistence de tendances réelles en tension au sein d’un processus."],
          ["Rapports de production", "Relations qui organisent la propriété, le travail et l’appropriation de ses résultats."],
          ["Idéologie", "Ensemble organisé d’idées et de représentations qui oriente la compréhension et l’action."]
        ],
        quiz: [
          q("Comment le matérialisme définit-il la réalité matérielle ?", ["Elle existe indépendamment de la conscience", "Elle n’existe que si elle est perçue", "Elle est identique à une opinion", "Elle n’est accessible que par la religion"], 0, "C’est la position présentée par le cours."),
          q("Pourquoi associer étude et expérience ?", ["L’expérience révèle des erreurs et l’étude aide à tirer des règles", "Pour éviter de corriger les idées", "Pour remplacer les faits par des livres", "Parce qu’elles sont incompatibles"], 0, "Politzer relie les connaissances acquises et la vérification dans l’action."),
          q("Quelle est la loi du changement ?", ["Un phénomène a une histoire et peut transformer ses propriétés", "Tout objet reste identique", "Seule la quantité compte", "Aucun phénomène n’a de relation"], 0, "La dialectique ne réduit pas un phénomène à son état à un instant donné."),
          q("Quelle est la relation entre infrastructure et superstructure ?", ["La base économique est liée aux institutions et formes de conscience", "Elles désignent deux types de machines", "La superstructure est le revenu familial", "Elles sont sans rapport dans le cours"], 0, "Le cours étudie le lien et l’influence réciproque entre ces dimensions."),
          q("Qu’est-ce qu’une idéologie ?", ["Un ensemble organisé d’idées et de représentations orientant la compréhension et l’action", "Un indicateur de prix", "Un type de marché", "Une règle grammaticale"], 0, "C’est la définition donnée dans le glossaire du document."),
          q("L’exemple de l’eau qui bout illustre…", ["Le passage d’une variation quantitative à un changement qualitatif", "Un marché monopolistique", "Le calcul du PIB", "La succession des califes"], 0, "La hausse de température est graduelle; l’ébullition marque un changement d’état."),
          q("Pourquoi le nom d’un objet ne prouve-t-il pas qu’il reste identique ?", ["Ses propriétés peuvent se transformer malgré la continuité du nom", "Le nom détermine toujours sa matière", "Les mots sont inutiles", "Un objet ne peut pas changer"], 0, "L’exemple des chaussures réparées illustre le décalage entre nom et histoire matérielle."),
          q("Quel avertissement accompagne l’application à un cas social ?", ["Identifier acteurs, intérêts et faits; ne pas appliquer une formule sans preuve", "Toute contradiction est vraie", "Un seul exemple suffit à prouver une théorie", "Ignorer les conditions historiques"], 0, "La fiche insiste sur l’analyse concrète et critique du mécanisme."),
          q("Que signifie la fausse conscience dans le résumé ?", ["Une représentation de ses intérêts qui ne correspond pas à sa situation", "Une absence d’idées", "Une erreur de calcul de PIB", "Une constitution non écrite"], 0, "La notion est définie à partir de l’écart entre représentation et situation sociale."),
          q("Pourquoi la seconde entrée a-t-elle son propre QCM ?", ["Pour réviser séparément chaque fichier, même si le résumé est une copie", "Parce que le premier fichier n’a pas de contenu", "Parce que les notions sont opposées", "Parce que le PDF change de sujet"], 0, "Le contenu source est identique, mais les documents restent deux fichiers distincts.")
        ]
      },
      {
        id: "plans",
        title: "Quels sont les différents plans pour faire une dissertation ou une thèse ?",
        source: "quels sont les différents plans pour faire une dissertation ou une thèse1_summary.pdf",
        file: "Methdologie/quels%20sont%20les%20diff%C3%A9rents%20plans%20pour%20faire%20une%20dissertation%20ou%20une%20th%C3%A8se1_summary.pdf",
        intro: "Le plan est une logique de réponse, pas un moule à appliquer mécaniquement. Choisis-le à partir de la problématique, des arguments disponibles et des consignes.",
        sections: [
          { title: "Les six logiques de plan", points: [
            "Dialectique : thèse, objection/antithèse, puis dépassement ou réponse nuancée; utile si le sujet appelle un débat réel.",
            "Analytique : décomposer les mécanismes ou dimensions d’un phénomène pour l’expliquer.",
            "Thématique : organiser un sujet large autour de sous-thèmes complémentaires, sans répétition.",
            "Chronologique : découper en périodes correspondant à de vrais changements et expliquer les ruptures.",
            "Comparatif : comparer les objets selon les mêmes critères, puis interpréter les écarts.",
            "Problématisé : examiner les dimensions d’une difficulté et confronter des réponses possibles; toute dissertation peut être guidée par une problématique."
          ]},
          { title: "Vérifier le plan", points: [
            "Repérer le verbe, les notions et les limites du sujet; formuler ce qu’il faut établir.",
            "Donner à chaque partie une fonction distincte dans la réponse et un titre qui exprime un argument.",
            "Pour un plan comparatif, appliquer les mêmes critères à chaque objet; pour un plan chronologique, justifier les périodes.",
            "Relire seulement les titres : leur ordre doit montrer comment la réponse progresse vers la conclusion."
          ]}
        ],
        definitions: [
          ["Thèse", "Position examinée ou défendue en réponse à une question."],
          ["Antithèse", "Objection ou position contraire qui met à l’épreuve la thèse."],
          ["Synthèse", "Réponse qui précise les conditions de validité ou dépasse l’opposition initiale."],
          ["Critère comparatif", "Dimension commune utilisée pour examiner plusieurs objets de manière équitable."]
        ],
        quiz: [
          q("Quand le plan dialectique est-il particulièrement adapté ?", ["Quand une affirmation appelle une objection sérieuse", "Quand on doit raconter une biographie uniquement", "Quand il n’existe qu’un seul fait", "Pour tout sujet sans exception"], 0, "Il examine thèse, antithèse et synthèse."),
          q("Quelle logique suit un plan chronologique ?", ["Des périodes et des transformations significatives dans le temps", "Des objets comparés par critères", "Des thèmes sans ordre", "Une objection puis une définition"], 0, "Les dates doivent correspondre à des ruptures ou changements pertinents."),
          q("Qu’est-ce qui caractérise un plan comparatif ?", ["Les mêmes critères sont appliqués à chacun des objets", "On décrit chaque objet sans critère commun", "On suit toujours les dates", "On oppose une thèse à une antithèse"], 0, "L’équité de comparaison exige des dimensions communes."),
          q("Quelle différence entre plan analytique et thématique ?", ["L’analytique explique les composantes d’un mécanisme; le thématique organise des angles complémentaires", "Le thématique est toujours chronologique", "L’analytique ne contient pas de parties", "Ils sont strictement identiques"], 0, "Les deux plans organisent un sujet, mais leurs parties remplissent des fonctions différentes."),
          q("Le plan problématisé est-il le seul plan qui peut répondre à une problématique ?", ["Oui", "Non, tout bon plan peut répondre à une problématique", "Oui, seulement pour une thèse", "Non, une problématique est inutile"], 1, "Le document précise que la catégorie problématisée insiste spécialement sur le problème, mais les autres plans répondent aussi à une question."),
          q("Que faut-il vérifier dans un plan thématique ?", ["Que les angles couvrent le sujet sans répétitions", "Que chaque partie répète la même idée", "Que les dates soient toujours croissantes", "Qu’il n’y ait pas de conclusion"], 0, "Les sous-thèmes doivent être complémentaires."),
          q("Pourquoi les titres de parties sont-ils un test utile ?", ["Leur ordre doit rendre visible la progression de la réponse", "Ils doivent être des citations", "Ils remplacent les arguments", "Ils sont choisis après la conclusion uniquement"], 0, "La lecture des seuls titres permet de vérifier la logique du plan."),
          q("Pour étudier la libéralisation financière dans le temps, quel plan peut convenir ?", ["Chronologique, si les périodes correspondent aux réformes et changements significatifs", "Comparatif sans objets", "Thématique sans axes", "Dialectique obligatoire"], 0, "Le document donne l’exemple des périodes de contrôle, d’assouplissement et de supervision.")
        ]
      },
      {
        id: "romans",
        title: "Romans et livres à lire — Liste actualisée",
        source: "Romans à lire liste actualisée_summary.pdf",
        file: "Methdologie/Romans%20%C3%A0%20lire%20liste%20actualis%C3%A9e_summary.pdf",
        intro: "Cette liste de lectures est une bibliographie guidée : elle repère auteurs, titres et genres, puis propose des pistes pour construire une lecture et une fiche argumentée.",
        sections: [
          { title: "Auteurs, œuvres et repères", points: [
            "Littérature internationale citée : Thomas Mann, Patrick Süskind, John Steinbeck, Margaret Mitchell, Dan Brown, Irvin D. Yalom, Emily Brontë, Agatha Christie et Tahir Shah.",
            "Littérature égyptienne : Naguib Mahfouz et Alaa al-Aswany; Farag Foda est présenté comme essayiste et défenseur des droits humains, pas comme romancier dans la notice.",
            "Auteurs français et européens cités : Alexandre Dumas, Émile Zola, Victor Hugo, Marcel Pagnol, Albert Camus, Amin Maalouf, Gilbert Sinoué, Céline, Alberto Moravia et Umberto Eco.",
            "Littérature marocaine : Driss Chraïbi, Mohamed Choukri, Abdelhak Serhane, Aziz Hasbi et Fouad Laroui.",
            "Autres repères : José Rodrigues dos Santos, Maxime Gorki, Léon Tolstoï, Fiodor Dostoïevski, Mika Waltari et Gabriel García Márquez.",
            "La liste mentionne également Les Mille et Une Nuits, le Talmud, la Bible et le Coran; ce sont des ensembles ou textes religieux dont les traditions, compositions et usages diffèrent."
          ]},
          { title: "Faire une fiche de lecture", points: [
            "Identifier auteur, titre, genre et contexte; reformuler le conflit, les étapes et l’issue.",
            "Distinguer autobiographie, roman, théâtre, recueil et notice biographique.",
            "Pour interpréter, choisir une idée et l’appuyer par une scène précise et sa page; ne pas inventer l’intrigue à partir du seul titre.",
            "Pour comparer, choisir un thème commun et examiner narration, langue, milieu décrit et distance du narrateur."
          ]}
        ],
        definitions: [
          ["Bibliographie", "Liste organisée de références ou d’ouvrages."],
          ["Autobiographie", "Récit dans lequel une personne raconte sa propre vie."],
          ["Notice biographique", "Présentation brève de la vie et du travail d’un auteur."],
          ["Réalisme magique", "Procédé associé notamment à García Márquez où des événements extraordinaires s’insèrent dans le quotidien du récit."],
          ["Fiche de lecture", "Présentation structurée d’une œuvre, de son contenu et d’une interprétation appuyée sur des passages."]
        ],
        quiz: [
          q("Quel est le rôle principal du document de lectures ?", ["Donner des repères bibliographiques et des pistes de lecture", "Résumer intégralement chaque roman", "Remplacer la lecture des œuvres", "Présenter uniquement des règles grammaticales"], 0, "La liste aide à choisir et analyser les œuvres; elle ne remplace pas leur lecture."),
          q("Quel auteur est associé à Germinal et au cycle des Rougon-Macquart ?", ["Émile Zola", "Victor Hugo", "Albert Camus", "Thomas Mann"], 0, "Ces titres figurent dans la notice d’Émile Zola."),
          q("Quel auteur est associé à Le Nom de la rose ?", ["Umberto Eco", "Dan Brown", "Patrick Süskind", "Amin Maalouf"], 0, "Le document cite Le Nom de la rose sous Umberto Eco."),
          q("Qui est présenté comme essayiste et défenseur des droits humains plutôt que comme romancier dans la notice ?", ["Farag Foda", "John Steinbeck", "Marcel Pagnol", "Mika Waltari"], 0, "La fiche souligne que la notice de Foda ne désigne pas de roman particulier."),
          q("Le Pain nu est associé à quel auteur marocain ?", ["Mohamed Choukri", "Driss Chraïbi", "Fouad Laroui", "Aziz Hasbi"], 0, "La fiche le classe parmi les textes autobiographiques de Mohamed Choukri."),
          q("Quelle information doit soutenir une interprétation dans une fiche de lecture ?", ["Une scène précise et sa page", "Le seul titre du livre", "Une opinion sans preuve", "Une biographie sans lien"], 0, "Une interprétation doit être justifiée par le texte."),
          q("Qu’est-ce qu’une autobiographie ?", ["Un récit où une personne raconte sa propre vie", "Une liste de livres", "Un roman policier", "Une critique de théâtre"], 0, "C’est la définition donnée dans la fiche."),
          q("Quel auteur est associé au réalisme magique dans les repères du document ?", ["Gabriel García Márquez", "Émile Zola", "Agatha Christie", "Georges Politzer"], 0, "Le réalisme magique est associé à García Márquez dans la liste."),
          q("Comment comparer deux œuvres de manière utile ?", ["Choisir un thème commun et examiner des critères comme le narrateur ou le milieu", "Comparer seulement le nombre de pages", "Résumer une œuvre et ignorer l’autre", "Supposer que les titres donnent toute l’intrigue"], 0, "La fiche recommande un thème précis et des critères vérifiables dans les textes."),
          q("Les Mille et Une Nuits, le Talmud, la Bible et le Coran sont-ils présentés comme un seul genre identique ?", ["Oui", "Non, ce sont des ensembles et textes aux traditions et compositions différentes", "Oui, ce sont tous des romans modernes", "Non, aucun n’est cité"], 1, "La fiche rappelle leurs statuts distincts et les questions de transmission et d’interprétation.")
        ]
      }
    ]
  }
};
