"use strict";
/* ---------- Sources ---------- */
const SRC={
 mf:["Manifeste pour le développement Agile de logiciels (FR)","https://agilemanifesto.org/iso/fr/manifesto.html"],
 pr:["Les 12 principes sous-jacents au Manifeste Agile (FR)","https://agilemanifesto.org/iso/fr/principles.html"],
 sg:["The Scrum Guide 2020, K. Schwaber et J. Sutherland","https://scrumguides.org/scrum-guide.html"],
 ka:["The Kanban Guide 2020, D. Vacanti et Y. Yeret","https://kanbanguides.org/"],
 aa:["Agile Alliance, Agile Glossary","https://agilealliance.org/agile101/agile-glossary/"],
 ds:["Agile Business Consortium (DSDM), priorisation MoSCoW","https://www.agilebusiness.org/"],
 tu:["B. Tuckman (1965), Developmental sequence in small groups, Psychological Bulletin","https://doi.org/10.1037/h0022100"]
};
/* ---------- Personnages ---------- */
const P={
 karim:{n:"Karim",r:"Sponsor du projet",c:"#ffa24c",h:"#3b2a1e",s:"#c98e62"},
 lea:{n:"Léa",r:"Product Owner",c:"#ff9bb5",h:"#6b3b1f",s:"#f1c6a3",l:1},
 ines:{n:"Inès",r:"Developer",c:"#74d7ea",h:"#1d1d22",s:"#a86f4a",l:1},
 tom:{n:"Tom",r:"Developer",c:"#ffd23f",h:"#c58b2b",s:"#f4d2b6"},
 ava:{n:"Ava",r:"Coach agile",c:"#e8412c",h:"#2b2b30",s:"#8a5a3c",l:1}
};
/* ---------- Missions ---------- */
const M=[
 {id:"m1",t:"Le Manifeste",s:"Valeurs et principes agiles",n:"Valeurs et principes",c:"var(--y)",src:"mf"},
 {id:"m2",t:"L’équipe Scrum",s:"Product Owner, Scrum Master, Developers",n:"Rôles Scrum",c:"var(--p)",src:"sg"},
 {id:"m3",t:"Le rythme du Sprint",s:"Planning, Daily, Review, Rétrospective",n:"Événements Scrum",c:"var(--c)",src:"sg"},
 {id:"m4",t:"Artefacts et engagements",s:"Backlogs, Increment, Definition of Done",n:"Artefacts et engagements",c:"var(--o)",src:"sg"},
 {id:"m5",t:"Planifier et estimer",s:"User stories, Planning Poker, MoSCoW, Kanban",n:"Pratiques complémentaires",c:"var(--y)",src:"aa"},
 {id:"m6",t:"Sprint en direct",s:"Les imprévus du sponsor",n:"Gestion des imprévus",c:"var(--p)",src:"sg"}
];
/* ---------- Questions ----------
 ch: [texte, juste(1/0), effets [valeur, moral, qualité] ou null, feedback] */
