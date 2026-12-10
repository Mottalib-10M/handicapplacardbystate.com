# Test naïf du 2026-11-14 (tour2), testeur 2 : handicapplacardbystate.com
**Persona :** Américain(e) de 24 ans, très à l'aise avec les apps, impatient(e) : s'il/si elle ne comprend pas en quelques secondes ce que la page lui apporte, il/elle ferme et retourne sur Google. Il/elle a cliqué sur le résultat « Handicap Placard by State 2026: Form, Cost and Renewal » parce qu'il/elle a cette question (formulaire, prix, durée, qui signe, renouvellement avec ou sans médecin), et découvre le site sur son téléphone.

## 1. Concept

**Après 5 s :** « C'est exactement ce que Google m'a promis. » Le titre « Handicap placard by state: form, cost and renewal in all 50 states and DC » reprend mot pour mot le résultat Google. La phrase « A permanent handicap placard is free in 35 of the 50 states and DC. In 18 of them, you renew it without a new doctor's signature. » donne tout de suite deux faits utiles. La mention « Independent site, not a DMV: nothing sold, no contact details asked. » rassure : ce n'est pas un site qui va me vendre une « évaluation médicale ». Le formulaire « Your state » apparaît dès le premier écran. Je comprends qu'il faut choisir mon État.

**Après 2 min :** c'est une fiche par État. On choisit son État et le type (Permanent / Temporary), et on obtient en une carte le prix (« Free »), le formulaire (« VTR-214 »), la durée (« 4 years »), la date de fin (« Ends around March 2030 »), qui peut signer, si le renouvellement demande un médecin et où déposer la demande. Il y a la source officielle et un lien direct vers le formulaire de l'État. Chaque page d'État a en plus un petit outil « Can your health professional sign the [State] form? ».

**Clair ?** Oui, très. **Pour qui ?** Pour quelqu'un qui doit demander ou renouveler un macaron handicapé, pour lui-même ou pour un proche (« Where the person with the disability lives » montre bien que je peux le faire pour ma grand-mère). **Bénéfice concret :** savoir en 10 secondes quel formulaire télécharger, si c'est gratuit, si mon infirmière praticienne peut signer et si je dois retourner chez le médecin pour le renouvellement, sans fouiller le site du DMV.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel.** Le premier écran et la carte de résultat sont compréhensibles par n'importe qui. Ça décroche à quatre endroits :
- **Le jargon de prudence** : « Not printed on the form » revient partout (coût, durée, renouvellement). Pour moi, ça veut dire « on ne sait pas ». Je ne sais pas si c'est gratuit, payant ou s'il faut appeler.
- **Le gros chiffre change de sens d'une page à l'autre** : sur Texas, Alabama, Alaska, Arizona, Arkansas et California, c'est un prix (« Free »). Sur Colorado, c'est une date (« March 2029 »). L'explication n'est que dans le pavé « Reading the answer for your state », que personne ne lira.
- **Les champs « Month it was issued » / « Year it was issued »** supposent que j'ai déjà un macaron. Si je fais ma première demande, je dois deviner que « For a new placard, pick this year » s'adresse à moi.
- **Les paragraphes d'explication** (« The large figure is the fee of the placard type you picked… when the form of your state prints no fee, the large figure is the end date… ») sont des modes d'emploi longs et techniques. Je les saute.

## 3. Parcours écran par écran

