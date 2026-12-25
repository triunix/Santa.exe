const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const COLLECTIBLE_TOTAL = 6;

const state = {
  view: 'central',
  rudolphClicks: 0,
  computerClicks: 0,
  treeOn: true,
  audio: false,
  audioContext: null,
  musicTimer: 0,
  musicStep: 0,
  incidentCount: 3,
  collected: new Set(
    JSON.parse(sessionStorage.getItem('santa-exe-collectibles') || '[]'),
  ),
  secretSteps: new Set(),
  privateSantaMessageShown: false,
  visitorName: '',
  toastTimer: 0,
  dialogTimer: 0,
  chaosTimer: 0,
};

const boot = $('#boot-screen');
const welcomeScreen = $('#welcome-screen');
const appShell = $('#app-shell');
const visitorNameInput = $('#visitor-name-input');
const closeBoot = () => {
  boot.classList.add('is-done');
  window.setTimeout(() => {
    if (!welcomeScreen.hidden) visitorNameInput.focus();
  }, 650);
};
$('#skip-boot').addEventListener('click', closeBoot);
window.setTimeout(closeBoot, 2200);

function showView(name) {
  const next = $(`[data-panel="${name}"]`);
  if (!next) return;
  state.view = name;
  $$('.view-panel').forEach((panel) => {
    const active = panel === next;
    panel.hidden = !active;
    panel.classList.toggle('is-visible', active);
  });
  $$('.nav-link[data-view]').forEach((button) => {
    const active = button.dataset.view === name;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (name === 'arcade') {
    resizeCanvas($('#runner-canvas'));
    resizeCanvas($('#catch-canvas'));
  }
  if (name === 'central') startIdleTimer();
  window.scrollTo(0, 0);
}

$$('[data-view]').forEach((button) =>
  button.addEventListener('click', () => showView(button.dataset.view)),
);
$$('[data-go]').forEach((button) =>
  button.addEventListener('click', () => showView(button.dataset.go)),
);

const dialog = $('#dialog-bubble');
const dialogueAnchors = {
  chip: 'chip',
  rudolph: 'rudolph',
  rodolfo: 'rudolph',
  pixel: 'pixel',
  bombon: 'bombon',
  bombón: 'bombon',
};

function positionDialog(speaker) {
  const scene = $('#room-scene');
  const character = $(`[data-character="${speaker}"]`);
  if (!character) return;

  const sceneRect = scene.getBoundingClientRect();
  const characterRect = character.getBoundingClientRect();
  const bubbleRect = dialog.getBoundingClientRect();
  const centerX = characterRect.left + characterRect.width / 2 - sceneRect.left;
  const left = Math.max(
    8,
    Math.min(
      scene.clientWidth - bubbleRect.width - 8,
      centerX - bubbleRect.width / 2,
    ),
  );
  const top = Math.max(
    8,
    characterRect.top - sceneRect.top - bubbleRect.height - 12,
  );
  const tailX = Math.max(
    14,
    Math.min(bubbleRect.width - 24, centerX - left - 6),
  );

  dialog.style.left = `${left}px`;
  dialog.style.right = 'auto';
  dialog.style.top = `${top}px`;
  dialog.style.bottom = 'auto';
  dialog.style.setProperty('--dialog-tail-x', `${tailX}px`);
}

function speak(name, text) {
  const speaker = dialogueAnchors[name.toLocaleLowerCase('es')];
  $('#dialog-name').textContent = name.toUpperCase();
  $('#dialog-text').textContent = text;
  if (speaker) {
    dialog.dataset.speaker = speaker;
    dialog.hidden = false;
    positionDialog(speaker);
  }
  dialog.hidden = false;
  window.clearTimeout(state.dialogTimer);
  state.dialogTimer = window.setTimeout(() => {
    dialog.hidden = true;
  }, 7000);
  chirp(420, 0.045);
}

const chipButton = $('[data-character="chip"]');
const santaListButton = $('[data-object="santa-list"]');
const secretGiftButton = $('[data-object="secret-gift"]');
const movableCharacters = $$('[data-character]');
const chipDrag = {
  pointerId: null,
  startX: 0,
  startY: 0,
  left: 0,
  top: 0,
  moved: false,
  suppressClick: false,
  listRevealed: false,
};

if (state.collected.has('santa-list')) santaListButton.hidden = true;
if (state.collected.has('secret-gift')) secretGiftButton.hidden = true;

function isCoveredByCharacter(target) {
  const targetRect = target.getBoundingClientRect();
  return movableCharacters.some((character) => {
    const rect = character.getBoundingClientRect();
    return (
      rect.left < targetRect.right &&
      rect.right > targetRect.left &&
      rect.top < targetRect.bottom &&
      rect.bottom > targetRect.top
    );
  });
}

function moveChipTo(left, top) {
  const scene = $('#room-scene');
  const maxLeft = scene.clientWidth - chipButton.offsetWidth;
  const maxTop = scene.clientHeight - chipButton.offsetHeight;
  chipButton.style.left = `${Math.max(0, Math.min(maxLeft, left))}px`;
  chipButton.style.top = `${Math.max(0, Math.min(maxTop, top))}px`;
  chipButton.style.right = 'auto';
  chipButton.style.bottom = 'auto';
}

function revealSantaList(focus = false) {
  if (state.collected.has('santa-list') || chipDrag.listRevealed) return;
  const chipRect = chipButton.getBoundingClientRect();
  const listRect = santaListButton.getBoundingClientRect();
  if (
    chipRect.left < listRect.right &&
    chipRect.right > listRect.left &&
    chipRect.top < listRect.bottom &&
    chipRect.bottom > listRect.top
  )
    return;
  chipDrag.listRevealed = true;
  santaListButton.tabIndex = 0;
  santaListButton.removeAttribute('aria-hidden');
  if (focus) santaListButton.focus();
  sceneToast('¡Lista encontrada! Pulsa para recogerla.');
}

function revealSecretGift(focus = false) {
  if (state.collected.has('secret-gift') || secretGiftButton.classList.contains('is-revealed'))
    return;
  if (isCoveredByCharacter(secretGiftButton)) return;
  secretGiftButton.classList.add('is-revealed');
  secretGiftButton.tabIndex = 0;
  secretGiftButton.removeAttribute('aria-hidden');
  if (focus) secretGiftButton.focus();
  sceneToast('¡Un regalo escondido! Pulsa el signo de interrogación.');
}

chipButton.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  chipDrag.pointerId = event.pointerId;
  chipDrag.startX = event.clientX;
  chipDrag.startY = event.clientY;
  chipDrag.left = chipButton.offsetLeft;
  chipDrag.top = chipButton.offsetTop;
  chipDrag.moved = false;
  chipDrag.suppressClick = false;
  chipButton.setPointerCapture(event.pointerId);
  chipButton.classList.add('is-dragging');
});