const Q=[
/* M1 */
{m:"m1",who:"karim",t:"Avant la moindre ligne de code, je veux un cahier des charges complet de 80 pages, signé par tout le monde.",ch:[
 ["Proposer de livrer vite une première version utilisable et de l’ajuster avec lui à chaque Sprint.",1,[2,1,1],"Il voit du concret tôt et peut réorienter le produit."],
 ["Rédiger les 80 pages : le client a toujours raison.",0,[-2,-1,0],"Une documentation exhaustive figée retarde la première valeur livrée et rend chaque changement coûteux."],
 ["Refuser toute documentation : en agile, on n’écrit rien.",0,[-1,0,-1],"Faux : le Manifeste préfère les éléments de gauche sans nier la valeur de ceux de droite."]],
 h:"Le Manifeste compare « logiciel opérationnel » et « documentation exhaustive ».",
 x:"Le Manifeste valorise « des logiciels opérationnels plus qu’une documentation exhaustive » et « la collaboration avec les clients plus que la négociation contractuelle ». « Plus que » ne veut pas dire « à la place de ».",src:"mf"},
{m:"m1",who:"ava",t:"Quiz éclair : laquelle de ces phrases est une valeur du Manifeste Agile ?",ch:[
 ["L’adaptation au changement plus que le suivi d’un plan.",1,null,""],
 ["Le suivi d’un plan plus que l’adaptation au changement.",0,null,"C’est l’inverse."],
 ["Les processus et les outils plus que les individus et leurs interactions.",0,null,"Inversé : les individus et leurs interactions passent avant."],
 ["La négociation contractuelle plus que la collaboration avec les clients.",0,null,"Inversé : la collaboration passe avant."]],
 h:"Les quatre valeurs mettent toujours en avant l’humain, le concret, la collaboration et le changement.",
 x:"Les 4 valeurs : les individus et leurs interactions plus que les processus et les outils ; des logiciels opérationnels plus qu’une documentation exhaustive ; la collaboration avec les clients plus que la négociation contractuelle ; l’adaptation au changement plus que le suivi d’un plan.",src:"mf"},
{m:"m1",who:"tom",t:"On est à trois jours de la démo. Je propose qu’on travaille toutes les nuits et le week-end pour tout finir.",ch:[
 ["Garder un rythme soutenable et revoir avec la Product Owner ce qui peut être livré.",1,[1,2,1],"L’équipe reste lucide et la PO arbitre la valeur."],
 ["Accepter, c’est exceptionnel.",0,[0,-2,-1],"La fatigue fait chuter la qualité, et l’exception devient vite la règle."],
 ["Ne rien dire et laisser chacun gérer.",0,[-1,-1,-1],"Le silence nuit à la transparence et laisse l’équipe s’épuiser."]],
 h:"Un des 12 principes parle du rythme de travail.",
 x:"Principe agile : les processus agiles encouragent un rythme de développement soutenable, que l’équipe doit pouvoir maintenir indéfiniment. Réduire le périmètre vaut mieux que sacrifier l’équipe.",src:"pr"},
{m:"m1",who:"ines",t:"J’ai une idée : on code tout un panneau d’administration, au cas où on en aurait besoin un jour.",ch:[
 ["Ne pas le faire maintenant : rien dans le Product Backlog ne le demande.",1,[1,1,1],"On garde l’énergie pour ce qui apporte de la valeur."],
 ["Foncer : plus de fonctionnalités, c’est plus de valeur.",0,[-1,0,-1],"Du code non demandé coûte à écrire, tester et maintenir."],
 ["Le coder en cachette pour surprendre la Product Owner.",0,[-2,-1,0],"Ce travail contourne la PO et le backlog : il n’est plus transparent."]],
 h:"Pense au principe de simplicité.",
 x:"Principe agile : la simplicité, c’est-à-dire l’art de minimiser la quantité de travail inutile, est essentielle. Une idée peut être proposée à la PO, qui décide si elle entre dans le Product Backlog.",src:"pr"},
{m:"m1",who:"karim",t:"Comment je sais que vous avancez ? Donnez-moi le pourcentage de tâches commencées.",ch:[
 ["Lui montrer une version qui fonctionne et respecte notre Definition of Done.",1,[2,0,1],"Il juge sur du concret, pas sur des chiffres d’activité."],
 ["Lui envoyer le nombre de lignes de code écrites.",0,[-1,0,0],"Les lignes de code ne disent rien de la valeur livrée."],
 ["Lui donner le pourcentage de tâches commencées.",0,[-1,0,-1],"Des tâches commencées mais pas finies ne livrent aucune valeur."]],
 h:"Que dit le Manifeste sur la principale mesure d’avancement ?",
 x:"Principe agile : un logiciel opérationnel est la principale mesure d’avancement.",src:"pr"},
/* M2 */
{m:"m2",who:"karim",t:"Qui décide de l’ordre des éléments du Product Backlog dans votre équipe ?",ch:[
 ["La Product Owner, Léa : elle en est redevable.",1,null,""],
 ["Le Scrum Master.",0,null,"Il aide la PO à gérer le backlog, mais n’en décide pas l’ordre."],
 ["Les Developers, par vote.",0,null,"Ils estiment et conseillent ; l’ordre revient à la PO."],
 ["Le sponsor, puisqu’il paie.",0,null,"Il influence via la PO : pour changer l’ordre, il s’adresse à elle."]],
 h:"Ce rôle maximise la valeur du produit.",
 x:"Scrum Guide : le Product Owner est redevable de la maximisation de la valeur du produit et de la gestion efficace du Product Backlog, y compris l’ordre de ses éléments. L’organisation doit respecter ses décisions.",src:"sg"},
{m:"m2",who:"karim",t:"Toi, le Scrum Master : chaque matin, assigne une tâche à chaque développeur, ce sera plus efficace.",ch:[
 ["Expliquer que les Developers s’auto-gèrent et décident ensemble qui fait quoi ; mon rôle est de les accompagner.",1,[1,2,1],"L’équipe garde la main sur son organisation."],
 ["Accepter et distribuer les tâches.",0,[0,-2,0],"Le Scrum Master n’est pas un chef qui assigne : cela casse l’auto-gestion."],
 ["Laisser le sponsor assigner lui-même les tâches.",0,[-1,-2,0],"Le sponsor n’intervient pas sur l’organisation interne de l’équipe."]],
 h:"Le Scrum Guide décrit des équipes « self-managing ».",
 x:"Scrum Guide : les Scrum Teams s’auto-gèrent, elles décident en interne qui fait quoi, quand et comment. Le Scrum Master est un leader au service de l’équipe : il l’accompagne dans l’auto-gestion.",src:"sg"},
{m:"m2",who:"karim",t:"Pour ne rien oublier, on nomme trois Product Owners : moi, Léa et le directeur marketing.",ch:[
 ["Garder une seule PO, Léa, qui représente les besoins de toutes les parties prenantes.",1,[1,1,0],"Une seule voix pour la valeur, des décisions claires."],
 ["Accepter trois PO pour avoir plus d’avis.",0,[-1,-1,0],"Le Product Owner est une seule personne, pas un comité."],
 ["Supprimer le rôle de PO : l’équipe décidera de tout.",0,[-2,0,0],"Sans PO, plus personne n’est redevable de la valeur du produit."]],
 h:"Le Scrum Guide précise que ce rôle n’est pas un comité.",
 x:"Scrum Guide : le Product Owner est une personne, pas un comité. Il peut représenter les besoins de nombreuses parties prenantes dans le Product Backlog.",src:"sg"},
{m:"m2",who:"lea",t:"Le Sprint Planning commence. Qui crée le plan pour réaliser le travail du Sprint ?",ch:[
 ["Les Developers.",1,null,""],
 ["La Product Owner.",0,null,"Elle apporte l’objectif et les priorités ; le « comment » appartient aux Developers."],
 ["Le Scrum Master.",0,null,"Il facilite, mais ne planifie pas à la place de l’équipe."],
 ["Le sponsor.",0,null,"Il ne participe pas à la planification interne."]],
 h:"C’est le « comment » du Sprint.",
 x:"Scrum Guide : les Developers sont redevables de la création d’un plan pour le Sprint, le Sprint Backlog. Ils choisissent comment transformer les éléments du backlog en Increment.",src:"sg"},
{m:"m2",who:"ava",t:"L’équipe passe à 15 personnes et les Daily Scrums deviennent interminables. Que conseilles-tu ?",ch:[
 ["Se réorganiser en plusieurs Scrum Teams sur le même produit, avec le même Product Goal, le même Product Backlog et le même Product Owner.",1,[1,2,1],"Des équipes plus petites communiquent mieux."],
 ["Garder une seule équipe et rallonger le Daily à une heure.",0,[0,-2,0],"Le Daily Scrum est limité à 15 minutes."],
 ["Créer un Product Backlog et une PO par sous-équipe.",0,[-2,0,0],"Un même produit garde un seul Product Backlog et un seul Product Owner."]],
 h:"Le Scrum Guide donne une taille typique d’équipe.",
 x:"Scrum Guide : une Scrum Team compte généralement 10 personnes ou moins. Si elle devient trop grande, elle se réorganise en plusieurs Scrum Teams cohésives, focalisées sur le même produit, avec le même Product Goal, Product Backlog et Product Owner.",src:"sg"},
/* M3 */
{m:"m3",who:"ava",t:"Combien de temps peut durer un Sprint ?",ch:[
 ["Une durée fixe d’un mois maximum.",1,null,""],
 ["Exactement deux semaines, obligatoirement.",0,null,"Deux semaines est courant, mais pas imposé."],
 ["Ça dépend : on le prolonge s’il reste du travail.",0,null,"Un Sprint ne se prolonge pas : le travail restant retourne au Product Backlog."],
 ["Trois mois, pour avoir le temps.",0,null,"Au-delà d’un mois, le risque et la complexité augmentent."]],
 h:"Le Sprint a une durée fixe et une limite haute.",
 x:"Scrum Guide : les Sprints sont des événements de durée fixe, d’un mois ou moins. Un nouveau Sprint commence dès la fin du précédent.",src:"sg"},
{m:"m3",who:"ines",t:"Notre Daily Scrum dure 45 minutes : on y débat des choix techniques en détail.",ch:[
 ["Le recentrer en 15 minutes sur l’avancement vers le Sprint Goal, puis poursuivre les débats techniques juste après avec les personnes concernées.",1,[1,2,1],"Le Daily reste court, les débats ont lieu avec les bonnes personnes."],
 ["C’est bien, plus on parle, mieux c’est.",0,[0,-2,0],"Le Daily est limité à 15 minutes."],
 ["Supprimer le Daily, il fait perdre du temps.",0,[-1,-1,-1],"Sans Daily, l’équipe inspecte moins souvent son avancement."]],
 h:"Le Daily Scrum a une durée fixe très courte.",
 x:"Scrum Guide : le Daily Scrum est un événement de 15 minutes pour les Developers. Il sert à inspecter l’avancement vers le Sprint Goal et à adapter le Sprint Backlog. Les discussions détaillées ont souvent lieu juste après.",src:"sg"},
{m:"m3",who:"lea",t:"Au Sprint Planning, que doit-on produire ensemble ?",ch:[
 ["Un Sprint Goal, les éléments du backlog sélectionnés et un plan pour les livrer.",1,null,""],
 ["Seulement la liste des tâches de chacun.",0,null,"Il manque le « pourquoi » : le Sprint Goal."],
 ["Le planning détaillé des six prochains mois.",0,null,"On planifie un seul Sprint à la fois."]],
 h:"Trois sujets : pourquoi, quoi, comment.",
 x:"Scrum Guide : le Sprint Planning traite trois sujets : pourquoi ce Sprint a de la valeur (le Sprint Goal), ce qui peut être terminé, et comment le travail sera réalisé. Ensemble, ils forment le Sprint Backlog.",src:"sg"},
{m:"m3",who:"lea",t:"Pour la Sprint Review, je pensais faire un diaporama de 10 minutes, sans inviter les parties prenantes.",ch:[
 ["En faire une séance de travail : montrer l’Increment réel aux parties prenantes, recueillir leurs retours et ajuster le Product Backlog.",1,[2,1,0],"Les retours arrivent tôt et orientent la suite."],
 ["Bonne idée, c’est plus rapide.",0,[-2,0,0],"Sans parties prenantes, impossible d’adapter le produit à leurs besoins."],
 ["Faire valider le Sprint par le sponsor, comme une recette.",0,[-1,-1,0],"La Review n’est pas une validation : c’est une inspection collaborative."]],
 h:"La Review est plus qu’une présentation.",
 x:"Scrum Guide : la Sprint Review sert à inspecter le résultat du Sprint et à décider des adaptations. L’équipe présente son travail aux parties prenantes clés ; c’est une séance de travail, à ne pas réduire à une présentation.",src:"sg"},
{m:"m3",who:"tom",t:"Tout s’est bien passé ce Sprint. On peut sauter la rétrospective, non ?",ch:[
 ["Non : même quand tout va bien, on cherche comment améliorer la qualité et l’efficacité, et on garde une action concrète.",1,[0,1,2],"L’amélioration continue ne s’arrête pas quand tout va bien."],
 ["Oui, on la fera quand il y aura un problème.",0,[0,-1,-1],"La rétrospective a lieu à chaque Sprint."],
 ["Oui, et on la remplace par une démo au client.",0,[0,-1,-1],"Ça, c’est la Sprint Review : un autre événement."]],
 h:"Quel est le but de la rétrospective ?",
 x:"Scrum Guide : la Sprint Retrospective sert à planifier des moyens d’augmenter la qualité et l’efficacité. Elle clôt le Sprint. Les améliorations les plus utiles peuvent être ajoutées au Sprint Backlog suivant.",src:"sg"},
{m:"m3",who:"karim",al:1,t:"Le marché a changé : l’objectif de ce Sprint n’a plus aucun intérêt. Qui peut annuler le Sprint ?",ch:[
 ["Seule la Product Owner.",1,null,""],
 ["Le sponsor.",0,null,"Il peut influencer la PO, mais seule elle a l’autorité d’annuler."],
 ["Le Scrum Master.",0,null,"Il n’a pas cette autorité."],
 ["Personne, un Sprint ne s’annule jamais.",0,null,"C’est possible si le Sprint Goal devient obsolète."]],
 h:"La personne redevable de la valeur.",
 x:"Scrum Guide : un Sprint peut être annulé si le Sprint Goal devient obsolète. Seul le Product Owner a l’autorité d’annuler le Sprint.",src:"sg"},
{m:"m3",who:"ava",type:"order",t:"Remets les événements d’un Sprint dans l’ordre chronologique.",items:["Sprint Planning","Daily Scrum","Sprint Review","Sprint Retrospective"],
 h:"La Rétrospective clôt le Sprint.",
 x:"Scrum Guide : le Sprint contient tous les autres événements. Il commence par le Sprint Planning, le Daily Scrum a lieu chaque jour, la Sprint Review inspecte le résultat, puis la Sprint Retrospective clôt le Sprint.",src:"sg"},
/* M4 */
{m:"m4",who:"ava",t:"Quel engagement est associé à l’Increment ?",ch:[
 ["La Definition of Done.",1,null,""],
 ["Le Sprint Goal.",0,null,"C’est l’engagement du Sprint Backlog."],
 ["Le Product Goal.",0,null,"C’est l’engagement du Product Backlog."],
 ["La vélocité.",0,null,"Ce n’est ni un artefact ni un engagement Scrum."]],
 h:"Chaque artefact a son engagement : Product Goal, Sprint Goal et…",
 x:"Scrum Guide : Product Backlog → Product Goal ; Sprint Backlog → Sprint Goal ; Increment → Definition of Done.",src:"sg"},
{m:"m4",who:"tom",t:"La fonction de partage est codée mais pas testée, alors que notre Definition of Done exige des tests. On la présente comme terminée à la Review ?",ch:[
 ["Non : elle ne fait pas partie de l’Increment et retourne au Product Backlog.",1,[1,0,2],"Ce qui est montré comme fini l’est vraiment."],
 ["Oui, on fera les tests plus tard.",0,[0,0,-2],"Un élément qui ne respecte pas la Definition of Done ne fait pas partie de l’Increment."],
 ["Oui, en allégeant la Definition of Done juste pour ce Sprint.",0,[0,-1,-2],"La qualité ne doit pas diminuer pendant le Sprint."]],
 h:"Que dit la Definition of Done ?",
 x:"Scrum Guide : si un élément ne respecte pas la Definition of Done, il ne peut être ni livré ni présenté à la Sprint Review. Il retourne au Product Backlog.",src:"sg"},
{m:"m4",who:"lea",t:"Un Increment est prêt dès mercredi. Doit-on attendre la Sprint Review pour le livrer aux utilisateurs ?",ch:[
 ["Non : on peut livrer un Increment avant la fin du Sprint.",1,null,""],
 ["Oui, il faut toujours attendre la Review.",0,null,"La Review n’est pas une porte de livraison."],
 ["Oui, et même attendre la fin du projet.",0,null,"Livrer tôt et souvent est au cœur de l’agilité."]],
 h:"La Review est-elle une étape obligatoire avant de livrer ?",
 x:"Scrum Guide : plusieurs Increments peuvent être créés pendant un Sprint et livrés avant sa fin. La Sprint Review ne doit jamais être vue comme une porte pour libérer de la valeur.",src:"sg"},
{m:"m4",who:"ines",t:"En plein Sprint, je découvre qu’il manque une tâche technique pour atteindre le Sprint Goal.",ch:[
 ["L’ajouter au Sprint Backlog : les Developers le mettent à jour au fil de ce qu’ils apprennent.",1,[1,1,1],"Le plan reste fidèle à la réalité."],
 ["Attendre le prochain Sprint Planning.",0,[-1,0,-1],"Le Sprint Goal serait menacé pour rien."],
 ["Demander l’autorisation au sponsor.",0,[0,-1,0],"Le Sprint Backlog appartient aux Developers."]],
 h:"À qui appartient le Sprint Backlog ?",
 x:"Scrum Guide : le Sprint Backlog est un plan fait par et pour les Developers. Il est visible et mis à jour tout au long du Sprint, à mesure qu’ils en apprennent plus.",src:"sg"},
{m:"m4",who:"ava",t:"Le raffinement du Product Backlog (découper, préciser, estimer les éléments), c’est…",ch:[
 ["Une activité continue, pas un événement Scrum.",1,null,""],
 ["Un sixième événement Scrum à durée fixe.",0,null,"Scrum compte 5 événements : Sprint, Planning, Daily, Review, Retrospective."],
 ["Une tâche réservée au Scrum Master.",0,null,"Les Developers dimensionnent les éléments, la PO les précise et les ordonne."],
 ["Une étape faite une seule fois au début du projet.",0,null,"Le backlog évolue en permanence."]],
 h:"Ce n’est pas dans la liste des 5 événements.",
 x:"Scrum Guide : le raffinement est une activité continue qui ajoute des détails aux éléments (description, ordre, taille). Les Developers sont responsables du dimensionnement.",src:"sg"},
{m:"m4",who:"karim",t:"Votre Scrum Board n’a pas été mis à jour depuis une semaine. Quel pilier de Scrum est le plus atteint ?",ch:[
 ["La transparence.",1,null,""],
 ["L’adaptation.",0,null,"Elle souffre ensuite, mais le premier pilier touché est la visibilité du travail."],
 ["Le courage.",0,null,"C’est une des 5 valeurs de Scrum, pas un pilier."],
 ["L’engagement.",0,null,"C’est aussi une valeur, pas un pilier."]],
 h:"Les 3 piliers : transparence, inspection, adaptation.",
 x:"Scrum Guide : l’empirisme repose sur 3 piliers, transparence, inspection et adaptation. Sans transparence, l’inspection devient trompeuse. Les 5 valeurs sont engagement, focus, ouverture, respect et courage.",src:"sg"},
/* M5 : pratiques complémentaires */
{m:"m5",cp:1,who:"lea",t:"Laquelle est une user story bien formulée ?",ch:[
 ["En tant qu’étudiant, je veux un quiz de 5 questions après chaque fiche afin de vérifier que j’ai compris.",1,null,""],
 ["Créer la table SQL des quiz.",0,null,"C’est une tâche technique : on ne voit ni l’utilisateur ni le bénéfice."],
 ["En tant qu’utilisateur, je veux que l’appli soit bien.",0,null,"Trop vague : ni testable, ni estimable."]],
 h:"Format : en tant que…, je veux…, afin de…",
 x:"Pratique complémentaire : une user story suit souvent le format « En tant que [rôle], je veux [action] afin de [bénéfice] ». Le Scrum Guide parle seulement d’éléments du Product Backlog, sans imposer ce format.",src:"aa"},
{m:"m5",cp:1,who:"tom",t:"Story suivante : « Gérer toute la plateforme de révision ». On l’estime à… 100 points ?",ch:[
 ["La découper en stories plus petites, chacune avec une valeur testable.",1,[1,1,1],"Des stories petites sont plus simples à estimer et à livrer."],
 ["Garder une seule grosse story pour aller plus vite.",0,[-1,0,-1],"Trop grosse : impossible à finir dans un Sprint."],
 ["La confier au plus rapide de l’équipe.",0,[-1,-1,0],"Ça ne règle pas le problème de taille."]],
 h:"Pense au critère INVEST.",
 x:"Pratique complémentaire : INVEST (Bill Wake) décrit une bonne story : Indépendante, Négociable, porteuse de Valeur, Estimable, Small (petite) et Testable.",src:"aa"},
{m:"m5",cp:1,who:"ines",t:"Planning Poker : Tom a montré 2 et moi 13 pour la même story. Que fait-on ?",ch:[
 ["Chacun explique son raisonnement, puis toute l’équipe revote.",1,[0,1,1],"L’écart révèle souvent un risque ou un malentendu."],
 ["On prend la moyenne : 7,5.",0,[0,0,-1],"On perd l’information la plus précieuse de l’écart."],
 ["On garde l’estimation de la personne la plus expérimentée.",0,[0,-1,0],"L’estimation est collective."]],
 h:"Le Planning Poker vise la discussion, pas le calcul.",
 x:"Pratique complémentaire : au Planning Poker, chacun révèle sa carte en même temps ; les estimations extrêmes s’expliquent, puis on revote jusqu’à converger.",src:"aa"},
{m:"m5",cp:1,who:"karim",t:"L’équipe A fait 40 points par Sprint, la vôtre 25. Vous êtes moins bons ?",ch:[
 ["Non : les story points sont une mesure relative propre à chaque équipe, on ne compare pas les vélocités entre équipes.",1,null,""],
 ["Oui, on doit viser 40 points au prochain Sprint.",0,null,"Gonfler les estimations pour faire du chiffre rend la vélocité inutile."],
 ["Oui, on va convertir les points en heures pour comparer.",0,null,"Les points mesurent l’effort relatif, pas des heures."]],
 h:"Un point d’une équipe vaut-il un point d’une autre ?",
 x:"Pratique complémentaire : les story points estiment l’effort relatif (complexité, incertitude). La vélocité sert à une équipe pour planifier, pas à comparer des équipes. Ce n’est pas un élément du Scrum Guide.",src:"aa"},
{m:"m5",cp:1,who:"lea",t:"Sans paiement en ligne, notre produit n’a aucun sens. En MoSCoW, cette fonctionnalité est…",ch:[
 ["Must have.",1,null,""],
 ["Should have.",0,null,"Important, mais le produit pourrait sortir sans."],
 ["Could have.",0,null,"Un bonus si on a le temps."],
 ["Won’t have (this time).",0,null,"Explicitement exclu pour cette fois."]],
 h:"Indispensable, sans négociation possible.",
 x:"Pratique complémentaire (DSDM) : MoSCoW classe les besoins en Must have (indispensable), Should have (important), Could have (souhaitable) et Won’t have this time (pas cette fois).",src:"ds"},
{m:"m5",cp:1,who:"ines",t:"Notre colonne « En cours » est limitée à 3 cartes et elle est pleine. Je viens de finir ma tâche. Que faire ?",ch:[
 ["Aider à terminer ou débloquer une carte en cours avant d’en commencer une nouvelle.",1,[1,1,1],"Arrêter de commencer, commencer à finir."],
 ["Commencer une nouvelle carte quand même.",0,[-1,0,-1],"Dépasser la limite crée du travail commencé jamais fini."],
 ["Augmenter la limite à 10.",0,[-1,-1,0],"La limite perd tout son sens."]],
 h:"Le Kanban limite le travail en cours (WIP).",
 x:"Kanban Guide : limiter le travail en cours (WIP) améliore le flux. On mesure notamment le WIP, le débit, l’âge des éléments et le temps de cycle.",src:"ka"},
{m:"m5",cp:1,who:"ava",t:"Après trois semaines, l’équipe se dispute souvent sur les choix et les rôles. Selon Tuckman, elle est en phase…",ch:[
 ["Storming.",1,null,""],
 ["Forming.",0,null,"C’est la phase de découverte, plutôt polie."],
 ["Norming.",0,null,"Les règles sont acceptées, les tensions baissent."],
 ["Performing.",0,null,"L’équipe est autonome et efficace."]],
 h:"La deuxième phase, celle des tensions.",
 x:"Modèle de Tuckman (1965) : forming, storming, norming, performing. Le storming est normal ; le Scrum Master aide l’équipe à le traverser.",src:"tu"},
/* M6 : imprévus */
{m:"m6",al:1,who:"karim",t:"Imprévu ! En plein Sprint, je veux un classement des joueurs. Ajoutez-le tout de suite au Sprint.",ch:[
 ["L’adresser à Léa, la PO : elle l’ajoute au Product Backlog et l’ordonne, sans mettre en danger le Sprint Goal.",1,[1,1,1],"Le changement est accueilli, le Sprint reste maîtrisé."],
 ["Les Developers l’ajoutent tout de suite au Sprint en cours.",0,[-1,-1,-1],"Un changement non négocié met en danger le Sprint Goal."],
 ["Refuser : le client n’a pas son mot à dire.",0,[-2,0,0],"Le changement est bienvenu, mais il passe par la PO et le Product Backlog."]],
 h:"Pendant le Sprint, rien ne doit menacer le Sprint Goal.",
 x:"Scrum Guide : pendant le Sprint, aucun changement ne doit mettre en danger le Sprint Goal ; le périmètre peut être clarifié et renégocié avec le Product Owner. Principe agile : accueillir les changements de besoins.",src:"sg"},
{m:"m6",al:1,who:"tom",t:"Au Daily, je signale que je suis bloqué depuis deux jours : pas d’accès au serveur de test.",ch:[
 ["Le Scrum Master aide à lever l’obstacle tout de suite.",1,[1,2,0],"L’obstacle est traité dès qu’il apparaît."],
 ["On en parlera à la rétrospective.",0,[-1,-1,0],"Trop tard : l’obstacle se traite tout de suite."],
 ["Tom se débrouille seul.",0,[-1,-2,0],"Le blocage d’un membre est celui de toute l’équipe."]],
 h:"Un rôle sert l’équipe en faisant tomber les obstacles.",
 x:"Scrum Guide : le Scrum Master sert la Scrum Team en faisant lever les obstacles à son avancement.",src:"sg"},
{m:"m6",al:1,who:"lea",t:"Mi-Sprint : on ne finira pas tous les éléments prévus, mais le Sprint Goal reste atteignable.",ch:[
 ["Renégocier le périmètre avec la PO en gardant le Sprint Goal.",1,[1,1,1],"L’objectif est tenu, la qualité aussi."],
 ["Baisser la qualité pour tout finir.",0,[0,-1,-2],"La qualité ne doit pas diminuer pendant le Sprint."],
 ["Prolonger le Sprint d’une semaine.",0,[-1,-1,0],"La durée d’un Sprint est fixe."]],
 h:"Le Sprint Goal est fixe, le détail du périmètre peut bouger.",
 x:"Scrum Guide : pendant le Sprint, la qualité ne diminue pas, et le périmètre peut être clarifié et renégocié avec le Product Owner à mesure que l’on apprend.",src:"sg"},
{m:"m6",al:1,who:"karim",t:"Le dépôt final approche : sautez les tests, on verra après.",ch:[
 ["Garder la Definition of Done : on livre moins de fonctionnalités, mais elles marchent.",1,[1,1,2],"Ce qui est livré est fiable."],
 ["Supprimer tous les tests.",0,[-1,0,-2],"Les bugs arriveront chez les utilisateurs."],
 ["Garder les tests, mais ne pas corriger les bugs trouvés.",0,[-1,-1,-1],"Tester sans corriger ne sert à rien."]],
 h:"L’engagement de l’Increment.",
 x:"Scrum Guide : la Definition of Done garantit la qualité de l’Increment. Principe agile : une attention continue à l’excellence technique et à une bonne conception renforce l’agilité.",src:"sg"},
{m:"m6",who:"ines",t:"Les testeurs d’une autre équipe ne comprennent pas nos messages d’erreur. Que fait-on de ce retour ?",ch:[
 ["La PO l’ajoute au Product Backlog, l’ordonne, et on le traite dans un prochain Increment.",1,[2,1,1],"Inspection, puis adaptation."],
 ["On l’ignore : nous, on comprend.",0,[-2,0,-1],"Le produit est fait pour ses utilisateurs, pas pour l’équipe."],
 ["On refait toute l’appli à zéro.",0,[-1,-2,0],"Disproportionné : on adapte par petits pas."]],
 h:"Les retours des utilisateurs alimentent un artefact.",
 x:"Scrum Guide : les retours des parties prenantes permettent d’ajuster le Product Backlog. C’est l’empirisme : inspecter, puis adapter.",src:"sg"},
{m:"m6",who:"tom",t:"Rétro : on a listé 8 idées d’amélioration. On les applique toutes au prochain Sprint ?",ch:[
 ["Choisir les une ou deux plus utiles et les ajouter au Sprint Backlog suivant.",1,[0,1,2],"Peu de changements à la fois, mesurables."],
 ["Toutes, d’un coup.",0,[0,-1,-1],"Trop de changements à la fois : impossible de savoir ce qui a marché."],
 ["Aucune : les noter suffit.",0,[0,-1,-1],"Une rétro sans action ne change rien."]],
 h:"Mieux vaut peu d’actions, mais réellement appliquées.",
 x:"Scrum Guide : la Scrum Team identifie les changements les plus utiles ; les plus impactants sont traités au plus vite et peuvent être ajoutés au Sprint Backlog du Sprint suivant.",src:"sg"}
];

