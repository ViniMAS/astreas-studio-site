// Ignite — « Une pause qui t'oriente vers ton objectif » : objectif + besoin → le petit pas,
// comme l'écran de pause de l'app (accroche du besoin + rappel de l'objectif + petit pas + pastille),
// et les quêtes du jour de l'univers de l'objectif.
// PAUSES est généré depuis src/data/pauses.ts de l'app (même filtre que goalSteps) : ne pas le
// réécrire à la main. Les quêtes sont recopiées telles quelles de src/data/quests.ts.
// Sans ce script, l'exemple « proches + me distraire » reste affiché.
(function () {
  var DATA = {
    social: { u: 'Lien social',
      quests: [['Prendre des nouvelles', 'Appelle ou échange avec une personne qui compte.', 10],
               ['Proposer un moment ensemble', 'Invite quelqu’un à un café, un appel ou une balade.', 5],
               ['Dire merci à quelqu’un', 'Exprime ta gratitude à une personne.', 2]] },
    sleep: { u: 'Déconnexion',
      quests: [['Une soirée sans écran', 'Évite les écrans pendant les 30 minutes avant de dormir.', 30],
               ['Un repas sans téléphone', 'Prends un repas en laissant le téléphone de côté.', 15],
               ['Observer ce qui nous entoure', 'Prends le temps d’observer ton environnement.', 5]] },
    focus: { u: 'Concentration',
      quests: [['25 minutes de concentration', 'Avance sur une tâche prioritaire sans interruption.', 25],
               ['Faire le premier pas', 'Commence une tâche que tu repousses.', 5],
               ['Ma priorité du jour', 'Définis la chose la plus importante à faire aujourd’hui.', 3]] },
    stress: { u: 'Bien-être',
      quests: [['Une vraie pause', 'Accorde-toi dix minutes de calme, sans écran.', 10],
               ['Un moment en musique', 'Écoute un morceau entier sans naviguer sur ton téléphone.', 4],
               ['Les petits bonheurs du jour', 'Note trois choses positives de ta journée.', 3]] },
    project: { u: 'Créativité',
      quests: [['Avancer sur son projet', 'Consacre un moment à ton projet personnel.', 20],
               ['Le croquis du jour', 'Dessine un objet que tu as sous les yeux.', 5],
               ['Une idée à noter', 'Écris une idée qui te passe par la tête.', 3]] },
    career: { u: 'Organisation',
      quests: [['Faire un peu de tri', 'Trie un tiroir ou une étagère.', 10],
               ['Préparer demain', 'Prépare une activité ou tes affaires pour demain.', 5],
               ['Trois priorités pour demain', 'Note les trois choses importantes de demain.', 3]] },
    fit: { u: 'Mouvement',
      quests: [['Bouger à sa façon', 'Pratique une activité physique que tu aimes.', 20],
               ['Un nouveau chemin', 'Essaie un trajet différent pendant une promenade.', 15],
               ['Bouger quelques minutes', 'Fais quelques mouvements adaptés à tes capacités.', 3]] },
    motivation: { u: 'Mouvement',
      quests: [['Une petite balade', 'Marche à ton rythme, dehors si possible.', 10],
               ['Un bol d’air frais', 'Sors prendre l’air sans regarder ton téléphone.', 10],
               ['On s’étire !', 'Réalise quelques étirements doux.', 5]] }
  };

  var NAMES = {"social": "Passer plus de temps avec mes proches", "sleep": "Mieux dormir et me reposer", "focus": "Mieux me concentrer", "stress": "Réduire mon stress et mon anxiété", "project": "Lancer un projet personnel", "career": "Progresser dans mes études ou ma carrière", "fit": "Me remettre en forme", "motivation": "Retrouver ma motivation"};
  var PAUSES = {"hooks":{"distract":["Envie de te distraire ?","Un peu d’ennui ?","Envie de penser à autre chose ?"],"unwind":["Besoin de souffler ?","Envie de décompresser ?","Un peu de pression à relâcher ?"],"rest":["Envie de te reposer ?","Un petit coup de fatigue ?","Besoin de recharger tes batteries ?"],"habit":["Le réflexe a été plus rapide que toi ?","Juste une habitude ?","Tes doigts connaissent le chemin par cœur ?"]},"goals":{"Mieux me concentrer":{"reminders":["Tu voulais mieux te concentrer.","Ton objectif : garder ta concentration pour ce qui compte."],"steps":{"distract":[["Range ton bureau deux minutes.","Organisation · 2 min"],["Termine une petite corvée qui traîne : vaisselle, linge, poubelle…","Organisation · 5 min"],["Prépare tes affaires pour demain.","Organisation · 5 min"],["Range cinq objets autour de toi.","Organisation · 2 min"],["Travaille cinq minutes sans distraction.","Concentration · 5 min"],["Termine une petite étape facile de ce que tu as à faire.","Concentration · 3 min"]],"unwind":[["Écris les trois choses importantes de ta journée.","Organisation · 2 min"],["Écris sur papier ce qui t’encombre l’esprit, pour le sortir de ta tête.","Concentration · 2 min"],["Ferme les yeux une minute : une vraie pause aide à mieux se concentrer ensuite.","Concentration · 1 min"],["Lève les yeux de l’écran et regarde au loin une minute pour reposer tes yeux.","Concentration · 1 min"]],"rest":[["Prépare tes affaires pour demain.","Organisation · 5 min"],["Ferme les yeux une minute : une vraie pause aide à mieux se concentrer ensuite.","Concentration · 1 min"],["Lève les yeux de l’écran et regarde au loin une minute pour reposer tes yeux.","Concentration · 1 min"],["Va te chercher un verre d’eau avant de reprendre ta tâche.","Concentration · 1 min"]],"habit":[["Range ton bureau deux minutes.","Organisation · 2 min"],["Termine une petite corvée qui traîne : vaisselle, linge, poubelle…","Organisation · 5 min"],["Écris les trois choses importantes de ta journée.","Organisation · 2 min"],["Range cinq objets autour de toi.","Organisation · 2 min"],["Reprends l’activité que tu as laissée.","Organisation · 2 min"],["Reprends la tâche que tu viens d’interrompre, juste 2 minutes.","Concentration · 2 min"],["Lance-toi deux minutes sur ta tâche.","Concentration · 2 min"],["Travaille cinq minutes sans distraction.","Concentration · 5 min"],["Relance ton travail ou tes révisions pour 5 minutes.","Concentration · 5 min"],["Fais avancer ta priorité du jour, même de 5 minutes.","Concentration · 5 min"],["Termine une petite étape facile de ce que tu as à faire.","Concentration · 3 min"],["Écris sur papier ce qui t’encombre l’esprit, pour le sortir de ta tête.","Concentration · 2 min"],["Va te chercher un verre d’eau avant de reprendre ta tâche.","Concentration · 1 min"]]}},"Mieux dormir et me reposer":{"reminders":["Tu voulais mieux dormir.","Ton objectif : te reposer vraiment."],"steps":{"distract":[["Offre-toi 10 minutes d’une activité que tu aimes, loin de l’écran.","Déconnexion · 10 min"],["Prépare ce qu’il te faut pour demain matin : ta tête sera plus légère.","Déconnexion · 5 min"],["Lis quelques pages, puis note ce que tu en retiens.","Déconnexion · 6 min"]],"unwind":[["Écoute les bruits autour de toi pendant une minute, les yeux fermés si tu veux.","Déconnexion · 1 min"],["Baisse les lumières autour de toi pour préparer ta soirée.","Déconnexion · 1 min"],["Prépare-toi une tisane et bois-la tranquillement.","Déconnexion · 5 min"]],"rest":[["Pose ton téléphone dans une autre pièce pendant 5 minutes.","Déconnexion · 5 min"],["Écoute les bruits autour de toi pendant une minute, les yeux fermés si tu veux.","Déconnexion · 1 min"],["Offre-toi 10 minutes d’une activité que tu aimes, loin de l’écran.","Déconnexion · 10 min"],["Range ton téléphone hors de portée pendant 10 minutes.","Déconnexion · 10 min"],["Baisse les lumières autour de toi pour préparer ta soirée.","Déconnexion · 1 min"],["Mets ton téléphone en mode avion pour la nuit.","Déconnexion · 1 min"],["Prépare ce qu’il te faut pour demain matin : ta tête sera plus légère.","Déconnexion · 5 min"],["Prépare-toi une tisane et bois-la tranquillement.","Déconnexion · 5 min"],["Lis quelques pages, puis note ce que tu en retiens.","Déconnexion · 6 min"]],"habit":[["Pose ton téléphone dans une autre pièce pendant 5 minutes.","Déconnexion · 5 min"],["Fais ce que tu veux pendant 5 minutes, mais sans écran.","Déconnexion · 5 min"],["Retourne ton téléphone et laisse passer 2 minutes avant de décider.","Déconnexion · 2 min"],["Range ton téléphone hors de portée pendant 10 minutes.","Déconnexion · 10 min"],["Mets ton téléphone en mode avion pour la nuit.","Déconnexion · 1 min"]]}},"Réduire mon stress et mon anxiété":{"reminders":["Tu voulais plus de sérénité.","Ton objectif : réduire ton stress."],"steps":{"distract":[["Écoute un morceau en entier, sans toucher à ton téléphone.","Bien-être · 4 min"],["Griffonne ou colorie quelque chose pendant 3 minutes, sans chercher à bien faire.","Bien-être · 3 min"],["Range tranquillement un petit coin autour de toi.","Bien-être · 3 min"]],"unwind":[["Prépare-toi une boisson et savoure-la sans écran.","Bien-être · 5 min"],["Écoute un morceau en entier, sans toucher à ton téléphone.","Bien-être · 4 min"],["Note sur papier une chose positive de ta journée.","Bien-être · 2 min"],["Installe-toi confortablement et ne fais rien pendant 2 minutes.","Bien-être · 2 min"],["Pose ton téléphone face contre la table et regarde dehors quelques minutes.","Bien-être · 3 min"],["Offre-toi une chose qui te détend vraiment : une douche chaude, un thé, de la musique.","Bien-être · 10 min"],["Griffonne ou colorie quelque chose pendant 3 minutes, sans chercher à bien faire.","Bien-être · 3 min"],["Range tranquillement un petit coin autour de toi.","Bien-être · 3 min"],["Pose ton téléphone et prends trois respirations lentes avant de décider.","Bien-être · 1 min"]],"rest":[["Prépare-toi une boisson et savoure-la sans écran.","Bien-être · 5 min"],["Écoute un morceau en entier, sans toucher à ton téléphone.","Bien-être · 4 min"],["Installe-toi confortablement et ne fais rien pendant 2 minutes.","Bien-être · 2 min"],["Offre-toi une chose qui te détend vraiment : une douche chaude, un thé, de la musique.","Bien-être · 10 min"]],"habit":[["Note sur papier une chose positive de ta journée.","Bien-être · 2 min"],["Pose ton téléphone face contre la table et regarde dehors quelques minutes.","Bien-être · 3 min"],["Pose ton téléphone et prends trois respirations lentes avant de décider.","Bien-être · 1 min"]]}},"Passer plus de temps avec mes proches":{"reminders":["Tu voulais passer plus de temps avec tes proches.","Ton objectif : plus de moments avec ceux que tu aimes."],"steps":{"distract":[["Envoie un message personnel à un proche.","Lien social · 2 min"],["Prends des nouvelles d’un proche.","Lien social · 5 min"],["Appelle quelqu’un que tu aimes, juste pour parler.","Lien social · 10 min"],["Écris un petit mot de remerciement à quelqu’un.","Lien social · 2 min"],["Parle à quelqu’un autour de toi.","Lien social · 5 min"],["Propose à un proche une date pour vous voir.","Lien social · 2 min"],["Propose à quelqu’un de partager un moment calme : un thé, une balade.","Lien social · 5 min"],["Au lieu de scroller, demande à quelqu’un comment s’est passée sa journée.","Lien social · 5 min"]],"unwind":[["Prends des nouvelles d’un proche.","Lien social · 5 min"],["Appelle quelqu’un que tu aimes, juste pour parler.","Lien social · 10 min"],["Écris un petit mot de remerciement à quelqu’un.","Lien social · 2 min"],["Repense à un bon moment avec quelqu’un que tu aimes, les yeux fermés si tu veux.","Lien social · 1 min"]],"rest":[["Propose à quelqu’un de partager un moment calme : un thé, une balade.","Lien social · 5 min"],["Repense à un bon moment avec quelqu’un que tu aimes, les yeux fermés si tu veux.","Lien social · 1 min"],["Va passer un moment dans la même pièce qu’un proche, sans téléphone.","Lien social · 10 min"]],"habit":[["Envoie un message personnel à un proche.","Lien social · 2 min"],["Va passer un moment dans la même pièce qu’un proche, sans téléphone.","Lien social · 10 min"],["Au lieu de scroller, demande à quelqu’un comment s’est passée sa journée.","Lien social · 5 min"]]}},"Retrouver ma motivation":{"reminders":["Tu voulais retrouver ta motivation.","Ton objectif : relancer ton énergie."],"steps":{"distract":[["Lève-toi et marche un peu dans la pièce ou le couloir, si tu peux.","Mouvement · 2 min"],["Monte et descends un escalier, ou bouge sur place à ton rythme.","Mouvement · 2 min"],["Mets une chanson que tu aimes et danse un peu, assis ou debout.","Mouvement · 3 min"],["Choisis une petite chose à faire aujourd’hui et lance-toi pendant une minute.","Mouvement · 2 min"]],"unwind":[["Étire ton dos, tes bras et ton cou, à ton rythme.","Mouvement · 2 min"],["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Mets une chanson que tu aimes et danse un peu, assis ou debout.","Mouvement · 3 min"],["Écris une chose que tu as réussie cette semaine, même petite.","Mouvement · 2 min"],["Repose-toi 5 minutes sans écran : l’énergie revient aussi en soufflant.","Mouvement · 5 min"]],"rest":[["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Va chercher un verre d’eau.","Mouvement · 1 min"],["Repose-toi 5 minutes sans écran : l’énergie revient aussi en soufflant.","Mouvement · 5 min"]],"habit":[["Étire ton dos, tes bras et ton cou, à ton rythme.","Mouvement · 2 min"],["Lève-toi et marche un peu dans la pièce ou le couloir, si tu peux.","Mouvement · 2 min"],["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Monte et descends un escalier, ou bouge sur place à ton rythme.","Mouvement · 2 min"],["Va chercher un verre d’eau.","Mouvement · 1 min"],["Écris une chose que tu as réussie cette semaine, même petite.","Mouvement · 2 min"],["Choisis une petite chose à faire aujourd’hui et lance-toi pendant une minute.","Mouvement · 2 min"]]}},"Progresser dans mes études ou ma carrière":{"reminders":["Tu voulais progresser dans tes études ou ton travail.","Ton objectif : avancer, un pas après l’autre."],"steps":{"distract":[["Range ton bureau deux minutes.","Organisation · 2 min"],["Termine une petite corvée qui traîne : vaisselle, linge, poubelle…","Organisation · 5 min"],["Prépare tes affaires pour demain.","Organisation · 5 min"],["Range cinq objets autour de toi.","Organisation · 2 min"],["Travaille cinq minutes sans distraction.","Concentration · 5 min"],["Termine une petite étape facile de ce que tu as à faire.","Concentration · 3 min"],["Note la prochaine chose que tu veux apprendre, et un premier pas pour y arriver.","Organisation · 2 min"],["Prépare tes affaires pour ta prochaine séance de travail, puis souffle un peu.","Organisation · 3 min"]],"unwind":[["Écris les trois choses importantes de ta journée.","Organisation · 2 min"],["Écris ce qui te pèse dans tes études ou ton travail, puis la plus petite chose pour avancer.","Organisation · 3 min"],["Fais une vraie pause de 5 minutes loin de ton bureau, pour mieux reprendre ensuite.","Organisation · 5 min"]],"rest":[["Prépare tes affaires pour demain.","Organisation · 5 min"],["Fais une vraie pause de 5 minutes loin de ton bureau, pour mieux reprendre ensuite.","Organisation · 5 min"],["Prépare tes affaires pour ta prochaine séance de travail, puis souffle un peu.","Organisation · 3 min"]],"habit":[["Range ton bureau deux minutes.","Organisation · 2 min"],["Termine une petite corvée qui traîne : vaisselle, linge, poubelle…","Organisation · 5 min"],["Écris les trois choses importantes de ta journée.","Organisation · 2 min"],["Range cinq objets autour de toi.","Organisation · 2 min"],["Reprends l’activité que tu as laissée.","Organisation · 2 min"],["Reprends la tâche que tu viens d’interrompre, juste 2 minutes.","Concentration · 2 min"],["Lance-toi deux minutes sur ta tâche.","Concentration · 2 min"],["Travaille cinq minutes sans distraction.","Concentration · 5 min"],["Relance ton travail ou tes révisions pour 5 minutes.","Concentration · 5 min"],["Fais avancer ta priorité du jour, même de 5 minutes.","Concentration · 5 min"],["Termine une petite étape facile de ce que tu as à faire.","Concentration · 3 min"],["Écris ce qui te pèse dans tes études ou ton travail, puis la plus petite chose pour avancer.","Organisation · 3 min"]]}},"Me remettre en forme":{"reminders":["Tu voulais te remettre en forme.","Ton objectif : bouger davantage."],"steps":{"distract":[["Lève-toi et marche un peu dans la pièce ou le couloir, si tu peux.","Mouvement · 2 min"],["Monte et descends un escalier, ou bouge sur place à ton rythme.","Mouvement · 2 min"],["Mets une chanson que tu aimes et danse un peu, assis ou debout.","Mouvement · 3 min"],["Marche 5 minutes, dehors ou chez toi, si tu peux.","Mouvement · 5 min"]],"unwind":[["Étire ton dos, tes bras et ton cou, à ton rythme.","Mouvement · 2 min"],["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Mets une chanson que tu aimes et danse un peu, assis ou debout.","Mouvement · 3 min"],["Marche 5 minutes, dehors ou chez toi, si tu peux.","Mouvement · 5 min"],["Étire-toi doucement pendant 2 minutes, au sol ou sur une chaise.","Mouvement · 2 min"]],"rest":[["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Va chercher un verre d’eau.","Mouvement · 1 min"],["Étire-toi doucement pendant 2 minutes, au sol ou sur une chaise.","Mouvement · 2 min"]],"habit":[["Étire ton dos, tes bras et ton cou, à ton rythme.","Mouvement · 2 min"],["Lève-toi et marche un peu dans la pièce ou le couloir, si tu peux.","Mouvement · 2 min"],["Ouvre une fenêtre ou sors prendre l’air quelques minutes.","Mouvement · 5 min"],["Monte et descends un escalier, ou bouge sur place à ton rythme.","Mouvement · 2 min"],["Va chercher un verre d’eau.","Mouvement · 1 min"]]}},"Lancer un projet personnel":{"reminders":["Tu voulais lancer ton projet.","Ton objectif : faire avancer ton projet."],"steps":{"distract":[["Dessine en 2 minutes ce que tu as devant toi.","Créativité · 2 min"],["Note sur papier une idée qui te passe par la tête.","Créativité · 2 min"],["Choisis un objet près de toi et dessine-le, même maladroitement.","Créativité · 3 min"],["Avance ton projet personnel pendant 2 minutes, même un tout petit peu.","Créativité · 2 min"],["Écris trois lignes : un souvenir, une idée ou le début d’une histoire.","Créativité · 3 min"],["Reprends une activité manuelle que tu aimes : bricolage, musique, couture…","Créativité · 10 min"],["Note la prochaine étape de ton projet, la plus petite possible.","Créativité · 2 min"],["Note en vrac tes idées pour ton projet, sans les trier.","Créativité · 3 min"],["Feuillette un livre ou un carnet qui t’inspire pour ton projet.","Créativité · 5 min"]],"unwind":[["Écris trois lignes : un souvenir, une idée ou le début d’une histoire.","Créativité · 3 min"],["Reprends une activité manuelle que tu aimes : bricolage, musique, couture…","Créativité · 10 min"],["Note en vrac tes idées pour ton projet, sans les trier.","Créativité · 3 min"],["Ferme les yeux et imagine ton projet terminé, pendant une minute.","Créativité · 1 min"]],"rest":[["Ferme les yeux et imagine ton projet terminé, pendant une minute.","Créativité · 1 min"],["Feuillette un livre ou un carnet qui t’inspire pour ton projet.","Créativité · 5 min"],["Fais une pause de 5 minutes sans écran, puis note la prochaine étape de ton projet.","Créativité · 5 min"]],"habit":[["Note sur papier une idée qui te passe par la tête.","Créativité · 2 min"],["Avance ton projet personnel pendant 2 minutes, même un tout petit peu.","Créativité · 2 min"],["Note la prochaine étape de ton projet, la plus petite possible.","Créativité · 2 min"],["Fais une pause de 5 minutes sans écran, puis note la prochaine étape de ton projet.","Créativité · 5 min"]]}}}}
;

  var box = document.querySelector('.i-match__box');
  if (!box) return;
  var goalBtns = box.querySelectorAll('[data-goal]');
  var needBtns = box.querySelectorAll('[data-need]');
  var result = box.querySelector('.i-match__result');
  var f = function (name) { return box.querySelector('[data-field="' + name + '"]'); };
  var again = box.querySelector('.i-pause__again');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var goal = 'social', need = 'distract', idx = 0, timer;

  function fr(t) { return t.replace(/'/g, '’').replace(/ ([?!:;])/g, '\u202F$1'); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function fillPause() {
    var g = PAUSES.goals[NAMES[goal]];
    var steps = g.steps[need];
    var st = steps[idx % steps.length];
    f('hook').textContent = fr(pick(PAUSES.hooks[need]));
    f('reminder').textContent = fr(pick(g.reminders));
    f('step').textContent = fr(st[0]);
    f('chip').textContent = st[1];
  }
  function fillQuests() {
    var d = DATA[goal];
    f('universe').textContent = '· ' + d.u;
    var list = f('quests');
    list.textContent = '';
    d.quests.forEach(function (q) {
      var li = document.createElement('li');
      [['i-q__title', q[0]], ['i-q__text', q[1]], ['i-q__min', q[2] + ' min']].forEach(function (p) {
        var s = document.createElement('span');
        s.className = p[0];
        s.textContent = fr(String(p[1]));
        li.appendChild(s);
      });
      list.appendChild(li);
    });
  }
  var questsDue = false; // un changement d'objectif encore en attente ne doit pas être perdu
  function update(withQuests) {
    clearTimeout(timer);
    questsDue = questsDue || withQuests;
    function run() {
      fillPause(); if (questsDue) fillQuests();
      questsDue = false;
      result.classList.remove('is-changing');
    }
    if (reduce) { run(); return; }
    result.classList.add('is-changing');
    timer = setTimeout(run, 160);
  }
  function press(list, btn) {
    list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
  }
  goalBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.goal === goal) return;
      goal = b.dataset.goal; idx = Math.floor(Math.random() * 4); press(goalBtns, b); update(true);
    });
  });
  needBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.need === need) return;
      need = b.dataset.need; idx = Math.floor(Math.random() * 4); press(needBtns, b); update(false);
    });
  });
  again.addEventListener('click', function () { idx += 1; update(false); });
})();

// Galerie des captures : flèches (ordinateur) qui font défiler d'une capture, grisées aux extrémités.
(function () {
  var track = document.querySelector('.i-shots__track');
  if (!track) return;
  var arrows = document.querySelectorAll('.i-shots__arrow');
  function step() {
    var li = track.querySelector('li');
    return li ? li.getBoundingClientRect().width + 16 : 300;
  }
  function update() {
    var max = track.scrollWidth - track.clientWidth - 2;
    arrows[0].disabled = track.scrollLeft <= 2;
    arrows[1].disabled = track.scrollLeft >= max;
  }
  arrows.forEach(function (a) {
    a.addEventListener('click', function () {
      track.scrollBy({ left: Number(a.dataset.dir) * step(), behavior: 'smooth' });
    });
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