chipButton.addEventListener('pointermove', (event) => {
  if (chipDrag.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - chipDrag.startX;
  const deltaY = event.clientY - chipDrag.startY;
  if (!chipDrag.moved && Math.hypot(deltaX, deltaY) < 4) return;
  chipDrag.moved = true;
  moveChipTo(chipDrag.left + deltaX, chipDrag.top + deltaY);
  event.preventDefault();
});

chipButton.addEventListener('pointerup', (event) => {
  if (chipDrag.pointerId !== event.pointerId) return;
  const moved = chipDrag.moved;
  chipDrag.pointerId = null;
  chipButton.classList.remove('is-dragging');
  if (chipButton.hasPointerCapture(event.pointerId))
    chipButton.releasePointerCapture(event.pointerId);
  if (moved) {
    chipDrag.suppressClick = true;
    window.setTimeout(() => {
      chipDrag.suppressClick = false;
    }, 0);
    revealSantaList();
    revealSecretGift();
    speak('CHIP', '¡Suéltame! Tengo que vigilar la lista de Santa.');
  }
});

chipButton.addEventListener('pointercancel', () => {
  const moved = chipDrag.moved;
  chipDrag.pointerId = null;
  chipButton.classList.remove('is-dragging');
  if (moved) {
    revealSantaList();
    revealSecretGift();
    speak('CHIP', '¡Suéltame! Tengo que vigilar la lista de Santa.');
  }
});

chipButton.addEventListener('keydown', (event) => {
  const directions = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  };
  const direction = directions[event.key];
  if (!direction) return;
  event.preventDefault();
  const step = event.shiftKey ? 24 : 12;
  moveChipTo(
    chipButton.offsetLeft + direction[0] * step,
    chipButton.offsetTop + direction[1] * step,
  );
  revealSantaList(true);
  revealSecretGift();
  speak('CHIP', '¡Suéltame! Tengo que vigilar la lista de Santa.');
});

const characterDragLines = {
  rudolph: '¡Oye, suéltame! ¡Necesito mis cuatro patas para navegar!',
  pixel: '¡Suéltame! ¡Estoy intentando arreglar el GPS!',
  bombon: '¡Suéltame! ¡Todavía no termino de contar las galletas!',
};

movableCharacters
  .filter((button) => button !== chipButton)
  .forEach((button) => {
    const drag = {
      pointerId: null,
      startX: 0,
      startY: 0,
      left: 0,
      top: 0,
      moved: false,
      suppressClick: false,
    };

    const moveCharacter = (left, top) => {
      const scene = $('#room-scene');
      button.style.left = `${Math.max(0, Math.min(scene.clientWidth - button.offsetWidth, left))}px`;
      button.style.top = `${Math.max(0, Math.min(scene.clientHeight - button.offsetHeight, top))}px`;
      button.style.right = 'auto';
      button.style.bottom = 'auto';
    };

    button.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      drag.pointerId = event.pointerId;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.left = button.offsetLeft;
      drag.top = button.offsetTop;
      drag.moved = false;
      drag.suppressClick = false;
      button.setPointerCapture(event.pointerId);
      button.classList.add('is-dragging');
    });

    button.addEventListener('pointermove', (event) => {
      if (drag.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - drag.startX;
      const deltaY = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(deltaX, deltaY) < 4) return;
      drag.moved = true;
      moveCharacter(drag.left + deltaX, drag.top + deltaY);
      event.preventDefault();
    });

    const finishDrag = (event) => {
      if (drag.pointerId !== event.pointerId) return;
      const moved = drag.moved;
      drag.pointerId = null;
      button.classList.remove('is-dragging');
      if (button.hasPointerCapture(event.pointerId))
        button.releasePointerCapture(event.pointerId);
      if (!moved) return;
      drag.suppressClick = true;
      window.setTimeout(() => {
        drag.suppressClick = false;
      }, 0);
      revealSecretGift(true);
      speak(
        button.dataset.character.toUpperCase(),
        characterDragLines[button.dataset.character],
      );
    };

    button.addEventListener('pointerup', finishDrag);
    button.addEventListener('pointercancel', finishDrag);
    button.addEventListener('click', (event) => {
      if (!drag.suppressClick) return;
      drag.suppressClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    });
    button.addEventListener('keydown', (event) => {
      const directions = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      const step = event.shiftKey ? 24 : 12;
      moveCharacter(
        button.offsetLeft + direction[0] * step,
        button.offsetTop + direction[1] * step,
      );
      revealSecretGift(true);
      speak(
        button.dataset.character.toUpperCase(),
        characterDragLines[button.dataset.character],
      );
    });
  });

window.addEventListener('resize', () => {
  if (chipButton.style.left)
    moveChipTo(chipButton.offsetLeft, chipButton.offsetTop);
  movableCharacters
    .filter((button) => button !== chipButton && button.style.left)
    .forEach((button) => {
      const scene = $('#room-scene');
      button.style.left = `${Math.max(0, Math.min(scene.clientWidth - button.offsetWidth, button.offsetLeft))}px`;
      button.style.top = `${Math.max(0, Math.min(scene.clientHeight - button.offsetHeight, button.offsetTop))}px`;
    });
  revealSantaList();
  revealSecretGift();
  if (!dialog.hidden && dialog.dataset.speaker)
    positionDialog(dialog.dataset.speaker);
});
$('#dialog-next').addEventListener('click', () => {
  dialog.hidden = true;
  window.clearTimeout(state.dialogTimer);
});

