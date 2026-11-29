// Ignite — « Des pauses et des quêtes qui te ressemblent ».
// Un objectif choisi → la pause et les 3 quêtes qu'Ignite pourrait proposer.
// Les textes sont recopiés tels quels de l'app (src/data/pauses.ts et src/data/quests.ts),
// et chaque objectif mène au même univers que dans l'app (GOAL_UNIVERSE, src/data/onboarding.ts).
// Sans ce script, l'exemple « proches » reste affiché.
(function () {
  var DATA = {
    social: { u: 'Lien social',
      pause: ['Pense à une personne que tu apprécies.', 'Envoie un message personnel à un proche.'],
      quests: [['Prendre des nouvelles', 'Appelle ou échange avec une personne qui compte.', 10],
               ['Proposer un moment ensemble', 'Invite quelqu’un à un café, un appel ou une balade.', 5],
               ['Dire merci à quelqu’un', 'Exprime ta gratitude à une personne.', 2]] },
    sleep: { u: 'Déconnexion',
      pause: ['Remarque simplement ton envie de scroller.', 'Laisse ton téléphone de côté un moment.'],
      quests: [['Une soirée sans écran', 'Évite les écrans pendant les 30 minutes avant de dormir.', 30],
               ['Un repas sans téléphone', 'Prends un repas en laissant le téléphone de côté.', 15],
               ['Observer ce qui nous entoure', 'Prends le temps d’observer ton environnement.', 5]] },
    focus: { u: 'Concentration',
      pause: ['Que souhaites-tu terminer ?', 'Travaille cinq minutes sans distraction.'],
      quests: [['25 minutes de concentration', 'Avance sur une tâche prioritaire sans interruption.', 25],
               ['Faire le premier pas', 'Commence une tâche que tu repousses.', 5],
               ['Ma priorité du jour', 'Définis la chose la plus importante à faire aujourd’hui.', 3]] },
    stress: { u: 'Bien-être',
      pause: ['Prends trois respirations lentes.', 'Prépare une boisson et savoure-la sans écran.'],
      quests: [['Une vraie pause', 'Accorde-toi dix minutes de calme, sans écran.', 10],
               ['Un moment en musique', 'Écoute un morceau entier sans naviguer sur ton téléphone.', 4],
               ['Les petits bonheurs du jour', 'Note trois choses positives de ta journée.', 3]] },
    project: { u: 'Créativité',
      pause: ['Pense à ton projet personnel.', 'Avance ton projet personnel deux minutes.'],
      quests: [['Avancer sur son projet', 'Consacre un moment à ton projet personnel.', 20],
               ['Le croquis du jour', 'Dessine un objet que tu as sous les yeux.', 5],
               ['Une idée à noter', 'Écris une idée qui te passe par la tête.', 3]] },
    career: { u: 'Organisation',
      pause: ['Choisis une priorité.', 'Écris tes trois tâches importantes.'],
      quests: [['Faire un peu de tri', 'Trie un tiroir ou une étagère.', 10],
               ['Préparer demain', 'Prépare une activité ou tes affaires pour demain.', 5],
               ['Trois priorités pour demain', 'Note les trois choses importantes de demain.', 3]] },
    fit: { u: 'Mouvement',
      pause: ['Redresse-toi et respire.', 'Va chercher un verre d’eau.'],
      quests: [['Bouger à sa façon', 'Pratique une activité physique que tu aimes.', 20],
               ['Un nouveau chemin', 'Essaie un trajet différent pendant une promenade.', 15],
               ['Bouger quelques minutes', 'Fais quelques mouvements adaptés à tes capacités.', 3]] },
    motivation: { u: 'Mouvement',
      pause: ['Fais quelques pas.', 'Prends l’air quelques minutes.'],
      quests: [['Une petite balade', 'Marche à ton rythme, dehors si possible.', 10],
               ['Un bol d’air frais', 'Sors prendre l’air sans regarder ton téléphone.', 10],
               ['On s’étire !', 'Réalise quelques étirements doux.', 5]] }
  };

  var box = document.querySelector('.i-match__box');
  if (!box) return;
  var buttons = box.querySelectorAll('.i-goal');
  var result = box.querySelector('.i-match__result');
  var micro = box.querySelector('[data-field="micro"]');
  var alt = box.querySelector('[data-field="alt"]');
  var uni = box.querySelector('[data-field="universe"]');
  var list = box.querySelector('[data-field="quests"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer;

  // Remplace l'apostrophe droite et l'espace avant « ? » / « ! » par la typographie du site.
  function fr(t) { return t.replace(/'/g, '’').replace(/ ([?!:])/g, ' $1'); }

  function fill(d) {
    micro.textContent = fr(d.pause[0]);
    alt.innerHTML = '<span class="s-visually-hidden">ou </span>';
    alt.appendChild(document.createTextNode(fr(d.pause[1])));
    uni.textContent = '· ' + d.u;
    list.textContent = '';
    d.quests.forEach(function (q) {
      var li = document.createElement('li');
      [['i-q__title', q[0]], ['i-q__text', q[1]], ['i-q__min', q[2] + ' min']].forEach(function (p) {
        var s = document.createElement('span');
        s.className = p[0];
        s.textContent = fr(p[1]);
        li.appendChild(s);
      });
      list.appendChild(li);
    });
  }

  function select(btn) {
    var d = DATA[btn.getAttribute('data-goal')];
    if (!d || btn.getAttribute('aria-pressed') === 'true') return;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    // Sur mobile (ligne qui défile), on ramène l'objectif choisi bien en vue.
    if (btn.scrollIntoView && btn.parentNode.scrollWidth > btn.parentNode.clientWidth) {
      btn.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    }
    clearTimeout(timer);
    if (reduce) { fill(d); return; }
    result.classList.add('is-changing');
    timer = setTimeout(function () {
      fill(d);
      result.classList.remove('is-changing');
    }, 160);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { select(b); });
  });
})();