/* ---------- Titres courts des tickets 1 à 36 ---------- */
const K=["Le sponsor exige 80 pages de specs","Retrouver une valeur du Manifeste","Travailler la nuit avant la démo ?","Coder un admin « au cas où »","Mesurer l’avancement",
"Qui ordonne le Product Backlog ?","Le Scrum Master doit-il assigner ?","Trois Product Owners ?","Qui crée le plan du Sprint ?","Une équipe de 15 personnes",
"Durée d’un Sprint","Un Daily de 45 minutes","Résultat du Sprint Planning","Une Review en diaporama","Sauter la rétrospective ?","Annuler un Sprint","Ordonner les événements",
"Engagement de l’Increment","Fonction non testée à la Review","Livrer avant la Review ?","Tâche manquante en plein Sprint","Le raffinement du backlog","Board pas à jour",
"Bien rédiger une user story","Une story à 100 points","Écart au Planning Poker","Comparer les vélocités","Prioriser le paiement (MoSCoW)","Colonne WIP pleine","Disputes dans l’équipe",
"Nouvelle demande en plein Sprint","Bloqué depuis deux jours","Tout ne sera pas fini","Sauter les tests ?","Messages d’erreur incompris","8 idées en rétro"];

/* ---------- Tickets ajoutés en V3 ---------- */
Q.push(
{m:"m1",who:"karim",k:"Un changement tardif",t:"À deux Sprints de la fin, les utilisateurs demandent de pouvoir réviser hors connexion. Que fait l’équipe ?",ch:[
 ["Accueillir la demande : la PO l’ajoute au Product Backlog et l’ordonne selon sa valeur.",1,[2,1,0],"Le produit suit le besoin réel des utilisateurs."],
 ["Refuser : le périmètre a été fixé au début du projet.",0,[-2,0,0],"L’agilité accueille le changement, même tard."],
 ["L’ajouter en douce au Sprint en cours.",0,[-1,-1,-1],"Sans passer par la PO, la demande met en danger le Sprint Goal."]],
 h:"Un principe agile parle des changements de besoins, même tardifs.",
 x:"Principe agile : accueillez positivement les changements de besoins, même tard dans le projet. Les processus agiles exploitent le changement pour donner un avantage compétitif au client. La demande passe par le Product Backlog.",src:"pr"},
{m:"m2",who:"ava",k:"Au service de qui est le SM ?",t:"Au service de qui le Scrum Master travaille-t-il ?",ch:[
 ["De la Scrum Team, du Product Owner et de l’organisation.",1,null,""],
 ["Uniquement des Developers.",0,null,"Il aide aussi le Product Owner et l’organisation."],
 ["Du sponsor, à qui il rend compte de l’avancement.",0,null,"Ce n’est pas un rôle de reporting."],
 ["Du chef de projet.",0,null,"Il n’y a pas de chef de projet dans Scrum."]],
 h:"Le Scrum Guide décrit trois groupes servis par le Scrum Master.",
 x:"Scrum Guide : le Scrum Master sert la Scrum Team, le Product Owner et l’organisation. Il est redevable de l’efficacité de la Scrum Team.",src:"sg"},
{m:"m2",who:"ines",k:"Qui crée la Definition of Done ?",t:"Notre école n’impose aucune Definition of Done. Qui doit la créer ?",ch:[
 ["La Scrum Team.",1,null,""],
 ["Le sponsor.",0,null,"Il n’en est pas redevable."],
 ["Le Scrum Master seul.",0,null,"Il peut faciliter, mais c’est l’affaire de toute la Scrum Team."],
 ["Personne, elle est facultative.",0,null,"Sans Definition of Done, impossible de savoir si un Increment est terminé."]],
 h:"Si l’organisation n’en fournit pas, quelqu’un doit la créer.",
 x:"Scrum Guide : si la Definition of Done fait partie des standards de l’organisation, toutes les Scrum Teams la suivent au minimum. Sinon, la Scrum Team doit créer une Definition of Done adaptée au produit.",src:"sg"},
{m:"m3",who:"tom",k:"Qui participe au Daily ?",t:"Qui participe au Daily Scrum ?",ch:[
 ["Les Developers ; la PO et le Scrum Master y participent s’ils travaillent eux-mêmes sur des éléments du Sprint Backlog.",1,null,""],
 ["Toute l’entreprise, pour être transparent.",0,null,"Le Daily est un événement des Developers."],
 ["Seulement le Scrum Master et la PO.",0,null,"C’est l’inverse : c’est le moment des Developers."]],
 h:"Le Daily est conçu pour un groupe précis.",
 x:"Scrum Guide : le Daily Scrum est un événement de 15 minutes pour les Developers. Si le Product Owner ou le Scrum Master travaillent activement sur des éléments du Sprint Backlog, ils y participent en tant que Developers.",src:"sg"},
{m:"m3",who:"lea",k:"Durée maximale du Planning",t:"Pour un Sprint d’un mois, quelle est la durée maximale du Sprint Planning ?",ch:[
 ["8 heures.",1,null,""],
 ["4 heures.",0,null,"C’est le maximum de la Sprint Review pour un Sprint d’un mois."],
 ["3 heures.",0,null,"C’est le maximum de la Sprint Retrospective pour un Sprint d’un mois."],
 ["15 minutes.",0,null,"C’est la durée du Daily Scrum."]],
 h:"C’est l’événement le plus long, après le Sprint lui-même.",
 x:"Scrum Guide : pour un Sprint d’un mois, le Sprint Planning dure au maximum 8 heures, la Sprint Review 4 heures et la Sprint Retrospective 3 heures. Pour des Sprints plus courts, ces événements sont généralement plus courts.",src:"sg"},
{m:"m4",who:"lea",k:"Qui définit le Sprint Goal ?",t:"Au Sprint Planning, qui définit le Sprint Goal ?",ch:[
 ["Toute la Scrum Team, ensemble.",1,null,""],
 ["La Product Owner seule.",0,null,"Elle propose comment augmenter la valeur, mais le Sprint Goal est défini collectivement."],
 ["Le Scrum Master.",0,null,"Il facilite, il ne décide pas de l’objectif."],
 ["Le sponsor, avant le Planning.",0,null,"Le Sprint Goal se définit pendant le Sprint Planning."]],
 h:"C’est un travail collaboratif.",
 x:"Scrum Guide : le Product Owner propose comment le produit pourrait gagner en valeur, puis toute la Scrum Team collabore pour définir un Sprint Goal. Il est finalisé avant la fin du Sprint Planning.",src:"sg"},
{m:"m4",who:"karim",k:"Qu’est-ce que le Product Goal ?",t:"Qu’est-ce que le Product Goal ?",ch:[
 ["L’objectif à long terme du produit. La Scrum Team en atteint (ou abandonne) un avant de passer au suivant.",1,null,""],
 ["L’objectif du Sprint en cours.",0,null,"Ça, c’est le Sprint Goal."],
 ["La liste des fonctionnalités à livrer.",0,null,"C’est plutôt le contenu du Product Backlog."],
 ["Le chiffre d’affaires visé par le sponsor.",0,null,"Ce n’est pas un élément de Scrum."]],
 h:"C’est l’engagement du Product Backlog.",
 x:"Scrum Guide : le Product Goal décrit un état futur du produit. Il est dans le Product Backlog. La Scrum Team doit atteindre ou abandonner un objectif avant de passer au suivant.",src:"sg"},
{m:"m5",cp:1,who:"ines",k:"Le temps de cycle (Kanban)",t:"En Kanban, que mesure le temps de cycle (cycle time) ?",ch:[
 ["Le temps écoulé entre le début et la fin d’un élément de travail.",1,null,""],
 ["Le nombre d’éléments terminés par semaine.",0,null,"Ça, c’est le débit (throughput)."],
 ["Le nombre d’éléments en cours.",0,null,"Ça, c’est le WIP."],
 ["La durée d’un Sprint.",0,null,"Kanban ne repose pas sur des Sprints."]],
 h:"Du début à la fin d’un élément.",
 x:"Kanban Guide : quatre mesures clés du flux sont le WIP, le débit (throughput), l’âge des éléments (work item age) et le temps de cycle, c’est-à-dire le temps écoulé entre le début et la fin d’un élément.",src:"ka"},
{m:"m5",cp:1,who:"ava",k:"À quoi sert un Niko-Niko ?",t:"Un calendrier Niko-Niko sert à…",ch:[
 ["Suivre l’humeur de l’équipe jour après jour.",1,null,""],
 ["Estimer les user stories.",0,null,"Ça, c’est le Planning Poker."],
 ["Prioriser le backlog.",0,null,"Ça, c’est par exemple MoSCoW."],
 ["Calculer la vélocité.",0,null,"Aucun rapport avec l’humeur."]],
 h:"Pense aux smileys sur un calendrier.",
 x:"Pratique complémentaire : chaque membre de l’équipe note son humeur du jour sur un calendrier. Les tendances aident à repérer un problème de moral et à en parler en rétrospective.",src:"aa"},
{m:"m6",al:1,who:"tom",k:"Absence imprévue",t:"Imprévu ! Inès est absente toute la semaine. Le Sprint Goal est menacé.",ch:[
 ["Les Developers adaptent leur plan et revoient le périmètre avec la PO pour préserver le Sprint Goal.",1,[1,1,1],"L’équipe s’adapte et reste transparente."],
 ["Faire comme si de rien n’était.",0,[-1,-1,-1],"Le problème éclatera à la Review."],
 ["Embaucher un remplaçant en urgence pour 5 jours.",0,[-1,0,-1],"Une personne qui ne connaît pas le produit ralentit souvent l’équipe."]],
 h:"Inspecter, puis adapter le Sprint Backlog.",
 x:"Scrum Guide : le Daily Scrum sert à inspecter l’avancement vers le Sprint Goal et à adapter le Sprint Backlog. Le périmètre peut être renégocié avec le Product Owner sans mettre en danger le Sprint Goal.",src:"sg"},
{m:"m6",al:1,who:"karim",k:"Le sponsor veut contrôler le Daily",t:"Imprévu ! Je veux assister à chaque Daily pour contrôler ce que fait chacun.",ch:[
 ["Lui expliquer que le Daily sert aux Developers à s’organiser ; il voit l’avancement sur le board et à la Sprint Review.",1,[1,2,0],"L’équipe garde son espace d’auto-organisation."],
 ["Accepter et faire un compte rendu individuel à chaque Daily.",0,[0,-2,0],"Le Daily devient un reporting : l’équipe ne s’organise plus."],
 ["Organiser un second Daily rien que pour lui.",0,[0,-1,0],"Ça ajoute une réunion sans valeur."]],
 h:"Le Daily n’est pas un reporting.",
 x:"Scrum Guide : le Daily Scrum est un événement pour les Developers, centré sur le Sprint Goal. La transparence passe par les artefacts (board, Sprint Backlog) et par la Sprint Review avec les parties prenantes.",src:"sg"}
);