const dialogue = {
  chip: [
    '¿Vienes a ayudar o solo a mirar? Las dos cosas cuentan. Una menos.',
    'Rodolfo ha vuelto a tocar el GPS. Estoy actualizando mi currículum.',
    'Santa dice que todo está bajo control. Eso es lo que más me preocupa.',
    'Llevo 18 horas trabajando y mi aguinaldo es una taza que dice «mejor elfo».',
    'Si escuchas una explosión, probablemente sea Pixel. Dice que está bien.',
    'No hagas clic en los botones rojos. Bueno, en ninguno, la verdad.',
    '¿Has visto a Bombón? Se suponía que debía contar los regalos.',
    'El sistema funciona perfectamente. No mires el registro de errores.',
    'Me han prometido vacaciones cuando termine la Navidad. La Navidad de 2027.',
    '¿Podrías vigilar a Rodolfo? No, espera, mejor vigila el servidor.',
  ],
  rudolph: [
    'Meee... no fui yo.',
    '¿Qué GPS? Yo navego por intuición y olor a galleta.',
    'Mi nariz funciona mejor que ese satélite carísimo.',
    'Técnicamente no estaba tocando nada. Solo lo estaba mirando muy de cerca.',
    'No soy un reno cualquiera: soy el departamento de navegación.',
    '¿Han visto mi título de piloto? Lo hice yo mismo.',
    'Eso de ahí parpadeaba antes de que yo llegara.',
    'Santa dijo «sigue la estrella». No dijo cuál.',
  ],
  pixel: [
    '¿Has probado apagarlo y encenderlo? Porque ya lo hice cuatro veces.',
    'El error no es mío. Es del sistema. El sistema lo escribí yo, pero bueno.',
    'Necesito un ordenador nuevo y, posiblemente, dormir.',
    '¿Quién instaló esto en producción? Ah. Fui yo. A las tres de la mañana.',
    'La impresora ha vuelto a imprimir galletas. Esta vez no me quejo.',
  ],
  bombon: [
    'No he visto ningún regalo. Solo estas galletas.',
    'El inventario está correcto. Creo. ¿Las galletas cuentan como inventario?',
    'Una galleta por cada regalo contado. Es política de empresa.',
    'Puedo contar los regalos otra vez, pero necesitaré combustible.',
    'Ese ruido era mi estómago. O el congelador. Difícil saberlo.',
  ],
};

function chooseLine(character) {
  const lines = dialogue[character];
  const key = `last-${character}`;
  let index = Math.floor(Math.random() * lines.length);
  if (lines.length > 1 && sessionStorage.getItem(key) === String(index))
    index = (index + 1) % lines.length;
  sessionStorage.setItem(key, String(index));
  return lines[index];
}

$$('[data-character]').forEach((button) =>
  button.addEventListener('click', () => {
    const character = button.dataset.character;
    if (character === 'chip' && chipDrag.suppressClick) {
      chipDrag.suppressClick = false;
      return;
    }
    if (character === 'rudolph') {
      state.rudolphClicks += 1;
      if (state.rudolphClicks === 5) {
        speak('CHIP', '¡DEJA DE MOLESTAR AL RENO, TENEMOS UNA MISIÓN!');
        window.setTimeout(
          () => speak('RODOLFO', 'Yo también tengo sentimientos, ¿sabes?'),
          1700,
        );
        toast(
          'SECRETO DESBLOQUEADO',
          'Rodolfo ha presentado una queja formal. A Chip.',
        );
        return;
      }
    }
    speak(character, chooseLine(character));
  }),
);

function toast(title, message) {
  const region = $('#toast-region');
  const item = document.createElement('div');
  item.className = 'toast';
  const heading = document.createElement('strong');
  heading.textContent = title;
  const body = document.createElement('span');
  body.textContent = message;
  item.append(heading, body);
  region.append(item);
  window.setTimeout(() => item.remove(), 4800);
}

function loadVisitorName() {
  try {
    return (localStorage.getItem('santa-exe-visitor-name') || '')
      .trim()
      .slice(0, 32);
  } catch (error) {
    toast(
      'ALMACENAMIENTO LOCAL NO DISPONIBLE',
      'Podrás entrar con tu nombre, pero este navegador no permite guardarlo para la próxima visita.',
    );
    return '';
  }
}

function syncVisitorName() {
  const name = state.visitorName;
  visitorNameInput.value = name;
  $('#welcome-title').textContent = name
    ? `¡Qué bueno verte, ${name}!`
    : '¡Bienvenido a la central!';
  $('#file-greeting').textContent = name
    ? `¿Has sido bueno este año, ${name}?`
    : '¿Has sido bueno este año?';
  $('#report-visitor-name').textContent = name
    ? name.toLocaleUpperCase('es')
    : 'VISITANTE';
}

function openWelcome() {
  welcomeScreen.hidden = false;
  welcomeScreen.classList.remove('is-dismissed');
  appShell.inert = true;
  visitorNameInput.focus();
}

state.visitorName = loadVisitorName();
syncVisitorName();

$('#welcome-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = visitorNameInput.value.trim().replace(/\s+/g, ' ').slice(0, 32);
  if (!name) {
    visitorNameInput.setCustomValidity(
      'Escribe tu nombre para entrar a la central.',
    );
    visitorNameInput.reportValidity();
    return;
  }
  visitorNameInput.setCustomValidity('');
  state.visitorName = name;
  let saved = false;
  try {
    localStorage.setItem('santa-exe-visitor-name', name);
    saved = true;
  } catch (error) {
    toast(
      'NOMBRE NO GUARDADO',
      'Entrarás con este nombre solo durante esta visita; el navegador no permitió guardarlo.',
    );
  }
  syncVisitorName();
  appShell.inert = false;
  welcomeScreen.classList.add('is-dismissed');
  window.setTimeout(() => {
    welcomeScreen.hidden = true;
  }, 400);
  const specialMessages = {
    daniela:
      'Feliz navidad Bruja fea, ojala si le ayán dado su albun de los BTS.',
    dani: 'Feliz navidad Bruja fea, ojala si le ayán dado su albun de los BTS.',
    sam: 'Hola Sam feliz navidad y perdon por no darte regalos pero aja.',
    samy: 'Hola Sam feliz navidad y perdon por no darte regalos pero aja.',
    milena: 'feliz navidad moriflay.',
    alina: 'Feliz navidad Morito.',
    Lady: 'Feliz Navida Hormiga',
    nathaly: 'Feliz navidad Nat, espero que pese a todo la estes pasando bien.',
    natt: 'Feliz navidad Nat, espero que pese a todo la estes pasando bien.',
    nath: 'Feliz navidad Nat, espero que pese a todo la estes pasando bien.',
  };
  const specialMessage = specialMessages[name.toLocaleLowerCase('es')];
  if (specialMessage) {
    modal(
      'Un saludo especial',
      specialMessage,
      `MENSAJE PARA ${name.toLocaleUpperCase('es')}`,
    );
    $('.modal-card').classList.add('special-greeting');
    $('#modal-ok').textContent = 'CONTINUAR';
  } else if (saved)
    toast(
      `¡BIENVENIDO, ${name.toLocaleUpperCase('es')}!`,
      'Kevin te manda un abrazo navideño. Tu nombre quedó guardado solo en este navegador.',
    );
  startIdleTimer();
});

