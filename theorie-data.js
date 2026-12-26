const financeQuestion = (prompt, solution) => ({ prompt, solution });
const financeQuiz = (question, options, answer, explanation) => ({ question, options, answer, explanation });
const financeLesson = (id, title, source, file, sourcePages, intro, sections, definitions, formulas, questions, quiz, notice, images = []) => ({
  id, title, source, file, sourcePages, intro, sections, definitions, formulas, questions, quiz, notice, images
});

window.COURSE_DATA.theorie = {
  title: "Théorie financière et analyse de l’entreprise",
  description: "Fiches, questions rédigées, définitions, formules et QCM : structure du capital, levier, valorisation et choix d’investissement.",
  files: [
    financeLesson(
      "finance-cheat-sheet",
      "Cheat sheet — Structure du capital et M&M",
      "MM ET CT K.pptx",
      "theorie/MM ET CT K.pptx",
      "2–27",
      "Le fil rouge : la dette peut sembler moins chère, mais elle augmente le risque des actionnaires. La bonne conclusion dépend des hypothèses du modèle et des coûts réels de la dette.",
      [
        { title: "Les trois idées à retenir", points: [
          "M&M sans impôt : dans un marché parfait, la valeur totale de l’entreprise et le CMPC/WACC ne dépendent pas du partage entre dette et fonds propres. La dette ne crée pas de valeur à elle seule.",
          "M&M, proposition II sans impôt : quand D/E augmente, les actionnaires supportent plus de risque et exigent un Ke plus élevé. La hausse de Ke compense l’utilisation de dette moins chère.",
          "Avec impôt sur les sociétés, les intérêts déductibles créent un bouclier fiscal. Dans le modèle simplifié, la valeur de l’entreprise endettée augmente de la valeur actuelle de ce bouclier.",
          "Dans la réalité, l’entreprise arbitre l’avantage fiscal contre les coûts attendus de détresse financière, les contraintes de remboursement, les coûts d’agence et la perte de flexibilité."
        ]},
        { title: "M&M, propositions et hypothèses", points: [
          "Proposition I sans impôt : V_L = V_U. Proposition II : Ke = Ka + (D/E)(Ka − Kd), sous les hypothèses du modèle et avant prise en compte de l’impôt.",
          "Hypothèses idéalisées : marchés parfaits, information disponible, pas de coûts de transaction ni de faillite, politique d’investissement inchangée et capacité d’emprunt comparable pour les entreprises et investisseurs.",
          "Avec impôt corporatif et dette permanente dans le modèle de base : V_L = V_U + T_c × D. Ce résultat n’intègre pas les coûts de détresse ni les limites pratiques à la déductibilité des intérêts.",
          "Ne confonds pas le coût moyen pondéré du capital (CMPC/WACC), qui agrège les coûts des ressources, et le coût des fonds propres Ke, qui est le rendement exigé par les actionnaires."
        ]},
        { title: "La position traditionnelle et le compromis", points: [
          "L’approche traditionnelle estime qu’un endettement raisonnable peut réduire le CMPC et augmenter la valeur; au-delà d’un seuil, le risque et le coût de la dette font remonter le CMPC.",
          "La théorie du compromis (trade-off) met en balance bouclier fiscal et discipline de la dette avec difficultés de paiement, faillite, coûts d’agence et baisse de flexibilité.",
          "Un niveau d’endettement optimal, dans cette approche, correspond au point où le bénéfice marginal de dette supplémentaire égale son coût marginal attendu.",
          "Le ratio dette/capitaux propres D/E mesure le levier financier. Lis toujours les pondérations avec les valeurs de marché si le problème le demande; n’additionne pas des ratios calculés sur des bases différentes."
        ]}
      ],
      [
        ["Structure du capital", "Répartition du financement de l’entreprise entre dette et fonds propres."],
        ["Fonds propres (E)", "Ressources apportées par les actionnaires et bénéfices conservés; pas d’échéance contractuelle, mais un rendement est exigé."],
        ["Dette (D)", "Financement à rembourser selon des échéances; les intérêts sont un coût fixe et peuvent être déductibles selon le régime fiscal applicable."],
        ["Ke", "Coût des fonds propres : rendement attendu par les actionnaires compte tenu du risque de l’entreprise."],
        ["Kd", "Coût de la dette : taux effectif demandé par les prêteurs, avant impôt sauf indication contraire."],
        ["Ka", "Coût du capital d’une entreprise non endettée / rendement exigé des actifs dans la notation du cours."],
        ["CMPC / WACC", "Coût moyen pondéré des financements; taux souvent utilisé pour actualiser les flux de l’entreprise lorsqu’il correspond à leur risque."],
        ["Bouclier fiscal", "Économie d’impôt liée à la déductibilité des intérêts; approximation annuelle = intérêts × taux d’impôt."],
        ["Détresse financière", "Coûts directs et indirects associés à la difficulté de respecter les engagements financiers."],
        ["Trade-off", "Approche qui compare avantages de la dette et coûts de détresse pour rechercher un endettement soutenable."]
      ],
      [
        ["CMPC sans impôt", "WACC = (E/V)Ke + (D/V)Kd", "V = E + D. Pondérer chaque coût par la part de marché correspondante."],
        ["CMPC après impôt", "WACC = (E/V)Ke + (D/V)Kd(1 − T_c)", "Le facteur (1 − T_c) reflète la déduction des intérêts, si l’entreprise peut utiliser cette déduction sur un bénéfice imposable."],
        ["M&M I, sans impôt", "V_L = V_U", "Dans le modèle idéal, changer le financement ne change pas la valeur totale."],
        ["M&M II, sans impôt", "Ke = Ka + (D/E)(Ka − Kd)", "La hausse du levier augmente le rendement exigé des actionnaires si Ka > Kd."],
        ["M&M I, avec impôt", "V_L = V_U + T_cD", "Résultat simplifié pour une dette permanente; les coûts de détresse et limites fiscales sont omis."],
        ["Bouclier fiscal annuel", "Économie d’impôt = intérêts × T_c", "Si l’intérêt est Kd × D, l’économie annuelle est Kd × D × T_c."]
      ],
      [
        financeQuestion("Une entreprise remplace une partie des fonds propres par une dette à 4 %. Peut-on conclure immédiatement que son WACC va baisser ?", "Non. Ce serait le calcul naïf qui garde Ke inchangé. Il faut recalculer le coût des fonds propres, car l’endettement concentre le risque résiduel sur les actionnaires. Dans M&M sans impôt, cette hausse de Ke compense la dette moins chère et le WACC reste constant."),
        financeQuestion("Explique les propositions I et II de M&M sans impôt en deux phrases.", "La proposition I affirme que la valeur totale de l’entreprise ne dépend pas de son mélange dette/fonds propres dans les hypothèses idéales. La proposition II explique le mécanisme : plus de dette augmente le risque et Ke, de façon à maintenir le coût moyen du capital."),
        financeQuestion("Pourquoi la théorie du compromis n’encourage-t-elle pas l’endettement maximal ?", "La dette donne un avantage fiscal, mais ajoute des intérêts et des remboursements obligatoires. Quand le risque de détresse augmente, les coûts attendus peuvent dépasser l’économie d’impôt; le bon choix vise un équilibre soutenable, pas le levier maximal.")
      ],
      [
        financeQuiz("Dans M&M sans impôt, que dit la proposition I ?", ["La valeur dépend uniquement de la dette", "La valeur totale est indépendante de la structure financière", "Le WACC est toujours nul", "Le coût des fonds propres est égal au coût de la dette"], 1, "La proposition I affirme la neutralité du financement dans le monde idéal sans impôt."),
        financeQuiz("Pourquoi le coût des fonds propres augmente-t-il avec D/E dans M&M II sans impôt ?", ["Les actionnaires supportent un risque financier plus élevé", "La dette devient une action", "Les impôts augmentent", "Le nombre de clients diminue nécessairement"], 0, "Les créanciers ont une priorité contractuelle; le risque résiduel des actionnaires augmente."),
        financeQuiz("Quel facteur diminue le coût après impôt de la dette dans la formule du CMPC ?", ["(1 − T_c)", "(1 + T_c)", "D/E", "Le nombre d’actions"], 0, "Le coût fiscal effectif de la dette est Kd(1 − T_c) si les intérêts sont déductibles."),
        financeQuiz("Quel est le principe du trade-off ?", ["Éviter toute dette", "Équilibrer avantages de la dette et coûts attendus de détresse", "Maximiser le PER", "Remplacer le WACC par le TRI"], 1, "Le niveau soutenable met en balance bouclier fiscal, risques et flexibilité.")
      ],
      "Les notes de cours présentent parfois le rendement comptable des fonds propres comme s’il s’agissait du Ke exigé par les investisseurs. Ce ne sont pas la même mesure. Dans M&M II standard, Ke ne baisse pas simplement parce que la dette est très élevée.",
      [
        ["theorie/WhatsApp Image 2026-12-26 at 16.03.23 (1).jpeg", "Rappel manuscrit des sujets d’examen et des méthodes demandées"],
        ["theorie/WhatsApp Image 2026-12-26 at 16.03.23 (2).jpeg", "Notes : WACC, CAPM, MEDAF et bêta"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (7).jpeg", "Notes : coûts de détresse, trade-off et WACC"]
      ]
    ),
    financeLesson(
      "mm-pizza",
      "Cas résolu — M&M Pizza",
      "Presentation_Structure_du_capital_MandM_Chipotle_Loreal.pptx",
      "theorie/Presentation_Structure_du_capital_MandM_Chipotle_Loreal.pptx",
      "3–4",
      "L’exemple M&M Pizza montre pourquoi « la dette coûte moins cher » ne suffit pas pour conclure que l’endettement réduit le coût global du capital.",
      [
        { title: "Données et calcul naïf", points: [
          "Avant dette : financement à 100 % par fonds propres; Ke = Ka = 8 %, dette = 0 %. Le WACC initial est donc 8 %.",
          "Après financement : dette = 50 % du capital, fonds propres = 50 %, Kd = 4 %. Si l’on maintient Ke à 8 % par erreur, WACC = 50 % × 4 % + 50 % × 8 % = 6 %.",
          "Ce 6 % est un résultat naïf : l’endettement accroît le risque des actionnaires, donc Ke doit être réévalué."
        ]},
        { title: "Calcul corrigé M&M sans impôt", points: [
          "Rapport dette/fonds propres : D/E = 50/50 = 1.",
          "Ke = Ka + (D/E)(Ka − Kd) = 8 % + 1 × (8 % − 4 %) = 12 %.",
          "WACC après dette = 50 % × 4 % + 50 % × 12 % = 8 %.",
          "Conclusion : le coût moyen reste 8 %, identique au financement tout-fonds-propres. La dette à 4 % est compensée par le coût des fonds propres qui passe de 8 % à 12 %."
        ]},
        { title: "Comment rédiger l’interprétation", points: [
          "Commence par le résultat observé, puis rappelle le mécanisme : les intérêts moins chers ne suffisent pas, car les actionnaires demandent une rémunération plus forte.",
          "Conclue sous les hypothèses annoncées : M&M sans impôt et sans frictions prédit la neutralité de la structure financière sur la valeur et le WACC.",
          "Ajoute la limite pertinente : avec impôts, le bouclier fiscal peut créer de la valeur; avec détresse financière et autres frictions, l’endettement excessif peut en détruire."
        ]}
      ],
      [
        ["Calcul naïf", "WACC calculé en gardant Ke à 8 % malgré le risque supplémentaire; il donne artificiellement 6 %."],
        ["Calcul corrigé", "Recalcul de Ke selon M&M II, puis du WACC; Ke = 12 % et WACC = 8 % dans cet exemple."],
        ["Interprétation", "Explication économique du résultat et des hypothèses qui le rendent valable; un chiffre seul n’est pas une conclusion."]
      ],
      [
        ["Rapport d’endettement", "D/E = 50 % / 50 % = 1", "Les proportions de dette et de fonds propres sont égales."],
        ["Ke selon M&M II", "Ke = Ka + (D/E)(Ka − Kd) = 8 % + 1(8 % − 4 %) = 12 %", "La rémunération exigée augmente avec le risque financier."],
        ["WACC naïf", "0,50 × 4 % + 0,50 × 8 % = 6 %", "Calcul incorrect pour conclure : Ke y est supposé inchangé."],
        ["WACC corrigé", "0,50 × 4 % + 0,50 × 12 % = 8 %", "Identique au WACC initial de 8 % sans dette."],
        ["WACC initial", "1,00 × 8 % + 0,00 × Kd = 8 %", "L’entreprise est financée entièrement par ses fonds propres."]
      ],
      [
        financeQuestion("Interprète les résultats du cas M&M Pizza : pourquoi le calcul de 6 % est-il faux et quelle est la conclusion correcte ?", "Le calcul de 6 % conserve Ke = 8 % après l’ajout de dette; il oublie que les actionnaires deviennent plus exposés au risque. M&M II donne Ke = 8 % + 1(8 % − 4 %) = 12 %. Le WACC corrigé vaut 0,5 × 4 % + 0,5 × 12 % = 8 %, comme avant. Sous les hypothèses sans impôt et sans frictions, l’endettement ne crée donc pas de gain de coût du capital."),
        financeQuestion("Qu’est-ce qui changerait si l’exercice introduisait un impôt sur les sociétés ?", "Dans le modèle M&M avec impôt, les intérêts déductibles créent un bouclier fiscal et le coût après impôt de la dette devient Kd(1 − T_c). Cela peut accroître la valeur de l’entreprise endettée, mais une conclusion réaliste doit aussi discuter du risque de détresse et de la capacité de remboursement.")
      ],
      [
        financeQuiz("Quel est le Ke corrigé lorsque Ka = 8 %, Kd = 4 % et D/E = 1 ?", ["4 %", "8 %", "12 %", "16 %"], 2, "Ke = 8 % + 1 × (8 % − 4 %) = 12 %."),
        financeQuiz("Pourquoi le WACC naïf de 6 % n’est-il pas la conclusion du cas ?", ["Il utilise une mauvaise pondération", "Il suppose que Ke reste à 8 % malgré le risque de dette", "Il utilise un taux d’impôt nul", "Il oublie la valeur de l’entreprise"], 1, "Le coût des fonds propres doit augmenter dans le calcul corrigé."),
        financeQuiz("Quel WACC obtient-on après le calcul corrigé ?", ["6 %", "8 %", "10 %", "12 %"], 1, "50 % × 4 % + 50 % × 12 % = 8 %."),
        financeQuiz("Quelle conclusion M&M sans impôt illustre M&M Pizza ?", ["La dette réduit toujours le WACC", "La structure financière ne change pas le WACC sous les hypothèses idéales", "Le WACC égale toujours Kd", "Les actionnaires ne supportent aucun risque"], 1, "La hausse de Ke compense le financement par dette moins cher.")
      ],
      "Le cas pédagogique suppose des pondérations de marché égales à 50/50 et aucun impôt. Ne transpose pas cette conclusion automatiquement à une entreprise réelle.",
      [
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.41.jpeg", "Notes manuscrites du cas M&M Pizza"]
      ]
    ),
    financeLesson(
      "effet-levier",
      "Effet de levier — méthodes comptable et algébrique",
      "Notes manuscrites et photographie du cours, 15.53.42 (3)–(5)",
      "theorie/MM ET CT K.pptx",
      "—",
      "Mesure l’effet de la dette sur le rendement des capitaux propres (ROE/RC). La méthode comptable compare deux situations; la méthode algébrique explique le même résultat par le différentiel de rentabilité et le rapport dette/fonds propres.",
      [
        { title: "Méthode comptable : comparer deux bilans de résultat", points: [
          "Entreprise A sans dette : actif/capital investi = 100 000 DH, résultat d’exploitation = 15 000 DH, intérêt = 0, impôt = 5 000 DH, résultat net = 10 000 DH.",
          "Entreprise B endettée : actif total = 100 000 DH, dont fonds propres = 60 000 DH et dette = 40 000 DH. À 9 %, les intérêts valent 3 600 DH; résultat avant impôt = 11 400 DH; impôt = 3 800 DH; résultat net = 7 600 DH.",
          "Rentabilité économique avant impôt (EBIT/actif) : 15 % dans les deux cas. ROE après impôt : A = 10 000/100 000 = 10 %; B = 7 600/60 000 = 12,67 %.",
          "B a un ROE supérieur malgré un résultat net plus faible, car le même résultat résiduel est rapporté à une base de fonds propres plus petite. La dette amplifie donc les gains comme les pertes."
        ]},
        { title: "Méthode algébrique : isoler le différentiel", points: [
          "Avant impôt : RC = RA + (RA − i) × D/E, avec RC rendement des capitaux propres, RA rendement économique de l’actif et i coût moyen de la dette.",
          "Ici : RA = 15 %, i = 9 %, D/E = 40 000/60 000 = 2/3. Donc RC = 15 % + (15 % − 9 %) × 2/3 = 19 % avant impôt.",
          "Effet de levier avant impôt = RC − RA = 19 % − 15 % = +4 points. Le résultat est positif car RA > i.",
          "Après impôt, si les intérêts sont déductibles et que le même taux t s’applique : RC_net = RA(1 − t) + (RA − i)(1 − t) × D/E. Ici t = 1/3 : RC_net ≈ 12,67 %.",
          "La condition à retenir : RA > coût de la dette implique un levier positif; RA = coût de la dette, effet neutre; RA < coût de la dette, levier négatif. Si le coût de dette augmente, l’effet peut se retourner (effet de masse)."
        ]},
        { title: "Présenter une réponse d’analyste", points: [
          "1) Définis la rentabilité comparée (avant/après impôt) et le dénominateur utilisé : actif, capital investi ou fonds propres.",
          "2) Calcule le coût effectif de la dette et le rapport D/E; vérifie que les dates, montants et taux couvrent la même période.",
          "3) Compare le ROE avec et sans dette; explique l’écart par RA − i et D/E, puis précise le risque de baisse des flux et de remboursement.",
          "4) Donne une recommandation conditionnelle : conserver la dette seulement si la capacité de service de la dette reste suffisante dans un scénario défavorable."
        ]}
      ],
      [
        ["Effet de levier financier", "Effet de la dette sur le rendement des fonds propres; son signe dépend du différentiel entre rentabilité économique et coût de la dette."],
        ["Rentabilité économique (RA)", "Rendement associé aux actifs ou au capital investi, mesuré avant financement; précise la formule retenue dans l’exercice."],
        ["Rentabilité des capitaux propres (RC/ROE)", "Résultat attribuable aux actionnaires rapporté aux capitaux propres. Indique toujours si le résultat est avant ou après impôt."],
        ["Effet de masse", "Dégradation possible du rendement des fonds propres lorsque le coût de la dette devient supérieur à la rentabilité des actifs, notamment en période difficile."],
        ["D/E", "Dette financière divisée par capitaux propres; mesure l’intensité du levier."]
      ],
      [
        ["ROA avant impôt", "RA = EBIT / actif total", "Dans l’exemple, 15 000 / 100 000 = 15 % pour A et B."],
        ["ROE après impôt", "ROE = résultat net / capitaux propres", "A : 10 000/100 000 = 10 %; B : 7 600/60 000 = 12,67 %."],
        ["Levier avant impôt", "RC = RA + (RA − i)(D/E)", "Formule algébrique utilisée dans les notes; i est le coût moyen de la dette."],
        ["Levier après impôt", "RC_net = RA(1 − t) + (RA − i)(1 − t)(D/E)", "Valable pour la convention RA = EBIT/actif, intérêts déductibles au taux t et mêmes périodes."],
        ["Montant des intérêts", "Intérêts = D × i", "40 000 × 9 % = 3 600 DH par période."]
      ],
      [
        financeQuestion("Compare A sans dette et B endettée avec la méthode comptable, puis interprète le ROE.", "Les deux entreprises ont un actif de 100 000 DH et un EBIT de 15 000 DH, donc RA = 15 %. Pour B, les intérêts sont 40 000 × 9 % = 3 600 DH; après impôt à 33,33 %, son résultat net est 7 600 DH. ROE_A = 10 000/100 000 = 10 % et ROE_B = 7 600/60 000 = 12,67 %. Le levier améliore ici le ROE après impôt parce que la rentabilité des actifs dépasse le coût de la dette après impôt; il accroît aussi le risque."),
        financeQuestion("Retrouve le rendement avant impôt de B avec la méthode algébrique.", "D/E = 40 000/60 000 = 2/3. RC = RA + (RA − i)(D/E) = 15 % + (15 % − 9 %) × 2/3 = 19 %. L’écart par rapport à A est de 4 points; c’est l’effet de levier avant impôt."),
        financeQuestion("Que recommander si les ventes chutent et que le coût de la dette passe au-dessus de RA ?", "L’effet devient négatif : le coût des intérêts excède le rendement des actifs et réduit le ROE. Il faut tester les flux de trésorerie et les échéances, suspendre éventuellement les rachats/dividendes, réduire ou refinancer la dette si cela est faisable, et préserver une marge de liquidité. Ne recommande pas une hausse de dette sans scénario de stress.")
      ],
      [
        financeQuiz("Dans l’exemple, quel est le coût annuel de la dette de 40 000 DH au taux de 9 % ?", ["360 DH", "3 600 DH", "9 000 DH", "40 000 DH"], 1, "Intérêts = 40 000 × 0,09 = 3 600 DH."),
        financeQuiz("Quel est D/E pour B si dette = 40 000 DH et fonds propres = 60 000 DH ?", ["0,4", "0,6", "2/3", "1,5"], 2, "D/E = 40 000/60 000 = 2/3."),
        financeQuiz("Quand l’effet de levier avant impôt est-il positif ?", ["RA > coût de la dette", "RA < coût de la dette", "D/E = 0 uniquement", "L’impôt est nul uniquement"], 0, "Le différentiel RA − i doit être positif."),
        financeQuiz("Quel ROE après impôt obtient B dans les chiffres des notes ?", ["10 %", "12,67 % environ", "15 %", "19 %"], 1, "7 600/60 000 ≈ 12,67 %."),
        financeQuiz("Que signifie un effet de levier négatif ?", ["La dette est gratuite", "Le coût de la dette dépasse le rendement économique retenu", "Le ROE devient toujours nul", "L’entreprise n’a pas d’actif"], 1, "Le différentiel devient négatif; le financement par dette pénalise le rendement des actionnaires.")
      ],
      "Les notes photographiées arrondissent le ROE de B à 12,67 % après impôt et donnent 19 % avant impôt. Ces taux ne se contredisent pas : ils emploient des résultats différents. La formule algébrique doit être cohérente avec la définition de RA et le traitement fiscal.",
      [
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (2).jpeg", "Comparaison comptable des entreprises A et B"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (3).jpeg", "Calculs de rentabilité avant et après impôt"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (4).jpeg", "Notes sur la méthode algébrique"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.43.jpeg", "Formules manuscrites de l’effet de levier"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (5).jpeg", "Exercice comparatif et résultats"],
        ["theorie/effect-de-masse.png", "Diapositive recadrée : effet de masse"]
      ]
    ),
    financeLesson(
      "cas-analyste",
      "Questions rédactionnelles — Diagnostic et solutions",
      "Presentation_Structure_du_capital_MandM_Chipotle_Loreal.pptx",
      "theorie/Presentation_Structure_du_capital_MandM_Chipotle_Loreal.pptx",
      "5–14",
      "À l’examen, on peut te donner une situation plutôt qu’une formule. Identifie le problème, utilise les données disponibles, puis propose des solutions reliées aux causes et aux contraintes.",
      [
        { title: "Grille de réponse d’analyste", points: [
          "Diagnostic : reformule le problème financier et distingue symptômes, causes et conséquences; sépare liquidité (payer à temps) et solvabilité (supporter les engagements à long terme).",
          "Preuves : cite les ratios, flux ou comparaisons du sujet. Un ratio élevé ou faible n’est pas une explication sans référence au secteur, à l’historique et à la stratégie.",
          "Options : propose au moins deux solutions réalistes, avec avantages, coûts, risques, délai et impact attendu sur les flux, la valeur et le risque.",
          "Recommandation : choisis une option ou un ordre d’actions, annonce les conditions de réussite et un indicateur de suivi. Signale les données manquantes au lieu d’inventer."
        ]},
        { title: "Chipotle — rachat d’actions financé par dette", points: [
          "Question : l’emprunt pour racheter des actions crée-t-il de la valeur ou augmente-t-il trop le risque ? Le cas décrit une entreprise historiquement sans dette et une distribution de liquidités aux actionnaires.",
          "Avantages possibles : bouclier fiscal, changement de structure du capital, moins d’actions en circulation et discipline dans l’usage des liquidités.",
          "Risques : intérêts et remboursements fixes, flexibilité réduite et vulnérabilité si les ventes ou flux de trésorerie baissent. Le rachat ne constitue pas à lui seul un investissement productif.",
          "Réponse analytique : estimer les flux disponibles après investissements, calculer la capacité de service de la dette et tester une baisse d’activité; comparer le bouclier fiscal à la détresse attendue avant de recommander."
        ]},
        { title: "L’Oréal — opération de rachat présentée dans le support", points: [
          "Le diaporama présente un rachat de 22,26 millions d’actions Nestlé, pour environ 8,904 Md€; financement mentionné : prêt relais de 1,9 Md€, papier commercial de 2,3 Md€ et solde en trésorerie.",
          "L’analyse porte sur l’équilibre entre financement de l’opération, liquidités disponibles et capacité future de remboursement. Le support indique que le levier devait rester inférieur à 0,5 fois et que l’effet sur le crédit était attendu comme non significatif.",
          "L’exemple de bouclier fiscal de 100 000 € d’intérêts à 25 % d’impôt donne 25 000 €; c’est une illustration pédagogique, pas le calcul réel de L’Oréal.",
          "Solutions si la marge de sécurité se réduit : phaser l’opération, garder plus de trésorerie, limiter les distributions, sécuriser des lignes de liquidité ou réduire l’endettement."
        ]},
        { title: "Colruyt / Toshiba — signal de risque", points: [
          "Colruyt : le support présente un LBO combinant dette senior, mezzanine, high yield et fonds propres. Un prix d’acquisition élevé doit rester compatible avec les flux qui rembourseront la dette.",
          "Toshiba : le support décrit une opération d’environ 14 Md$ financée par une structure complexe. L’enseignement porte sur les contraintes de restructuration et le risque d’un levier élevé.",
          "Dans les deux cas, teste le scénario central et un scénario défavorable; vérifie l’échéancier, le coût total, les clauses, les garanties et la marge de couverture des intérêts."
        ]}
      ],
      [
        ["Capacité de service de la dette", "Capacité des flux de trésorerie récurrents à couvrir intérêts et remboursements aux dates prévues."],
        ["LBO", "Acquisition financée en combinant fonds propres et dette; la dette est souvent remboursée grâce aux flux de l’entreprise acquise."],
        ["Dette senior", "Dette généralement prioritaire dans l’ordre de remboursement et souvent assortie de garanties."],
        ["Dette mezzanine", "Financement subordonné ou hybride, plus risqué et généralement plus coûteux que la dette senior."],
        ["Détresse financière", "Difficultés à honorer les paiements, pouvant entraîner coûts juridiques, perte de clients, de fournisseurs ou d’accès au financement."],
        ["Ratio de levier", "Ratio dette/EBITDA ou autre mesure du levier; précise toujours la définition utilisée dans l’énoncé."]
      ],
      [
        ["Bouclier fiscal illustratif", "Économie d’impôt ≈ intérêts × taux d’impôt", "100 000 € × 25 % = 25 000 € dans l’exemple pédagogique du diaporama."],
        ["Couverture des intérêts", "EBIT / charges d’intérêts", "Indicateur simple; une couverture qui se dégrade appelle un test de stress."],
        ["Dette nette", "Dette financière − trésorerie disponible", "Vérifie si les liquidités sont réellement disponibles et non affectées."],
        ["Marge de sécurité", "Flux disponibles pour la dette − service de la dette", "Le calcul doit tenir compte des échéances et pas seulement des intérêts."]
      ],
      [
        financeQuestion("Chipotle envisage une dette pour racheter ses actions. Quel est le problème, quels sont les risques et quelles données demanderais-tu avant de conclure ?", "Le problème est de savoir si le bouclier fiscal et l’éventuel bénéfice par action compensent les engagements fixes et la baisse de flexibilité. Je demanderais flux opérationnels, investissements nécessaires, dette existante, échéancier, taux, clauses et scénarios de ventes. Je testerais la couverture des intérêts et la liquidité en cas de baisse d’activité. Une recommandation conditionnelle pourrait plafonner la dette, préserver une réserve de trésorerie et différer le rachat si le scénario stressé ne couvre plus les paiements."),
        financeQuestion("Propose deux solutions si une entreprise très endettée risque de manquer ses échéances.", "À court terme : négocier un rééchelonnement ou refinancement et sécuriser une ligne de liquidité, en échange d’un plan crédible. Pour réduire le levier : suspendre rachats et dividendes, vendre des actifs non stratégiques, améliorer le fonds de roulement et réduire les coûts sans dégrader la capacité productive. Compare coût, délai et effets opérationnels; le refinancement seul ne règle pas une insolvabilité structurelle."),
        financeQuestion("Comment commenter l’opération L’Oréal sans transformer les chiffres illustratifs en faits ?", "Présente séparément les montants que le support attribue à l’opération et le calcul pédagogique du bouclier fiscal. Dis que 100 000 € d’intérêts à 25 % donnent une économie théorique de 25 000 €, puis précise explicitement que ce n’est pas l’économie réelle de L’Oréal. Conclus sur la capacité de remboursement et la liquidité, pas sur le seul avantage fiscal."),
        financeQuestion("Rédige une conclusion courte comparant M&M Pizza, Chipotle et L’Oréal.", "M&M Pizza illustre la neutralité de la dette dans un modèle sans impôt ni friction : Ke monte et le WACC reste constant. Chipotle pose un arbitrage prospectif entre avantage fiscal du rachat et engagements fixes. L’Oréal montre un financement mixte d’une opération, à juger selon liquidité et capacité de remboursement. Les exemples réels ne réfutent pas directement M&M : ils s’écartent de ses hypothèses.")
      ],
      [
        financeQuiz("Quel indicateur répond le plus directement à la capacité de payer les intérêts ?", ["Couverture des intérêts EBIT/intérêts", "PER", "Capitalisation boursière seule", "Nombre d’actions"], 0, "La couverture compare le résultat opérationnel aux charges d’intérêts."),
        financeQuiz("Le montant de 25 000 € de bouclier fiscal dans le diaporama est…", ["Le calcul réel publié de L’Oréal", "Une illustration à 100 000 € d’intérêts et 25 % d’impôt", "Un remboursement de principal", "Un montant de dette senior"], 1, "Le support précise que ce calcul est illustratif et non le calcul réel de L’Oréal."),
        financeQuiz("Que faut-il vérifier dans un LBO ?", ["Que les flux de l’entreprise peuvent soutenir intérêts et remboursements", "Que le prix d’achat est toujours maximal", "Que le levier ne change jamais", "Que les fonds propres sont nuls"], 0, "La dette d’acquisition doit rester remboursable dans des scénarios réalistes."),
        financeQuiz("Que faire si une donnée nécessaire au diagnostic manque ?", ["Inventer une valeur moyenne", "La signaler et demander ou poser une hypothèse explicite", "L’ignorer sans l’indiquer", "Conclure que le projet est rentable"], 1, "Une analyse professionnelle rend visibles les hypothèses et limites.")
      ],
      "Les données Chipotle et L’Oréal sont celles décrites dans le diaporama fourni. Les chiffres prospectifs et ratios cités sont des éléments pédagogiques du support, pas une mise à jour des comptes des entreprises.",
      [
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.41 (1).jpeg", "Liste manuscrite des thèmes et questions de l’examen"],
        ["theorie/WhatsApp Image 2026-12-26 at 16.03.23.jpeg", "Rappel manuscrit des sujets d’interprétation"]
      ]
    ),
    financeLesson(
      "valorisation-investissement",
      "Valeur, PER, Gordon-Shapiro et profitabilité",
      "MM ET CT K.pptx et notes manuscrites, 15.53.43 (1)",
      "theorie/MM ET CT K.pptx",
      "28–38",
      "Le cas de l’action W rassemble PER, rendement, capitalisation, Gordon-Shapiro, bêta et MEDAF. La même logique de flux actualisés sert à évaluer VAN, TRI et délai de récupération.",
      [
        { title: "Cas Action W — données et résultats du support", points: [
          "Capital social : 25 000 000 DH, divisé en actions de 100 DH, soit 250 000 actions. Cours au 15 juillet N : 555 DH. Bénéfice prévu N+1 : 7 300 000 DH; dividende indiqué : 30 DH/action; croissance attendue : 15 %.",
          "Bénéfice prévisionnel par action = 7 300 000/250 000 = 29,20 DH. PER prévisionnel = 555/29,20 ≈ 19,0, contre un PER sectoriel de 8,5.",
          "Capitalisation = 555 × 250 000 = 138 750 000 DH. Un PER supérieur au secteur signale une valorisation relative élevée, pas automatiquement une surévaluation : croissance, risque, dette et qualité des bénéfices comptent.",
          "Rendement pédagogique avec avoir fiscal de 50 % : (30 + 15)/555 = 8,11 %. Ce régime fiscal historique du support ne doit pas être présenté comme la règle fiscale actuelle.",
          "Gordon-Shapiro selon la convention du support : 555 = 30/(r − 15 %), donc r ≈ 20,41 %. Le MEDAF du support donne un bêta de 2,01877 et un rendement exigé de 6,50 % + 2,01877(12 % − 6,50 %) ≈ 17,60 %.",
          "Interprétation du support : la rentabilité estimée de 20,4 % dépasse le rendement requis MEDAF de 17,6 % d’environ 2,8 points. C’est une indication conditionnelle, sensible aux hypothèses de croissance, de dividende et de bêta."
        ]},
        { title: "VAN, TRI et payback", points: [
          "VAN : valeur aujourd’hui des flux futurs moins investissement initial. VAN > 0 signifie que le projet crée de la valeur au taux d’actualisation retenu.",
          "TRI : taux qui rend la VAN égale à zéro. Pour un projet conventionnel indépendant, il est acceptable si TRI > taux requis; en cas de classement contradictoire, préfère la VAN pour la création de valeur.",
          "Payback period : temps nécessaire pour récupérer l’investissement initial par les flux cumulés. Le payback simple ignore la valeur temps de l’argent; le payback actualisé la prend en compte.",
          "Indice de profitabilité = valeur actuelle des flux futurs / investissement initial. Un indice supérieur à 1 correspond à une VAN positive; en rationnement de capital, vérifie aussi la taille et la compatibilité des projets.",
          "Le taux d’actualisation doit correspondre au risque, à la monnaie et à la période des flux. WACC pour les flux disponibles à l’ensemble des financeurs; Ke pour les flux revenant aux actionnaires."
        ]},
        { title: "Méthode d’interprétation d’un ratio ou rendement", points: [
          "Annonce l’indicateur, son calcul et la période (prévisionnelle ou historique). Compare-le au secteur, au taux sans risque ou au taux exigé, selon ce qui est pertinent.",
          "Explique ce que le résultat signifie, puis mentionne au moins une limite et une information qu’il faudrait vérifier.",
          "N’appelle pas « valeur intrinsèque » le simple PER sectoriel; n’appelle pas « TRI » un délai de récupération; ce sont des outils différents."
        ]}
      ],
      [
        ["PER", "Price Earnings Ratio : cours par action divisé par bénéfice par action, ou capitalisation divisée par bénéfice net. Il exprime combien de fois le bénéfice est payé."],
        ["Bénéfice par action (BPA)", "Bénéfice net attribuable aux actionnaires ordinaires divisé par le nombre d’actions retenu."],
        ["Capitalisation boursière", "Cours de l’action multiplié par le nombre d’actions en circulation; valeur de marché des fonds propres."],
        ["Gordon-Shapiro", "Modèle de valorisation d’une action par croissance constante des dividendes; il exige notamment un taux de croissance inférieur au rendement requis."],
        ["Bêta", "Sensibilité du rendement du titre aux variations du marché; bêta supérieur à 1 indique une sensibilité systématique plus élevée que le marché."],
        ["MEDAF / CAPM", "Modèle qui relie le rendement exigé au taux sans risque et à la prime de risque de marché pondérée par bêta."],
        ["Taux d’actualisation", "Taux qui convertit des flux futurs en valeur présente; il reflète le temps et le risque des flux."],
        ["VAN", "Valeur actuelle nette : somme des flux futurs actualisés moins l’investissement initial."],
        ["TRI", "Taux de rentabilité interne : taux pour lequel la VAN du projet est nulle."],
        ["Payback period", "Délai de récupération de l’investissement initial; simple ou actualisé selon la méthode."],
        ["Indice de profitabilité", "Rapport entre valeur actuelle des entrées futures et investissement initial; il indique la valeur actualisée créée par unité investie."]
      ],
      [
        ["Bénéfice par action", "BPA = bénéfice net prévisionnel / nombre d’actions", "Utilise un bénéfice et un nombre d’actions compatibles."],
        ["PER", "PER = cours par action / BPA = capitalisation / bénéfice net", "Compare des périodes et secteurs semblables; croissance et risque influencent le multiple."],
        ["Capitalisation", "Capitalisation = cours × nombre d’actions", "Dans le cas : 555 × 250 000 = 138,75 millions DH."],
        ["Rendement du dividende", "Rendement = dividende annuel par action / cours", "La version du cours ajoute un avoir fiscal historique de 50 % : (30 + 15)/555."],
        ["Gordon-Shapiro", "P0 = D1/(Ke − g), donc Ke = D1/P0 + g", "D1 est le dividende attendu sur la prochaine période; le support du cas utilise D = 30 DH et g = 15 %."],
        ["Bêta", "β = Cov(R_i, R_m) / Var(R_m)", "R_i et R_m doivent être mesurés sur les mêmes périodes et unités."],
        ["MEDAF / CAPM", "E(R_i) = R_f + β_i[E(R_m) − R_f]", "Dans le cas : 6,50 % + 2,01877(12 % − 6,50 %) ≈ 17,60 %."],
        ["VAN", "VAN = −I0 + Σ[t=1..n] CF_t/(1+k)^t", "Accepter en général si VAN > 0 au taux k adapté au risque."],
        ["TRI", "0 = −I0 + Σ[t=1..n] CF_t/(1+TRI)^t", "Comparer au taux requis; plusieurs changements de signe peuvent produire plusieurs TRI."],
        ["Payback simple", "Délai où les flux cumulés non actualisés atteignent I0", "Si les flux annuels sont inégaux, calcule la fraction de la période où le seuil est franchi."],
        ["Indice de profitabilité", "IP = valeur actuelle des flux futurs / I0", "IP > 1 équivaut à VAN > 0 pour I0 positif."]
      ],
      [
        financeQuestion("Interprète le PER d’Action W d’environ 19 face au PER sectoriel de 8,5.", "Le cours valorise l’action à environ 19 fois son bénéfice prévisionnel, contre 8,5 fois pour le secteur : elle paraît chère relativement à ce repère. Ce n’est pas une preuve suffisante de surévaluation. Il faut examiner la croissance attendue de 15 %, le risque (bêta élevé), l’endettement, la qualité des bénéfices et la comparabilité des entreprises."),
        financeQuestion("Compare le rendement Gordon-Shapiro de 20,4 % au rendement MEDAF de 17,6 %.", "Avec les hypothèses du support, le rendement implicite Gordon-Shapiro dépasse d’environ 2,8 points le rendement requis par le MEDAF; cela peut indiquer une marge de rentabilité attendue. La conclusion est fragile si la croissance de 15 %, le dividende de 30 DH, le prix ou le bêta sont mal estimés. Le bêta proche de 2 signale un risque systématique élevé."),
        financeQuestion("Un projet a une VAN positive, mais un payback simple long. Comment expliquer ces résultats différents ?", "La VAN actualise tous les flux sur la durée du projet et mesure la valeur créée au taux requis; le payback simple mesure seulement le temps pour récupérer la mise et ignore les flux postérieurs au seuil ainsi que la valeur temporelle. Il faut vérifier le payback actualisé et le profil de risque, mais pour maximiser la valeur le critère central reste la VAN."),
        financeQuestion("Quel taux choisir pour actualiser des flux d’un projet ?", "Choisis un taux cohérent avec le risque, la monnaie et la période des flux. Le WACC convient généralement aux flux disponibles pour tous les apporteurs de capitaux; Ke convient aux flux réservés aux actionnaires. Un taux sans risque seul sous-évalue le risque d’un projet risqué.")
      ],
      [
        financeQuiz("Quel BPA prévisionnel obtient-on avec 7 300 000 DH et 250 000 actions ?", ["8,50 DH", "19 DH", "29,20 DH", "555 DH"], 2, "7 300 000/250 000 = 29,20 DH par action."),
        financeQuiz("Quel est le PER prévisionnel au cours de 555 DH ?", ["Environ 8,5", "Environ 19", "Environ 29,2", "Environ 139"], 1, "555/29,20 ≈ 19."),
        financeQuiz("Que signifie bêta ≈ 2 dans l’interprétation du cours ?", ["Le titre n’a aucun risque", "Le titre est environ deux fois plus sensible aux mouvements de marché que le portefeuille de marché", "Le bénéfice est multiplié par deux", "Le PER vaut deux"], 1, "Le bêta mesure le risque systématique, pas le risque total ni le bénéfice."),
        financeQuiz("Quel critère mesure directement la valeur créée aujourd’hui au taux retenu ?", ["Payback simple", "PER", "VAN", "Nombre d’actions"], 2, "La VAN actualise les flux et soustrait l’investissement initial."),
        financeQuiz("Quand accepte-t-on en général un projet indépendant selon son TRI ?", ["Si TRI > taux requis", "Si TRI < taux requis", "Si le payback est infini", "Si le PER sectoriel est bas"], 0, "Pour un projet conventionnel indépendant, un TRI supérieur au taux requis est généralement acceptable.")
      ],
      "Deux corrections de lecture sont importantes : 1) le tableau de dette du support affiche 10 000/15 000 = 0,0667, mais le quotient correct est 0,6667; les pondérations et le WACC de 12 % affichés confirment 66,67 %. 2) Pour Gordon-Shapiro, la forme cohérente est P0 = D1/(Ke − g), donc Ke = D1/P0 + g; le support donne aussi une formule « Ke = ROE + g » qui n’est pas la formule de Gordon-Shapiro. Dans le cas Action W, le calcul du diaporama suit sa convention D = 30 DH et obtient environ 20,4 %.",
      [
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.42 (7).jpeg", "Notes manuscrites : PER, bêta et valorisation"],
        ["theorie/WhatsApp Image 2026-12-26 at 15.53.43 (1).jpeg", "Calculs de rendement, bêta et MEDAF"],
        ["theorie/WhatsApp Image 2026-12-26 at 16.03.23 (3).jpeg", "Rappel manuscrit : PER, Gordon-Shapiro, MEDAF et taux d’actualisation"]
      ]
    )
  ]
};