/* ---------- Cours (une fiche par epic) ---------- */
const COURS={
 m1:{intro:"L’agilité, c’est avancer par petites étapes, montrer du concret tôt et s’adapter aux retours.",pts:[
  "Le Manifeste Agile (2001) compte 4 valeurs et 12 principes.",
  "Les 4 valeurs : les individus et leurs interactions, des logiciels opérationnels, la collaboration avec les clients, l’adaptation au changement, plus que les processus et outils, la documentation exhaustive, la négociation contractuelle et le suivi d’un plan.",
  "« Plus que » ne veut pas dire « à la place de » : les éléments de droite gardent de la valeur.",
  "Livrer souvent, du concret : un logiciel opérationnel est la principale mesure d’avancement.",
  "Un rythme soutenable, la simplicité (minimiser le travail inutile) et l’amélioration régulière font partie des 12 principes."],
  piege:"Croire qu’en agile on n’écrit aucune documentation, ou qu’on ne planifie jamais.",
  fil:"StudyBuddy montre une première version du quiz aux étudiants après deux semaines, au lieu d’écrire 80 pages de specs.",src:["mf","pr"]},
 m2:{intro:"Une Scrum Team, c’est un Product Owner, un Scrum Master et des Developers, sans sous-équipe ni hiérarchie.",pts:[
  "Product Owner : une seule personne, redevable de la valeur du produit et du Product Backlog (dont son ordre). Seule à pouvoir annuler un Sprint.",
  "Scrum Master : leader au service de la Scrum Team, du Product Owner et de l’organisation. Il fait lever les obstacles et accompagne l’auto-gestion.",
  "Developers : créent le plan du Sprint (Sprint Backlog), respectent la Definition of Done et dimensionnent le travail.",
  "L’équipe s’auto-gère : elle décide qui fait quoi, quand et comment.",
  "Une Scrum Team compte généralement 10 personnes ou moins."],
  piege:"Prendre le Scrum Master pour un chef de projet qui assigne les tâches.",
  fil:"Chez StudyBuddy, Léa (PO) ordonne le backlog, Inès et Tom (Developers) se répartissent eux-mêmes le travail.",src:["sg"]},
 m3:{intro:"Le Sprint est le conteneur de tous les événements. Chaque événement est une occasion d’inspecter et d’adapter.",pts:[
  "Sprint : durée fixe d’un mois maximum. Il ne se prolonge pas.",
  "Sprint Planning (8 h max pour un Sprint d’un mois) : pourquoi (Sprint Goal), quoi, comment.",
  "Daily Scrum : 15 minutes, pour les Developers, pour inspecter l’avancement vers le Sprint Goal.",
  "Sprint Review (4 h max) : séance de travail avec les parties prenantes pour inspecter l’Increment et adapter le Product Backlog.",
  "Sprint Retrospective (3 h max) : planifier des améliorations de qualité et d’efficacité. Elle clôt le Sprint."],
  piege:"Transformer le Daily en compte rendu pour un manager, ou la Review en simple diaporama.",
  fil:"Le Daily de StudyBuddy dure 15 minutes devant le board ; les débats techniques se font juste après.",src:["sg"]},
 m4:{intro:"Trois artefacts, chacun avec son engagement, pour rendre le travail transparent.",pts:[
  "Product Backlog → engagement : Product Goal (objectif à long terme du produit).",
  "Sprint Backlog → engagement : Sprint Goal (défini ensemble par toute la Scrum Team).",
  "Increment → engagement : Definition of Done. Ce qui ne la respecte pas retourne au Product Backlog.",
  "Plusieurs Increments peuvent être livrés pendant un Sprint : la Review n’est pas une porte de livraison.",
  "Le raffinement du backlog est une activité continue, pas un événement. Les 3 piliers : transparence, inspection, adaptation."],
  piege:"Présenter une fonctionnalité « presque finie » à la Review, ou confondre Sprint Goal et Product Goal.",
  fil:"La fonction de partage de StudyBuddy n’est pas testée : elle ne fait pas partie de l’Increment et retourne au backlog.",src:["sg"]},
 m5:{intro:"Ces pratiques ne sont pas dans le Scrum Guide, mais beaucoup d’équipes Scrum les utilisent.",pts:[
  "User story : « En tant que [rôle], je veux [action] afin de [bénéfice] ». Une bonne story respecte INVEST.",
  "Estimation relative : story points et Planning Poker (vote simultané, on discute les écarts puis on revote).",
  "Vélocité : outil de planification propre à une équipe. On ne compare pas deux équipes.",
  "MoSCoW : Must, Should, Could, Won’t have this time.",
  "Kanban : visualiser le flux, limiter le travail en cours (WIP), mesurer le temps de cycle. Tuckman : forming, storming, norming, performing."],
  piege:"Présenter les story points, la vélocité ou les user stories comme des obligations du Scrum Guide.",
  fil:"L’équipe StudyBuddy limite sa colonne « En cours » à 3 cartes et finit avant de commencer.",src:["aa","ka","ds","tu"]},
 m6:{intro:"Un Sprint ne se passe jamais comme prévu. Scrum donne un cadre pour s’adapter sans tout casser.",pts:[
  "Pendant le Sprint, aucun changement ne doit mettre en danger le Sprint Goal.",
  "Une nouvelle demande passe par le Product Owner et le Product Backlog.",
  "La qualité ne diminue pas : la Definition of Done ne se négocie pas sous la pression.",
  "Le périmètre peut être clarifié et renégocié avec le Product Owner.",
  "Un obstacle se traite tout de suite, avec l’aide du Scrum Master."],
  piege:"Prolonger le Sprint ou sauter les tests pour « tout finir ».",
  fil:"Quand le sponsor de StudyBuddy exige un classement des joueurs en plein Sprint, Léa l’ajoute au backlog pour un prochain Sprint.",src:["sg","pr"]}
};