$('#change-name').addEventListener('click', openWelcome);
$('#forget-name').addEventListener('click', () => {
  try {
    localStorage.removeItem('santa-exe-visitor-name');
    state.visitorName = '';
    syncVisitorName();
    toast('NOMBRE BORRADO', 'Se eliminó el nombre guardado en este navegador.');
  } catch (error) {
    toast(
      'NO SE PUDO BORRAR',
      'El navegador no permitió quitar el nombre guardado.',
    );
  }
});

function sceneToast(message) {
  const item = $('#scene-toast');
  item.textContent = message;
  item.hidden = false;
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    item.hidden = true;
  }, 2400);
}

function collect(id, message) {
  if (state.collected.has(id)) {
    sceneToast('Ya lo encontraste. Buen ojo, jefe.');
    return false;
  }
  state.collected.add(id);
  sessionStorage.setItem(
    'santa-exe-collectibles',
    JSON.stringify([...state.collected]),
  );
  const count = state.collected.size;
  $('#collect-count').textContent = String(count);
  $('#room-collect').textContent = `${count} / ${COLLECTIBLE_TOTAL}`;
  $('#collect-meter').style.width = `${Math.min(100, (count / COLLECTIBLE_TOTAL) * 100)}%`;
  toast('OBJETO ENCONTRADO', message);
  chirp(760, 0.09);
  if (count === COLLECTIBLE_TOTAL)
    window.setTimeout(
      () =>
        modal(
          '¡Colección completa!',
          'Has encontrado los seis objetos escondidos. Santa te manda un guiño desde el trineo.',
        ),
      450,
    );
  return true;
}

function markSecretStep(step) {
  state.secretSteps.add(step);
  if (
    state.privateSantaMessageShown ||
    !['tree', 'cocoa', 'clock', 'computer'].every((item) =>
      state.secretSteps.has(item),
    )
  )
    return;
  state.privateSantaMessageShown = true;
  window.setTimeout(
    () =>
      modal(
        'Mensaje privado de Santa',
        'Gracias por cuidar de mi equipo esta noche. La magia también la hacen quienes se quedan a ayudar. ¡Feliz Navidad!',
        'CANAL PRIVADO · EASTER EGG 06',
      ),
    500,
  );
}

function modal(title, copy, eyebrow = 'MENSAJE DEL SISTEMA') {
  $('.modal-card').classList.remove('special-greeting');
  $('#modal-ok').textContent = 'ENTENDIDO';
  $('#modal-title').textContent = title;
  $('#modal-copy').textContent = copy;
  $('#modal-eyebrow').textContent = eyebrow;
  $('#modal-backdrop').hidden = false;
  $('#modal-ok').focus();
}
function closeModal() {
  $('#modal-backdrop').hidden = true;
}
$('#modal-close').addEventListener('click', closeModal);
$('#modal-ok').addEventListener('click', closeModal);
$('#modal-backdrop').addEventListener('click', (event) => {
  if (event.target === $('#modal-backdrop')) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    $('.map-card.is-fullscreen')?.classList.remove('is-fullscreen');
  }
});

$$('[data-object]').forEach((button) =>
  button.addEventListener('click', () => {
    const object = button.dataset.object;
    if (object === 'cocoa') {
      markSecretStep('cocoa');
      speak(
        'CHIP',
        'Esta taza lleva aquí desde el martes. Pixel dice que ya es parte del mobiliario.',
      );
      collect(
        'cookie',
        'Una galleta medio mordida. El mordisco parece sospechosamente reciente.',
      );
    }
    if (object === 'clock') {
      markSecretStep('clock');
      speak(
        'CHIP',
        'Son casi las doce. Y mi descanso empieza a las doce y un minuto. ¡Un minuto!',
      );
      collect(
        'bell',
        'Campanilla dorada recogida. No estaba en el presupuesto.',
      );
    }
    if (object === 'computer') {
      state.computerClicks += 1;
      markSecretStep('computer');
      if (state.computerClicks >= 3) {
        modal(
          'REGISTRO DEL SISTEMA · CONFIDENCIAL',
          '23:41 — Pixel reinició el servidor «porque hizo un ruido raro».\n23:46 — Bombón declaró 12 galletas como equipo de oficina.\n23:58 — Rodolfo cambió su cargo a «director de navegación». Sin permiso.',
          'TERMINAL OCULTA · EASTER EGG 03',
        );
        state.computerClicks = 0;
      } else
        speak(
          'CHIP',
          'El terminal está operativo. Por favor, no preguntes cuántas pestañas tiene abiertas.',
        );
      chirp(360, 0.04);
    }
    if (object === 'gift') {
      if (
        collect(
          'gift',
          'Un paquetito de repuesto. ¡Uno menos en la pila de pendientes!',
        )
      )
        speak(
          'CHIP',
          'Ese regalo ya estaba contado. Ahora está contado y encontrado.',
        );
      else
        modal(
          'REGALO RECUPERADO',
          '¡Buen trabajo! Chip lo devolverá al trineo en cuanto encuentre cinta adhesiva.',
        );
    }
    if (object === 'secret-gift') {
      modal(
        'ERROR 404',
        'ESTE REGALO NO ERA PARA TI. Rodolfo dice que puedes quedártelo. Chip dice que no.',
        'EASTER EGG 02 · REGALO PROHIBIDO',
      );
      if (collect('secret-gift', 'Era el regalo prohibido. No se lo digas a Chip.')) {
        button.hidden = true;
      }
    }
    if (object === 'santa-list') {
      if (
        collect(
          'santa-list',
          'Encontraste la lista de Santa. ¡Misión de búsqueda completada!',
        )
      ) {
        button.hidden = true;
        speak(
          'CHIP',
          '¡La lista de Santa! Ya podemos repartir los regalos en orden.',
        );
      }
    }
  }),
);