- **01-accueil-1.png** : compris. Le titre, la phrase « free in 35… 18… » et le badge « not a DMV » sont nets. Ça coince légèrement : l'outil est pré-réglé sur « Texas ». Je n'habite pas au Texas, mais je comprends que c'est modifiable. « Month it was issued » m'arrête une seconde, puisque je n'ai pas encore de macaron.
- **01-accueil-suite1.png** : compris. Le cadre jaune « Example: a permanent placard issued in March 2026 in Texas · change any figure to see your own result » dit clairement que c'est un exemple. « Free », « 4 years · form VTR-214 » et « Ends around March 2030 » sont parfaits. Ça coince : « More details (optional) – Already filled in: example birth month, used only in Florida, Michigan and Nebraska: September ». Sur une page Texas, cette phrase est du bruit : pourquoi me parler de la Floride ?
- **01-accueil-suite2.png** : compris. « Renewal: No new doctor's form » répond à ma question principale. « Source: … Texas Department of Motor Vehicles, checked on November 13, 2026 » rassure. Le bloc « Not sure where to start? Pick your situation » est très bien (« My placard expires: do I need a doctor? », « Can my nurse practitioner sign? »).
- **01-accueil-suite3.png** : coince. Le paragraphe « Reading the answer for your state » est un mode d'emploi indigeste. Je ne le lis pas.
- **01-accueil-suite4.png** : moyen. « Show the whole paragraph » replie bien le texte. « Handicap placard by state: the four rules that differ » est un bon résumé, et « Idaho $25, Louisiana $3, North Carolina $5, Ohio $15, Tennessee $26.50 » est concret. Ça coince : « The forms of the other 11 print no fee: ask the office before you go » me laisse dans le flou.
- **01-accueil-suite5.png** : compris. Le texte est clair sur la durée (« 5 issue permanent placards that never expire »), sur qui signe et sur le renouvellement (« 18 states renew without a new medical certification »). Les liens « cost guide », « signer checker » et « renewal guide » sont visibles.
- **01-accueil-suite6.png** : compris pour « Temporary placards and trips » (« your placard is recognized in every other state »). Ça coince : « Tap the name of your state to open its page » alors que les noms (« Alabama ») sont en noir gras, sans soulignement ni couleur de lien. Je n'aurais pas su qu'on pouvait taper dessus.
- **01-accueil-suite7.png à suite12.png** : lassant. C'est une liste interminable de fiches État (Form / Permanent placard: cost / Lasts / Temporary placard: cost, length). Sur téléphone, je fais défiler six écrans pour arriver à Massachusetts. Il y a des incohérences de vocabulaire : « No expiration date » (Arizona, Indiana) contre « For life » (Maryland). « Not printed on the form » apparaît des dizaines de fois. Pour un Américain de New York ou du Texas, c'est trop long. Je remonterais plutôt au sélecteur.
- **02-menu-1.png** : compris. « Placard rules » (How to get a placard, Renewal, Temporary placard, Who can sign, Other states, Cost) et « Your state » sont simples. Seul « Other states » est flou : est-ce la liste des autres États ou le voyage/déménagement ? (L'accueil disait « Driving to or moving to another state ».)
- **03-en-about-1.png à suite4.png** : compris. On sait qui publie (« Radif Partners »), ce que le site ne fait pas (« not a government agency, a clinic or an online evaluation service ») et ce qu'il laisse de côté (« Medical questions of any kind and whether you qualify »). Ça m'inquiète un peu : « The company is based in France… 49 rue du Ressort, 63000 Clermont-Ferrand ». Un site français sur les macarons américains, je hausse un sourcil. L'explication « every rule on this site links to the U.S. state agency » compense en partie.
- **04-en-alabama… -1.png** : compris. Le titre donne le formulaire (« form MVR 32-6-230 »). Le chapeau est franc : « its form does not print how long it lasts ».
- **04-… suite1.png** : moyen. « Free » est clair. « How long it lasts: Not printed on the form » et « Ends around: Not printed on the form: look at the date on your placard » : si je n'ai pas encore de macaron, cette réponse ne me sert à rien.
- **04-… suite2.png** : compris. « Renewal: Yes, a new doctor's form » et « Where to apply: your county license plate issuing office » sont utiles. Le « Yes » seul surprend : oui à quoi ? Je relis pour comprendre que ça veut dire « il faut un nouveau formulaire médical ».
- **04-… suite3.png** : compris. « How to apply for the Alabama handicap placard » est en 3 phrases, avec le lien « Open form MVR 32-6-230 on the Alabama Department of Revenue… site ». Excellent, c'est ce que je venais chercher.
- **04-… suite4.png** : compris. « Alabama: can a nurse practitioner sign? Yes – Named on form MVR 32-6-230 » est immédiat.
- **04-… suite5.png et suite6.png** : compris. Le tableau Permanent/Temporary est lisible. « A lost or damaged credential is a replacement, not a renewal, and needs no new certification » est très utile. Les questions en accordéon et les cartes « Next steps » sont claires.
- **05-en-alaska… (1 à suite6)** : compris. Le schéma est identique, donc j'avance vite. « a DMV office, or by e-mail to the DMV » est une bonne info. Petite friction : « Renewal: Yes, a new doctor's form » alors que le signataire peut être un « speech-language pathologist ». « Doctor » est approximatif.
- **06-en-arizona… -1 et suite1** : compris. « free and never expires », puis « Ends around: Never: no expiration date ».
- **06-… suite2.png** : compris. « Renewal: Nothing to renew, it does not expire » est parfait.
- **06-… suite3.png** : coince. « For a replacement or a renewal, Form 40-0112 is the one to use. » Mais on vient de me dire qu'il n'y a rien à renouveler. Il y a donc un renouvellement ou pas ?
- **06-… suite4.png** : coince. Le gros mot « Not named » est ambigu : est-ce un non ? « The official text names no list of professions: ask the agency » l'explique, mais la réponse en gros caractères ressemble à un refus.
- **06-… suite5 et suite6** : compris.
- **07-en-arkansas… (1 à suite6)** : compris. Tout est cohérent : « Free », « 4 years », « March 2030 », « No new doctor's form ». La phrase « counted from the last day of the month it was issued » est un vrai plus. Pour le temporaire, « Not renewable; an expired temporary placard cannot be replaced » est clair.
- **08-en-california… -1 et suite1** : coince. Le chapeau dit « lasts 2 years, to June 30 of an odd-numbered year ». La carte dit « Ends around June 30, 2027 » pour un macaron émis en mars 2026, soit 15 mois, pas 2 ans. Je ne comprends pas et je doute du calcul. L'explication (« every permanent placard expires on June 30 of an odd-numbered year… whatever month you applied in ») n'arrive qu'à l'écran suivant, dans un paragraphe.
- **08-… suite2 à suite6** : compris ensuite. « renews it free and without a new certification » est rassurant. « Up to 180 days; not renewed more than six times in a row » est clair.
- **09-en-colorado… -1** : moyen. Le chapeau « its form does not print the fee, so ask the office where you apply » est honnête, mais frustrant.
- **09-… suite1.png** : coince. Le gros chiffre devient « March 2029 » au lieu d'un prix. Après 6 pages où le gros chiffre était « Free », je crois une seconde que c'est une date limite pour faire ma demande.
- **09-… suite2 à suite6** : compris. « chiropractor (temporary placards only) » est une nuance bien rendue. « Colorado does not let a chiropractor or physical therapist certify a permanent placard » est clair.

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile ? | Évidence /5 |
|---|---|---|---|---|
| Outil principal (Your state / Placard type / Month / Year → carte de résultat) | Oui, 1er écran | Oui, mais les champs date sont pensés pour un macaron déjà émis | Très | 4/5 |
| Bandeau jaune « Example… change any figure to see your own result » | Oui | Oui | Oui, il évite de croire que c'est mon résultat | 5/5 |
| « More details (optional) » (mois de naissance) | Oui | À moitié : bruit hors FL/MI/NE | Rarement | 2/5 |
| « Not sure where to start? Pick your situation » | Oui | Oui | Très | 5/5 |
| « Copy share link » / « Print » / « How this is computed » | Oui, petits liens gris | Oui | Partager avec un proche : oui | 3/5 |
| Lien « Open form … on the … site » | Oui | Oui | C'est LE geste attendu | 5/5 |
| Mini-outil « Can your health professional sign the [State] form? » | Oui | Oui (« Yes »), sauf « Not named » | Très | 4/5 |
| « Full calculator: Who can sign → » | Oui | Oui | Oui | 4/5 |
| Tableau « the two placards on form … » (permanent vs temporaire) | Oui | Oui | Oui | 4/5 |
| Liste « All 50 states and DC at a glance » (accueil) | Oui | Les noms ne ressemblent pas à des liens | Moyen sur mobile (trop long) | 2/5 |
| FAQ en accordéon « Questions placard holders ask » | Oui | Oui (« Tap a question to see the answer ») | Oui | 5/5 |
| Cartes « Next steps » (Renewal, Who can sign) | Oui | Oui | Oui | 4/5 |
| Menu ☰ (Placard rules / Your state / Home / How we checked / About) | Oui | Oui, sauf « Other states » | Oui | 4/5 |
| « Show the whole paragraph ▾ » | Oui | Oui | Oui, garde la page courte | 5/5 |

## 5. Enchaînement et navigation

- Les pages d'État ont exactement le même ordre : résultat, contexte, « How to apply », lien du formulaire, mini-outil de signataire, tableau, renouvellement, FAQ, « Next steps ». Dès la 2e page, je sais où regarder. C'est un gros point fort.
- Le fil d'Ariane « Home / Your state / Alabama » est clair.
- L'accueil est trop long sur mobile à cause de la liste des 51 États en fiches. Je n'ai pas envie de faire défiler 6 écrans, et les noms d'État ne ressemblent pas à des liens. Le sélecteur en haut suffit.
- Le passage du gros chiffre « Free » à « March 2029 » (Colorado) casse l'habitude prise sur les pages précédentes.
- Les cartes « Next steps » en fin de page relancent bien vers les guides (Renewal, Who can sign).

## 6. Difficultés classées

1. **08-en-california… -1 / suite1 : contradiction « 2 years » contre « June 30, 2027 ».**
   *Vécu :* je sélectionne mars 2026, on m'annonce « lasts 2 years », puis une fin dans 15 mois. Je doute de tout le calculateur, sur l'État le plus peuplé.
   *Recommandation :* sur la carte, expliquer la date directement dans la ligne. Texte de remplacement pour « How long it lasts » : « Until June 30 of the next odd-numbered year (cycles of 2 years) ». Sous « Ends around » : « June 30, 2027 – every California placard ends on June 30 of an odd year, whatever month it was issued ». Chapeau : « …is free and ends on June 30 of an odd-numbered year (2-year cycles). »

2. **01-accueil-suite6 à suite12 : la liste « All 50 states and DC at a glance » est interminable et les noms ne ressemblent pas à des liens.**
   *Vécu :* « Tap the name of your state to open its page », mais « Alabama » est en noir gras sans soulignement. Je ne vois pas où taper et je fais défiler six écrans de « Not printed on the form ».
   *Recommandation :* afficher les noms d'État en couleur de lien, soulignés, avec une flèche (« Alabama → »). Sur mobile, replier la liste ou la remplacer par une grille compacte de noms (2 colonnes), avec les détails sur la page de l'État.

3. **09-en-colorado… suite1 : le gros chiffre change de sens (« March 2029 » au lieu d'un prix).**
   *Vécu :* habitué à lire « Free » en gros, je prends « March 2029 » pour une échéance de dépôt.
   *Recommandation :* garder toujours le même type de gros chiffre, ou l'étiqueter en gros juste au-dessus. Texte : au lieu de « Colorado, permanent placard: ends », écrire « Colorado permanent placard – valid until ». Pour le coût, mettre en gros « Fee: ask your county office ».

4. **Toutes les pages : le jargon « Not printed on the form ».**
   *Vécu :* je ne sais pas si ça veut dire gratuit, payant ou inconnu. Ça revient des dizaines de fois sur l'accueil.
   *Recommandation :* remplacer par une consigne d'action. Coût : « Fee not stated by the state – ask your office ». Durée : « Length not stated – check the date on the placard ». Côté temporaire : « Fee not stated, up to 6 months ».

5. **01-accueil-1 (et chaque page d'État) : les champs « Month it was issued » / « Year it was issued » pour une première demande.**
   *Vécu :* je n'ai pas encore de macaron et on me demande quand il a été émis. L'aide « For a new placard, pick this year » arrive après le champ.
   *Recommandation :* libellé « Issued (or applying) in », avec l'aide placée avant les champs : « Applying now? Leave the current month and year. »

6. **Pages d'État : « Renewal: Yes, a new doctor's form ».**
   *Vécu :* le « Yes » seul sous « Renewal » se lit « oui, renouvelable ». Et ce n'est pas forcément un médecin (Alaska accepte un orthophoniste).
   *Recommandation :* reformuler la question et la réponse. Libellé « New medical signature to renew? ». Réponses « Yes – a new signed medical form each time » ou « No – renew without a new medical form ».

7. **06-en-arizona… suite3 : « Nothing to renew » contre « For a replacement or a renewal, Form 40-0112 ».**
   *Vécu :* contradiction, je ne sais plus si je dois renouveler.
   *Recommandation :* « To replace a lost or worn placard, use Form 40-0112. Permanent placards issued since October 28, 2018 never need renewing. »

8. **06-en-arizona… suite4 : la réponse en gros « Not named ».**
   *Vécu :* ça sonne comme un « Non ».
   *Recommandation :* gros texte « Not listed – ask MVD », sous-texte « Arizona's page only names a physician; ask the MVD whether a nurse practitioner may sign. »

(À noter aussi, en mineur : « More details (optional) – … used only in Florida, Michigan and Nebraska » affiché sur des pages Texas, Alabama ou Colorado est du bruit. Il ne faudrait l'afficher que pour ces trois États. L'entrée de menu « Other states » gagnerait à devenir « Traveling or moving ».)

## 7. À garder

- Le titre et la phrase d'accroche (« free in 35… In 18 of them, you renew it without a new doctor's signature »), qui collent exactement à la recherche Google.
- « Independent site, not a DMV: nothing sold, no contact details asked. » : rassurant dès le premier écran.
- Le bandeau jaune « Example… change any figure to see your own result ».
- La carte de résultat ligne par ligne (Cost / Form to fill in / How long it lasts / Ends around / Who can sign the medical part / Renewal / Where to apply), complète et lisible.
- « Source: the official form or page of … checked on November 13, 2026. The date printed on your placard always wins. »
- Le lien direct « Open form … on the … site ».
- Le mini-outil « Can your health professional sign the [State] form? » avec un « Yes » en gros.
- « Not sure where to start? Pick your situation », les FAQ en accordéon et « Show the whole paragraph ».
- La structure identique de toutes les pages d'État.
- Les nuances utiles comme « A lost or damaged credential is a replacement, not a renewal » ou « chiropractor (temporary placards only) ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10