/* ---------- Atelier tri : Scrum Guide ou pratique complémentaire ? ---------- */
const TRI=[
 ["Product Owner",1,"Une des trois responsabilités de la Scrum Team."],
 ["Scrum Master",1,"Une des trois responsabilités de la Scrum Team."],
 ["Developers",1,"Une des trois responsabilités de la Scrum Team."],
 ["Sprint",1,"Le conteneur de tous les événements Scrum."],
 ["Sprint Planning",1,"Événement qui lance le Sprint."],
 ["Daily Scrum",1,"Événement quotidien de 15 minutes."],
 ["Sprint Review",1,"Événement d’inspection de l’Increment."],
 ["Sprint Retrospective",1,"Événement qui clôt le Sprint."],
 ["Product Backlog",1,"Artefact, engagement : Product Goal."],
 ["Sprint Backlog",1,"Artefact, engagement : Sprint Goal."],
 ["Increment",1,"Artefact, engagement : Definition of Done."],
 ["Product Goal",1,"Engagement du Product Backlog."],
 ["Sprint Goal",1,"Engagement du Sprint Backlog."],
 ["Definition of Done",1,"Engagement de l’Increment."],
 ["Raffinement du Product Backlog",1,"Le Scrum Guide le décrit comme une activité continue."],
 ["Transparence, inspection, adaptation",1,"Les trois piliers de l’empirisme Scrum."],
 ["Valeur « Courage »",1,"Une des 5 valeurs Scrum avec engagement, focus, ouverture et respect."],
 ["User story",0,"Format popularisé par l’Extreme Programming ; le Scrum Guide parle d’éléments du Product Backlog."],
 ["Story points",0,"Unité d’estimation relative, absente du Scrum Guide."],
 ["Planning Poker",0,"Technique d’estimation collective, absente du Scrum Guide."],
 ["Vélocité",0,"Mesure de planification d’équipe, absente du Scrum Guide."],
 ["Burndown chart",0,"Graphique utile, mais le Scrum Guide n’impose aucun outil de suivi."],
 ["MoSCoW",0,"Méthode de priorisation issue de DSDM."],
 ["Critères INVEST",0,"Grille de qualité des user stories (Bill Wake)."],
 ["Limite de WIP",0,"Pratique centrale de Kanban."],
 ["Definition of Ready",0,"Pratique d’équipe ; le Scrum Guide ne la mentionne pas."],
 ["Calendrier Niko-Niko",0,"Pratique de suivi de l’humeur d’équipe."],
 ["Modèle de Tuckman",0,"Modèle de psychologie des groupes (1965)."],
 ["Sprint 0",0,"N’existe pas dans le Scrum Guide : chaque Sprint doit produire un Increment."],
 ["Les 3 questions du Daily",0,"Supprimées du Scrum Guide en 2020 : l’équipe choisit son format."]
];