$('#tree').addEventListener('click', () => {
  state.treeOn = !state.treeOn;
  $('#tree').classList.toggle('lights-off', !state.treeOn);
  sceneToast(
    state.treeOn
      ? '¡Luces encendidas! La oficina mejora un 12 %.'
      : 'Apagadas. Chip dice que así no ve el desorden.',
  );
  if (state.treeOn)
    collect(
      'star',
      'Estrella dorada del árbol. Brilla incluso en el inventario.',
    );
  if (state.treeOn) markSecretStep('tree');
  $('#tree').setAttribute('aria-pressed', String(state.treeOn));
});

$('#red-button').addEventListener('click', () => {
  const room = $('#room-scene');
  room.classList.add('chaos-mode');
  room.style.filter = 'hue-rotate(35deg)';
  sceneToast(
    'PROTOCOLO CAOS ACTIVADO. ¿QUIÉN HA DEJADO QUE RODOLFO TOQUE ESO?',
  );
  toast(
    'BOTÓN ROJO',
    'Se ha enviado una alerta a Recursos Humanos. Recursos Humanos es Chip.',
  );
  speak(
    'PIXEL',
    '¡No, no, no! Eso no era un botón de prueba. Bueno, ahora sí.',
  );
  window.clearTimeout(state.chaosTimer);
  state.chaosTimer = window.setTimeout(() => {
    room.classList.remove('chaos-mode');
    room.style.filter = '';
    sceneToast('Caos resuelto. Rodolfo asegura que el botón se veía distinto.');
  }, 6500);
});

function startIdleTimer() {
  window.clearTimeout(startIdleTimer.timer);
  startIdleTimer.timer = window.setTimeout(() => {
    if (state.view === 'central' && dialog.hidden && welcomeScreen.hidden)
      speak(
        'CHIP',
        'zzz... Solo cierro los ojos un segundo... el reporte... ya casi...',
      );
  }, 48000);
}
['pointerdown', 'keydown'].forEach((eventName) =>
  document.addEventListener(
    eventName,
    () => {
      if (state.view === 'central') startIdleTimer();
    },
    { passive: true },
  ),
);
startIdleTimer();

const eventLines = [
  [
    'MENSAJE ENTRANTE',
    'Santa: «¿Alguien ha visto mi lista? Estaba en el trineo. Creo.»',
  ],
  [
    'AVISO DE SEGURIDAD',
    'Rodolfo se ha acercado al servidor. Chip ya está de camino.',
  ],
  ['LOGÍSTICA', 'Bombón informa de que quedan galletas. Fuente: Bombón.'],
  ['SISTEMA', 'Pixel reinició el GPS. Esta vez con permiso. Casi.'],
  [
    'ESTADO DEL TURNO',
    'Los ocho renos están listos. Rodolfo está en la oficina. Cuenta como listo.',
  ],
];
let nextEvent = 0;
window.setInterval(() => {
  if (
    state.view !== 'central' ||
    !dialog.hidden ||
    !boot.classList.contains('is-done') ||
    !welcomeScreen.hidden
  )
    return;
  const [title, message] = eventLines[nextEvent % eventLines.length];
  nextEvent += 1;
  toast(title, message);
}, 24000);

let snowKeys = '';
document.addEventListener('keydown', (event) => {
  if (event.key.length === 1)
    snowKeys = `${snowKeys}${event.key.toLowerCase()}`.slice(-5);
  if (snowKeys.endsWith('caos')) {
    $('#red-button').click();
    toast(
      'COMBINACIÓN SECRETA',
      'Modo caos activado. El equipo de soporte ha sido notificado.',
    );
    snowKeys = '';
  }
});

const incidentResponses = [
  'Rodolfo asegura que el GPS se perdió solo. La investigación continúa.',
  'Bombón ha devuelto 3 galletas y las ha apuntado como «hallazgos».',
  'Chip se ha despertado y niega categóricamente la siesta.',
];
$$('.resolve-incident').forEach((button, index) =>
  button.addEventListener('click', () => {
    const card = button.closest('.incident-card');
    const status = $('[data-incident-status]', card);
    if (!card || !status) {
      toast(
        'NO SE PUDO REVISAR',
        'No se encontró el estado de este incidente. Inténtalo de nuevo.',
      );
      return;
    }
    if (status.textContent === 'RESUELTO') {
      toast(
        'INCIDENTE',
        'Este expediente ya está cerrado. Rodolfo no está de acuerdo.',
      );
      return;
    }
    status.textContent = 'RESUELTO';
    status.className = 'state-resolved';
    button.textContent = 'CERRADO ✓';
    button.disabled = true;
    state.incidentCount = Math.max(0, state.incidentCount - 1);
    const remaining = String(state.incidentCount).padStart(2, '0');
    $('#incident-nav-count').textContent = remaining;
    $('#incident-alert-count').textContent = remaining;
    $('#incident-count-label').textContent = `${remaining} INCIDENTES`;
    toast('INCIDENTE RESUELTO', incidentResponses[index]);
  }),
);

