/* Lumys : adaptations pour téléphone et tablette (écrans tactiles).
   Fichier indépendant du jeu compilé : il est chargé par index.html. */
(function () {
  var touch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  if (!touch) return;
  document.documentElement.classList.add('touch');

  /* 1. Glisser-déposer au doigt (le HTML5 drag & drop ne marche pas au toucher).
        Appui court puis glisser = déplacer la carte ; balayage rapide = défiler. */
  if (window.MobileDragDrop) {
    MobileDragDrop.polyfill({
      forceApply: true,
      holdToDrag: 220,
      dragImageCenterOnTouch: true,
      dragImageOffset: { x: 0, y: -40 }, // la carte reste visible au-dessus du doigt
      dragImageSetup: dragImage,
      dragImageTranslateOverride: MobileDragDrop.scrollBehaviourDragImageTranslateOverride
    });
    // Nécessaire sur iOS pour que le glisser ne fasse pas défiler la page.
    window.addEventListener('touchmove', function () {}, { passive: false });
    // Le polyfill suit la norme : un élément ne reçoit le dépôt que si « dragenter » est annulé.
    // Les navigateurs d'ordinateur sont plus tolérants, le jeu ne le fait donc pas : on le fait ici.
    // (C'est toujours « dragover » qui décide si le dépôt est accepté.)
    document.addEventListener('dragenter', function (e) { e.preventDefault(); });
  }

  // Copie de la carte qui suit le doigt, à la taille où elle est affichée
  // (le plateau de combat est réduit pour tenir dans l'écran).
  function dragImage(src) {
    var rect = src.getBoundingClientRect();
    var w = src.offsetWidth || rect.width, h = src.offsetHeight || rect.height;
    var s = rect.width && w ? rect.width / w : 1;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;pointer-events:none;width:' + w * s + 'px;height:' + h * s + 'px';
    var copy = src.cloneNode(true);
    copy.style.cssText += ';position:absolute;left:0;top:0;margin:0;width:' + w + 'px;height:' + h +
      'px;transform:scale(' + s + ');transform-origin:0 0;animation:none';
    wrap.appendChild(copy);
    return wrap;
  }

  /* 2. Constructeur de deck : toucher une carte l'ajoute au deck (ou la retire),
        comme la touche Entrée au clavier. Pour un Dresseur, on garde aussi la fiche. */
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('.collection .page-grid .card');
    if (!card) return;
    if (!card.classList.contains('tcard')) {
      e.stopPropagation();
      e.preventDefault();
    }
    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  }, true);

  /* 3. Constructeur de deck : balayer la grille de cartes à gauche / à droite change de page. */
  var sx = 0, sy = 0, st = 0;
  document.addEventListener('touchstart', function (e) {
    if (!e.target.closest || !e.target.closest('.page-grid')) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    var grid = e.target.closest && e.target.closest('.page-grid');
    if (!grid || !st) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    var quick = Date.now() - st < 600;
    st = 0;
    if (!quick || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    var pager = grid.closest('.collection').querySelector('.pager');
    if (!pager) return;
    var btns = pager.querySelectorAll(':scope > button');
    var btn = dx < 0 ? btns[btns.length - 1] : btns[0];
    if (btn && !btn.disabled) btn.click();
  }, { passive: true });

  /* 4. Combat : en portrait, inviter à tourner le téléphone (le plateau est conçu en paysage). */
  var hint = document.createElement('div');
  hint.id = 'rotate-hint';
  hint.innerHTML =
    '<div class="rh-phone">📱</div>' +
    '<b>Tourne ton téléphone</b>' +
    '<p>Le plateau de combat se joue à l\'horizontale.</p>' +
    '<button type="button" class="rh-full">Plein écran</button>' +
    '<button type="button" class="link rh-skip">Rester en portrait</button>';
  hint.querySelector('.rh-skip').addEventListener('click', function () {
    document.documentElement.classList.add('portrait-ok');
  });
  hint.querySelector('.rh-full').addEventListener('click', goFull);
  function mount() { document.body.appendChild(hint); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  /* 5. Plein écran + verrouillage en paysage pendant le combat (Android ; ignoré sur iPhone). */
  var canFull = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  if (!canFull) document.documentElement.classList.add('no-fullscreen');
  function goFull() {
    var el = document.documentElement;
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) return;
    var p = req.call(el, { navigationUI: 'hide' });
    if (p && p.then) {
      p.then(function () {
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
      }).catch(function () {});
    }
  }
})();