/* ---------- Enquêtes ---------- */
const NA="Rien d’anormal : c’est conforme";
const CASES=[
 {id:"c1",t:"Le Sprint 5 de StudyBuddy",lv:"Niveau 1",pitch:"Le Sprint 5 devait livrer le mode révision. À la Review, rien n’était présentable et Tom veut changer d’équipe.",
  pieces:[
   {t:"Messages de l’équipe",lines:[
    {w:"Karim (sponsor), 9 h 02",x:"Léa, j’ajoute trois fonctionnalités au Sprint en cours, elles passent avant tout.",o:["Changement imposé qui met en danger le Sprint Goal","Le sponsor doit être exclu du projet","Les fonctionnalités doivent être estimées en heures",NA],a:0,e:"Pendant le Sprint, aucun changement ne doit mettre en danger le Sprint Goal. Une nouvelle demande passe par la PO et le Product Backlog.",s:"sg"},
    {w:"Inès, 10 h 15",x:"J’ai fini les tests du quiz, ils passent tous. Je déplace la carte dans Terminé.",o:["Seul le Scrum Master peut déplacer une carte","La Definition of Done n’est pas respectée","Il fallait attendre la Review pour terminer",NA],a:3,e:"Conforme : le travail respecte la Definition of Done et le board reste transparent.",s:"sg"},
    {w:"Tom, 11 h 30",x:"Pas grave si les tests échouent, on dira que c’est fini à la Review.",o:["Non-respect de la Definition of Done","La Review doit être annulée","Les tests sont une pratique facultative",NA],a:0,e:"Un élément qui ne respecte pas la Definition of Done ne fait pas partie de l’Increment et ne peut pas être présenté à la Review.",s:"sg"},
    {w:"Léa (PO), 14 h 00",x:"J’ai réordonné le Product Backlog après l’appel avec trois utilisateurs.",o:["La PO n’a pas le droit de modifier le backlog","Il fallait un vote de l’équipe","Le backlog ne change jamais pendant un Sprint",NA],a:3,e:"Conforme : la PO est redevable de l’ordre du Product Backlog, qui évolue avec les retours.",s:"sg"}]},
   {t:"Compte rendu du Daily (jour 4)",lines:[
    {w:"Durée",x:"50 minutes : chacun a présenté son avancement au Scrum Master, un par un.",o:["Daily trop long et transformé en reporting","Le Daily doit durer 30 minutes","Le Scrum Master doit animer seul chaque Daily",NA],a:0,e:"Le Daily Scrum dure 15 minutes et sert aux Developers à inspecter l’avancement vers le Sprint Goal, pas à rendre des comptes.",s:"sg"},
    {w:"Décision",x:"Les Developers ont ajusté leur plan pour se concentrer sur le Sprint Goal.",o:["Seule la PO peut changer le plan","Le plan est figé au Sprint Planning","Il fallait l’accord du sponsor",NA],a:3,e:"Conforme : les Developers adaptent le Sprint Backlog au fil de ce qu’ils apprennent.",s:"sg"},
    {w:"Organisation",x:"Le Scrum Master a assigné les tâches de la journée à chaque développeur.",o:["Atteinte à l’auto-gestion de l’équipe","Les tâches doivent être assignées par la PO","Il fallait utiliser le Planning Poker",NA],a:0,e:"La Scrum Team s’auto-gère : elle décide en interne qui fait quoi. Le Scrum Master n’assigne pas le travail.",s:"sg"}]},
   {t:"Board du Sprint",lines:[
    {w:"Colonne En cours",x:"9 cartes en cours pour 4 Developers.",o:["Trop de travail en cours : le flux est bloqué","Il faut une colonne par développeur","Les cartes doivent être en story points",NA],a:0,e:"Pratique complémentaire (Kanban) : limiter le travail en cours aide à finir avant de commencer.",s:"ka"},
    {w:"En-tête",x:"Sprint Goal affiché : « Un étudiant peut réviser une fiche puis faire un quiz ».",o:["Un Sprint Goal doit lister toutes les tâches","Le Sprint Goal est réservé à la PO","Il ne faut pas afficher le Sprint Goal",NA],a:3,e:"Conforme : un Sprint Goal clair et visible guide l’équipe.",s:"sg"}]},
   {t:"Planning et rétrospective",lines:[
    {w:"Calendrier",x:"Sprint prolongé de 4 jours pour finir les fonctionnalités.",o:["Un Sprint a une durée fixe","Il fallait prolonger de 2 jours seulement","Seul le sponsor peut prolonger",NA],a:0,e:"Les Sprints ont une durée fixe d’un mois maximum. Le travail non terminé retourne au Product Backlog.",s:"sg"},
    {w:"Rétrospective",x:"Rétrospective annulée : « on n’a pas le temps ».",o:["Plus d’amélioration continue","La rétro est facultative si tout va mal","Il fallait la remplacer par une démo",NA],a:0,e:"La Sprint Retrospective clôt chaque Sprint : c’est là que l’équipe planifie ses améliorations.",s:"sg"},
    {w:"Paramètres",x:"Durée des Sprints : 2 semaines.",o:["Un Sprint dure obligatoirement un mois","Un Sprint dure obligatoirement une semaine","Il ne faut pas fixer de durée",NA],a:3,e:"Conforme : un Sprint dure un mois ou moins.",s:"sg"}]}
  ]},
 {id:"c2",t:"Le projet Cantina",lv:"Niveau 2",pitch:"Cantina, une appli de commande pour la cafétéria, accumule les retards. Tout le monde dit « faire du Scrum ».",
  pieces:[
   {t:"Messages de la direction",lines:[
    {w:"Directeur, lundi",x:"Je serai Product Owner avec Julie et Marc : on décidera à trois.",o:["Le Product Owner est une seule personne","Il faut au moins cinq Product Owners","Le directeur ne peut pas parler à l’équipe",NA],a:0,e:"Le Product Owner est une personne, pas un comité.",s:"sg"},
    {w:"Julie, lundi",x:"Le Product Backlog est visible par toute l’équipe dans notre outil.",o:["Le backlog doit rester confidentiel","Seul le Scrum Master doit le voir","Le backlog doit être imprimé",NA],a:3,e:"Conforme : la transparence des artefacts est un pilier de Scrum.",s:"sg"},
    {w:"Marc, mardi",x:"On ne montrera l’appli aux étudiants qu’à la fin du projet, dans six mois.",o:["Pas de livraison fréquente ni de retours utilisateurs","Il faut attendre un an","Les étudiants ne sont pas des parties prenantes",NA],a:0,e:"Principe agile : livrer fréquemment un logiciel opérationnel. La Sprint Review permet de recueillir des retours à chaque Sprint.",s:"pr"}]},
   {t:"Notes du Sprint Planning",lines:[
    {w:"Objectif",x:"Pas de Sprint Goal : on prend les 25 éléments du haut du backlog.",o:["Sprint sans Sprint Goal","Il faut prendre 30 éléments","Le backlog doit être trié par ordre alphabétique",NA],a:0,e:"Le Sprint Planning définit un Sprint Goal : il donne un sens et de la souplesse au Sprint.",s:"sg"},
    {w:"Estimation",x:"Les Developers ont estimé les éléments en story points.",o:["Les story points sont interdits en Scrum","Seule la PO peut estimer","Il faut estimer en jours-homme",NA],a:3,e:"Conforme : les story points sont une pratique complémentaire compatible avec Scrum, et les Developers dimensionnent le travail.",s:"aa"},
    {w:"Charge",x:"Le directeur a fixé seul la quantité de travail du Sprint.",o:["Ce sont les Developers qui choisissent ce qu’ils peuvent réaliser","La quantité doit être fixée par le Scrum Master","Il faut doubler la charge pour motiver",NA],a:0,e:"Au Sprint Planning, les Developers sélectionnent avec la PO les éléments qu’ils pensent pouvoir réaliser.",s:"sg"}]},
   {t:"Review et rétrospective",lines:[
    {w:"Review",x:"Démo de l’Increment à des étudiants ; leurs retours sont ajoutés au Product Backlog.",o:["Les retours doivent être ignorés","La Review est réservée à l’équipe","La démo doit être un diaporama",NA],a:3,e:"Conforme : la Review est une séance de travail qui permet d’adapter le Product Backlog.",s:"sg"},
    {w:"Rétrospective",x:"L’action « mieux communiquer » est reportée depuis cinq Sprints, sans suite.",o:["Les améliorations ne sont jamais mises en œuvre","Il faut supprimer la rétrospective","Il faut ajouter dix actions",NA],a:0,e:"La rétrospective doit produire des améliorations concrètes ; les plus utiles peuvent entrer dans le Sprint Backlog suivant.",s:"sg"},
    {w:"Équipe",x:"Une seule Scrum Team de 14 personnes.",o:["Équipe trop grande","Une équipe doit compter 3 personnes exactement","Il faut deux Scrum Masters",NA],a:0,e:"Une Scrum Team compte généralement 10 personnes ou moins ; au-delà, on la divise en plusieurs Scrum Teams sur le même produit.",s:"sg"},
    {w:"Humeur",x:"L’équipe remplit un calendrier Niko-Niko chaque jour.",o:["Pratique interdite en Scrum","Seul le manager peut voir l’humeur","Il faut le remplir une fois par mois",NA],a:3,e:"Conforme : pratique complémentaire utile pour suivre le moral de l’équipe.",s:"aa"}]}
  ]}
];

/* ---------- Profils ---------- */
const ROLES=[
 {id:"etu",n:"Étudiant·e",d:"Je découvre Scrum",focus:"m1"},
 {id:"po",n:"Product Owner",d:"Je maximise la valeur",focus:"m4"},
 {id:"sm",n:"Scrum Master",d:"J’accompagne l’équipe",focus:"m2"},
 {id:"dev",n:"Developer",d:"Je construis et je teste",focus:"m3"},
 {id:"cur",n:"Curieux·se",d:"J’explore à mon rythme",focus:"m5"}
];