const destinations = [
  'Laponia, Finlandia',
  'Reikiavik, Islandia',
  'Nuuk, Groenlandia',
  'Yellowknife, Canadá',
];
let destinationIndex = 0;
let trackerGifts = 8421079;
let trackerDistance = 32804;
let trackerProgress = 68;
function advanceTracker(giftIncrease, distanceIncrease) {
  trackerGifts += giftIncrease;
  trackerDistance += distanceIncrease;
  trackerProgress = Math.min(99, trackerProgress + 1);
  const formattedCount = trackerGifts.toLocaleString('en-US');
  $('#tracker-gifts').textContent = formattedCount;
  $('#gift-stat').textContent = formattedCount;
  $('#tracker-distance').textContent =
    `${trackerDistance.toLocaleString('en-US')} km`;
  $('#mission-progress').textContent = `${trackerProgress}%`;
}
$('#tracker-update').addEventListener('click', () => {
  advanceTracker(1248, 18);
  destinationIndex = (destinationIndex + 1) % destinations.length;
  $('#next-destination').textContent = destinations[destinationIndex];
  toast(
    'INFORME ACTUALIZADO',
    `Ruta recalculada. Próxima parada: ${destinations[destinationIndex]}. El trineo sigue en movimiento.`,
  );
  chirp(580, 0.08);
});
window.setInterval(() => {
  if (state.view !== 'tracker') return;
  advanceTracker(24, 1);
  destinationIndex = (destinationIndex + 1) % destinations.length;
  $('#next-destination').textContent = destinations[destinationIndex];
}, 12000);
$('#map-fullscreen').addEventListener('click', () =>
  $('#pixel-map').closest('.map-card').classList.toggle('is-fullscreen'),
);

$('#check-file').addEventListener('click', () => {
  const button = $('#check-file');
  button.disabled = true;
  $('#report-card').hidden = true;
  $('#file-processing').hidden = false;
  const messages = [
    'Conectando con el archivo polar...',
    'Revisando el registro de galletas...',
    'Consultando con el equipo de Santa...',
    'Verificación completa.',
  ];
  let step = 0;
  const message = $('#processing-message');
  const progress = $('#processing-progress');
  message.textContent = messages[step];
  progress.style.width = '10%';
  const timer = window.setInterval(() => {
    step += 1;
    message.textContent = messages[step];
    progress.style.width = `${step * 30 + 10}%`;
    if (step === messages.length - 1) {
      window.clearInterval(timer);
      window.setTimeout(() => {
        const reports = [
          [
            'APROBADO',
            'Santa tiene buenas referencias tuyas.',
            'Ayudante navideño',
          ],
          [
            'EN REVISIÓN',
            'Te hemos visto mirando los regalos antes de tiempo.',
            'Aprendiz de elfo',
          ],
          [
            'ADVERTENCIA',
            'Consumo excesivo de galletas detectado. Bombón te comprende.',
            'Experto en galletas',
          ],
          [
            'SOSPECHOSO',
            'Tu actividad navideña está siendo investigada. Rodolfo figura como testigo.',
            'Agente polar honorario',
          ],
          [
            'APROBADO',
            'Tu espíritu navideño supera todos los niveles.',
            'Espíritu navideño legendario',
          ],
          [
            'INDETERMINADO',
            'El sistema no puede decidir si eres bueno o simplemente tienes suerte.',
            'Leyenda del Polo Norte',
          ],
        ];
        const result = reports[Math.floor(Math.random() * reports.length)];
        const date = new Date();
        $('#report-date').textContent =
          `ARCHIVO CENTRAL · ${String(date.getDate()).padStart(2, '0')} / ${new Intl.DateTimeFormat('es', { month: 'short' }).format(date).replace('.', '').toUpperCase()} / ${date.getFullYear()}`;
        $('#report-result').textContent = result[0];
        $('#report-quote').textContent = `«${result[1]}»`;
        $('#report-rank').textContent = result[2];
        $('#file-processing').hidden = true;
        $('#report-card').hidden = false;
        button.disabled = false;
        $('#report-card').scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 450);
    }
  }, 650);
});

$('#share-button').addEventListener('click', async () => {
  const shareData = {
    title: 'SANTA.EXE — Operación Navidad',
    text: 'Explora la central del Polo Norte y ayuda a Santa.',
    url: window.location.href,
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name === 'AbortError') return;
      toast(
        'NO SE PUDO COMPARTIR',
        'Copia el enlace desde la barra de direcciones e inténtalo de nuevo.',
      );
    }
    return;
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast('ENLACE COPIADO', '¡Listo! Comparte la central con alguien más.');
      return;
    } catch {
      toast(
        'NO SE PUDO COPIAR',
        'Selecciona y copia el enlace que aparece en pantalla.',
      );
    }
  }
  $('#modal-title').textContent = 'Comparte la experiencia';
  $('#modal-eyebrow').textContent = 'ENLACE DE SANTA.EXE';
  $('#modal-copy').textContent = 'Selecciona y copia este enlace:';
  let linkField = $('#share-link-field');
  if (!linkField) {
    linkField = document.createElement('textarea');
    linkField.id = 'share-link-field';
    linkField.className = 'share-link-field';
    linkField.readOnly = true;
    $('#modal-copy').after(linkField);
  }
  linkField.value = window.location.href;
  $('#modal-backdrop').hidden = false;
  linkField.focus();
  linkField.select();
});

$('#credits-button').addEventListener('click', () =>
  modal(
    'Créditos del Polo Norte',
    'Una experiencia navideña original hecha con Astro, JavaScript, SVG y mucho chocolate caliente.\n\nPersonajes: Chip, Pixel, Bombón, Rodolfo y Santa.\nArte: sprites SVG originales, dibujados a mano para esta aventura.\nMúsica: sintetizada al vuelo en tu navegador, solo si la activas.',
  ),
);

let audioOn = false;
$('#sound-toggle').addEventListener('click', () => {
  audioOn = !audioOn;
  state.audio = audioOn;
  $('#sound-toggle').setAttribute('aria-pressed', String(audioOn));
  $('#sound-toggle').setAttribute(
    'aria-label',
    audioOn ? 'Silenciar sonidos' : 'Activar sonidos',
  );
  $('#sound-toggle').firstChild.textContent = audioOn ? '♫' : '♪';
  if (audioOn) {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      audioOn = false;
      state.audio = false;
      $('#sound-toggle').setAttribute('aria-pressed', 'false');
      $('#sound-toggle').setAttribute('aria-label', 'Activar sonidos');
      $('#sound-toggle').firstChild.textContent = '♪';
      toast(
        'AUDIO NO DISPONIBLE',
        'Este navegador no permite sintetizar sonidos. El resto de la experiencia funciona sin audio.',
      );
      return;
    }
    state.audioContext ??= new AudioContextConstructor();
    chirp(660, 0.1);
    const melody = [392, 494, 587, 494, 440, 523, 659, 587];
    state.musicTimer = window.setInterval(() => {
      chirp(melody[state.musicStep % melody.length], 0.14);
      state.musicStep += 1;
    }, 600);
    toast(
      'AUDIO ACTIVADO',
      'Sonidos chiptune locales. No se reproduce música sin tu permiso.',
    );
  } else {
    window.clearInterval(state.musicTimer);
    state.musicTimer = 0;
  }
});
function chirp(frequency, duration) {
  if (!state.audio || !state.audioContext) return;
  const oscillator = state.audioContext.createOscillator();
  const gain = state.audioContext.createGain();
  oscillator.type = 'square';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.035, state.audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    state.audioContext.currentTime + duration,
  );
  oscillator.connect(gain);
  gain.connect(state.audioContext.destination);
  oscillator.start();
  oscillator.stop(state.audioContext.currentTime + duration);
}

const roomClock = $('#room-clock');
function updateClock() {
  const now = new Date();
  roomClock.textContent = `23:${String((now.getMinutes() + 59) % 60).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}
updateClock();
window.setInterval(updateClock, 1000);

const runnerCanvas = $('#runner-canvas');
const catchCanvas = $('#catch-canvas');
let runner = null;
let catcher = null;

function resizeCanvas(canvas) {
  if (!canvas) return;
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const width = Math.round(
    bounds.width * Math.min(window.devicePixelRatio || 1, 2),
  );
  const height = Math.round(
    bounds.height * Math.min(window.devicePixelRatio || 1, 2),
  );
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    const game = canvas === runnerCanvas ? runner : catcher;
    if (game?.active) game.draw();
  }
}
window.addEventListener('resize', () => {
  resizeCanvas(runnerCanvas);
  resizeCanvas(catchCanvas);
});

function drawPixelPerson(ctx, x, y, color, size = 5) {
  ctx.fillStyle = '#10251f';
  ctx.fillRect(x + size, y, size * 3, size);
  ctx.fillRect(x, y + size, size * 5, size * 4);
  ctx.fillRect(x + size, y + size * 5, size, size * 2);
  ctx.fillRect(x + size * 3, y + size * 5, size, size * 2);
  ctx.fillStyle = color;
  ctx.fillRect(x + size, y + size, size * 3, size * 2);
  ctx.fillStyle = '#eab48e';
  ctx.fillRect(x + size, y + size * 3, size * 3, size);
  ctx.fillStyle = '#fff4df';
  ctx.fillRect(x + size, y + size * 4, size * 3, size);
}

function startRunner() {
  resizeCanvas(runnerCanvas);
  const ctx = runnerCanvas.getContext('2d');
  const world = { w: 540, h: 250 };
  runner = {
    active: true,
    x: 34,
    y: 170,
    vy: 0,
    score: 0,
    keys: new Set(),
    last: 0,
    elapsed: 0,
    gifts: [{ x: 134 }, { x: 216 }, { x: 310 }, { x: 400 }, { x: 485 }].map(
      (item, index) => ({ ...item, y: 188 - (index % 2) * 55, got: false }),
    ),
    draw() {
      const sx = runnerCanvas.width / world.w;
      const sy = runnerCanvas.height / world.h;
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      ctx.clearRect(0, 0, world.w, world.h);
      ctx.fillStyle = '#18364a';
      ctx.fillRect(0, 0, world.w, world.h);
      ctx.fillStyle = '#dce9df';
      for (let i = 0; i < 13; i += 1)
        ctx.fillRect((i * 53 + 11) % world.w, (i * 37 + 8) % 115, 3, 3);
      ctx.fillStyle = '#294838';
      ctx.fillRect(0, 205, world.w, 45);
      ctx.fillStyle = '#e7d4a9';
      ctx.fillRect(0, 205, world.w, 5);
      for (let i = 0; i < 12; i += 1) {
        ctx.fillStyle = i % 2 ? '#496d49' : '#34553e';
        ctx.fillRect(i * 52, 180 - (i % 3) * 10, 25, 30);
      }
      runner.gifts.forEach((gift) => {
        if (gift.got) return;
        ctx.fillStyle = '#d94b45';
        ctx.fillRect(gift.x, gift.y, 13, 13);
        ctx.fillStyle = '#f2c879';
        ctx.fillRect(gift.x + 5, gift.y, 3, 13);
        ctx.fillRect(gift.x, gift.y + 5, 13, 3);
      });
      drawPixelPerson(ctx, runner.x, runner.y, '#1d9a69', 5);
    },
  };
  $('#runner-start').hidden = true;
  $('#runner-score').hidden = false;
  const tick = (time) => {
    if (!runner?.active) return;
    const dt = Math.min((time - (runner.last || time)) / 1000, 0.04);
    runner.last = time;
    runner.elapsed += dt;
    const speed = 120 * dt;
    if (runner.keys.has('left') || runner.keys.has('ArrowLeft'))
      runner.x = Math.max(0, runner.x - speed);
    if (runner.keys.has('right') || runner.keys.has('ArrowRight'))
      runner.x = Math.min(world.w - 30, runner.x + speed);
    runner.vy += 430 * dt;
    runner.y = Math.min(170, runner.y + runner.vy * dt);
    if (runner.y >= 170) runner.vy = 0;
    runner.gifts.forEach((gift) => {
      if (
        !gift.got &&
        Math.abs(runner.x - gift.x) < 21 &&
        Math.abs(runner.y - gift.y) < 25
      ) {
        gift.got = true;
        runner.score += 1;
        $('#runner-score b').textContent = String(runner.score);
        chirp(760, 0.07);
      }
    });
    runner.draw();
    if (runner.score >= 5 || runner.elapsed >= 45) {
      runner.active = false;
      $('#runner-start').hidden = false;
      $('#runner-start strong').textContent =
        runner.score >= 5 ? '¡MISIÓN COMPLETADA!' : '¡BUEN INTENTO, CHIP!';
      $('#runner-start span').textContent =
        `${runner.score} de 5 regalos recuperados. ${runner.score >= 5 ? 'Santa te debe una galleta.' : '¡Inténtalo otra vez!'}`;
      $('#runner-play').textContent = 'JUGAR DE NUEVO';
      updateRecord(runner.score);
      if (runner.score >= 5)
        toast(
          '¡MISIÓN COMPLETADA!',
          'Cinco regalos recuperados. Chip ha solicitado un aumento.',
        );
      return;
    }
    requestAnimationFrame(tick);
  };
  runner.draw();
  requestAnimationFrame(tick);
}

function runnerAction(action, pressed) {
  if (!runner?.active) return;
  if (action === 'jump' && pressed && runner.y >= 169) runner.vy = -260;
  if (action === 'left' || action === 'right') {
    if (pressed) runner.keys.add(action);
    else runner.keys.delete(action);
  }
}
$('#runner-play').addEventListener('click', startRunner);
$$('[data-runner]').forEach((button) => {
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    runnerAction(button.dataset.runner, true);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((name) =>
    button.addEventListener(name, () =>
      runnerAction(button.dataset.runner, false),
    ),
  );
});
document.addEventListener('keydown', (event) => {
  if (!runner?.active || state.view !== 'arcade') return;
  if (['ArrowLeft', 'ArrowRight', ' '].includes(event.key))
    event.preventDefault();
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    runner.keys.add(event.key);
  if (event.key === ' ' && runner.y >= 169) runner.vy = -260;
});
document.addEventListener('keyup', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    runner?.keys.delete(event.key);
});

function startCatch() {
  resizeCanvas(catchCanvas);
  const ctx = catchCanvas.getContext('2d');
  catcher = {
    active: true,
    score: 0,
    seconds: 30,
    last: 0,
    items: [],
    spawn: 0,
    time: 0,
    draw() {
      const w = 540;
      const h = 250;
      ctx.setTransform(
        catchCanvas.width / w,
        0,
        0,
        catchCanvas.height / h,
        0,
        0,
      );
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#152d3a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#eaf0e4';
      for (let i = 0; i < 19; i += 1)
        ctx.fillRect((i * 41 + 17) % w, (i * 31 + 9) % 200, 3, 3);
      ctx.fillStyle = '#326047';
      ctx.fillRect(0, 216, w, 34);
      catcher.items.forEach((item) => {
        ctx.font = '22px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle =
          item.kind === 'gift'
            ? '#d94b45'
            : item.kind === 'cookie'
              ? '#f2c879'
              : '#fff4df';
        ctx.fillText(
          item.kind === 'gift' ? '▣' : item.kind === 'cookie' ? '●' : '×',
          item.x,
          item.y,
        );
      });
      drawPixelPerson(ctx, 245, 180, '#9a5938', 5);
    },
  };
  $('#catch-start').hidden = true;
  $('#catch-score').hidden = false;
  const tick = (time) => {
    if (!catcher?.active) return;
    const dt = Math.min((time - (catcher.last || time)) / 1000, 0.05);
    catcher.last = time;
    catcher.time += dt;
    catcher.spawn += dt;
    if (catcher.spawn > Math.max(0.45, 1.2 - catcher.time / 35)) {
      catcher.spawn = 0;
      const pattern = ['gift', 'cookie', 'gift', 'sock'];
      catcher.items.push({
        x: 26 + Math.random() * 488,
        y: -8,
        kind: pattern[Math.floor(Math.random() * pattern.length)],
        speed: 48 + catcher.time * 2,
      });
    }
    catcher.items.forEach((item) => {
      item.y += item.speed * dt;
    });
    catcher.items = catcher.items.filter((item) => item.y < 240);
    const remaining = Math.max(0, 30 - catcher.time);
    $('#catch-score b').textContent = String(catcher.score);
    $('#catch-score span').textContent = `${Math.ceil(remaining)}s`;
    catcher.draw();
    if (remaining <= 0) {
      catcher.active = false;
      $('#catch-start').hidden = false;
      $('#catch-start strong').textContent = '¡TURNO TERMINADO!';
      $('#catch-start span').textContent =
        `Rodolfo atrapó ${catcher.score} puntos y un calcetín que no era suyo.`;
      $('#catch-play').textContent = 'JUGAR OTRA VEZ';
      updateRecord(catcher.score);
      toast(
        'PUNTUACIÓN FINAL',
        `Rodolfo atrapó ${catcher.score} puntos. Se quedó con un calcetín.`,
      );
      return;
    }
    requestAnimationFrame(tick);
  };
  catcher.draw();
  requestAnimationFrame(tick);
}
$('#catch-play').addEventListener('click', startCatch);
catchCanvas.addEventListener('click', (event) => {
  if (!catcher?.active) return;
  const rect = catchCanvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 540;
  const y = ((event.clientY - rect.top) / rect.height) * 250;
  let nearest = -1;
  let distance = 28;
  catcher.items.forEach((item, index) => {
    const candidate = Math.hypot(item.x - x, item.y - y);
    if (candidate < distance) {
      nearest = index;
      distance = candidate;
    }
  });
  if (nearest < 0) return;
  const [item] = catcher.items.splice(nearest, 1);
  catcher.score = Math.max(0, catcher.score + (item.kind === 'sock' ? -5 : 10));
  chirp(item.kind === 'sock' ? 170 : 700, 0.06);
});
catchCanvas.addEventListener('keydown', (event) => {
  if (event.key === ' ' && catcher?.active && catcher.items.length) {
    event.preventDefault();
    catcher.score = Math.max(
      0,
      catcher.score + (catcher.items[0].kind === 'sock' ? -5 : 10),
    );
    catcher.items.shift();
  }
});
catchCanvas.tabIndex = 0;
catchCanvas.setAttribute('role', 'button');
catchCanvas.setAttribute(
  'aria-label',
  'Zona de juego. Pulsa espacio para atrapar el objeto que cae.',
);

function updateRecord(score) {
  const previous = Number(sessionStorage.getItem('santa-exe-record') || '0');
  if (score <= previous) return;
  sessionStorage.setItem('santa-exe-record', String(score));
  $('#arcade-record').textContent = `${score} PUNTOS`;
}
const oldRecord = Number(sessionStorage.getItem('santa-exe-record') || '0');
if (oldRecord) $('#arcade-record').textContent = `${oldRecord} PUNTOS`;

const savedCollectibles = state.collected.size;
$('#collect-count').textContent = String(savedCollectibles);
$('#room-collect').textContent = `${savedCollectibles} / ${COLLECTIBLE_TOTAL}`;
$('#collect-meter').style.width = `${Math.min(100, (savedCollectibles / COLLECTIBLE_TOTAL) * 100)}%`;
