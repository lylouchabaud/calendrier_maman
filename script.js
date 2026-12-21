// ======================================
// CALENDRIER DE L'AVENT POUR MAMAN ❤️
// ======================================

const PASSWORD = "maman";
let MODE_TEST = false; // Mis à false pour débloquer les cases selon la date réelle

const surprises = {
  1: {
    icon: "🎄",
    title: "C'est parti !",
    content: "Coucou maman ❤️ ! Ça y est, le mois de décembre commence enfin. J'espère que tu es prête pour 24 jours de petites surprises, de souvenirs et d'amour rien qu'à toi. Ouvre les cases au fil des jours et profite bien de ton calendrier ! Je t'aime fort fort fort 🥰✨"
  },
  2: {
    icon: "📸",
    title: "Souvenirs n°1",
    content: "Deux petites photos qui remontent au 31 décembre 2016 ! Bonne journée, je t'aime ❤️ (Clique sur une photo pour l'agrandir !)\n\n" +
             "<div style='display: flex; gap: 12px; justify-content: center; margin-top: 15px; flex-wrap: wrap;'>" +
             "<img src='https://i.postimg.cc/G29VHsjt/IMG-7328.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 1'>" +
             "<img src='https://i.postimg.cc/Bn1rCDWL/IMG-7576.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 2'>" +
             "</div>"
  },
  7: {
    icon: "❤️",
    title: "Petit mot du jour !",
    content: "Coucou maman ❤️, j'espère que tu vas passer une bonne journée ! On se voit ce soir ! Plein de bisous, je t'aime ❤️🥰"
  },
  4: {
    icon: "🧩",
    title: "Énigme n°1 : Le mystère des chocolats",
    content: "À 21 h, Stéphanie découvre Kevin inconscient sur le canapé, à côté d'une boîte de chocolats vide. Sur la table, un mot : « Le coupable a encore frappé. »\n\nLes suspects racontent :\n- Stéphanie : « Je préparais le dîner. »\n- Lylou : « Je regardais une série dans ma chambre. »\n- Mya : « Je jouais avec Oslo. »\n- Kevin, qui reprend ses esprits : « Je n’ai mangé aucun chocolat ! »\n\nLes indices :\n1. Kevin a du chocolat sur les doigts.\n2. Oslo a du chocolat sur le museau.\n3. La boîte était posée sur une étagère trop haute pour que le lapin Myranda puisse l’atteindre.\n\nQuestion : qui a probablement mangé les chocolats ?",
    solution: "Kevin ! Il a du chocolat sur les doigts et nie en avoir mangé. Oslo en a aussi sur le museau, mais il a pu simplement lécher les doigts de Kevin !"
  },
  5: {
    icon: "🌟",
    title: "3 choses que j'adore chez toi",
    content: "1. Ta gentillesse.\n2. Ton amour envers nous.\n3. Tes petits plats faits maison. ❤️\n\n💬 Et surtout j'adore que tu sois ma maman évidemment 🥰"
  },
  6: {
    icon: "😂",
    title: "Un souvenir drôle",
    content: "Je pense qu'un souvenir que l'on n'oubliera jamais est celui du café d'Espagne quand on est partis tous les 4 en 2025. Le moment où tu as pris la commande avec la serveuse... Je n'ai jamais autant ri de ma vie ! 😂😂😂😂"
  },
  3: {
    icon: "💖",
    title: "Un doux message",
    content: "Maman, je voulais juste te rappeler que tu es la meilleure ! Sans toi je n'aurais pas mon pancake du matin, mes vêtements resteraient dans la salle de bain chaque soir et ne seraient pas repassés... Bref, t'es la meilleure maman du monde ! ❤️"
  },
  8: {
    icon: "✨",
    title: "Un petit souvenir de nous deux",
    content: "Je me rappelle de notre session de massage qu'on a faite toutes les deux en vacances à la montagne. Un moment rien qu'avec toi et j'espère qu'on le refera dans le futur 🥰 Bisous, bonne journée !"
  },
  9: {
    icon: "📸",
    title: "Souvenirs n°2",
    content: "Des petites photos de nous 4 qui remontent au 2 avril 2015 ! Bonne journée, je t'aime ❤️ (Clique sur une photo pour l'agrandir !)\n\n" +
             "<div style='display: flex; gap: 12px; justify-content: center; margin-top: 15px; flex-wrap: wrap;'>" +
             "<img src='https://i.postimg.cc/RZMPWHS4/IMG-1605.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 1'>" +
             "<img src='https://i.postimg.cc/SRh6HBjj/IMG-1624.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 2'>" +
             "</div>"
  },
  10: {
    icon: "💌",
    title: "Un mot doux",
    content: "Coucou maman ❤️, sache que ce soir je m'engage à faire à manger ! J'espère que le repas sera simple à faire 😅 Bisous, je t'aime ❤️"
  },
  11: {
    icon: "🤣",
    title: "Souvenir drôle 🤣",
    content: "Je pense qu'en souvenirs drôles, tu nous sors des pépites maman ❤️😅. Mais je pense que j'oublierai jamais ta fameuse phrase (c'est une leçon de vie 🤣) que tu nous as sortie à table... S'il te plaît maman, continue de nous faire rire comme ça 🤣 ❤️. Bisous, je t'aime, bonne journée !"
  },
  12: {
    icon: "🌟",
    title: "Les 3 choses que j'adore faire avec toi",
    content: "1. Nos virées en voiture rien que toutes les deux.\n" +
             "2. Quand on a des discussions sérieuses ou profondes.\n" +
             "3. Regarder des séries ensemble.\n\n" +
             "💬 Merci d'être la maman fantastique que tu es ! ❤️"
  },
  13: {
    icon: "🌟",
    title: "Un petit mot doux",
    content: "Aujourd'hui, maman, on est dimanche : c'est petit déjeuner au lit ! Je te prépare ton petit déj 😁 Bisous 😘"
  },
  14: {
    icon: "📸",
    title: "Souvenirs n°3",
    content: "Des petites photos qui remontent à septembre 2018 ! Bonne journée, je t'aime ❤️ (Clique sur une photo pour l'agrandir !)\n\n" +
             "<div style='display: flex; gap: 12px; justify-content: center; margin-top: 15px; flex-wrap: wrap;'>" +
             "<img src='https://i.postimg.cc/W47TMrrH/IMG-3075.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 1'>" +
             "<img src='https://i.postimg.cc/K8S2wQDg/IMG-3095.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 2'>" +
             "</div>"
  },
  20: {
    icon: "🥐",
  title: "Matin du dimanche",
  content: "Coucou maman, bon dimanche ! Pas de réveil pressé aujourd'hui, profite de ta matinée tranquille. Bisous !"
  }, 
  16: {
    icon: "🌟",
    title: "Un compliment sincère",
    content: "Coucou maman ❤️, Sache que faire la course avec toi à chaque fois qu'on mes boutons de draps est une réel compétition à mes yeux 🤣! Plein de bisous 😘 Je t'aime ❤️"
  },
  17: {
  icon: "🥰",
  title: "Merci maman",
  content: "Maman, merci pour tout ce que tu fais pour nous chaque jour. Tu es géniale, je t'aime très fort ! ❤️✨"
  },
  18: {
    icon: "❤️",
    title: "Un petit mot",
    content: "Coucou maman ❤️ !\n\n" +
             "Petit rappel du matin : t'es la meilleure maman du monde ! Passe une excellente journée. Plein de bisous 😘\n\n" +
             "Plein de gros bisous, je t'aime fort 😘"
  },
  19: {
    icon: "📸",
    title: "Souvenirs n°4",
    content: "Un petit souvenir qui vient du 12 février 2015 au Portugal ! Bonne journée, je t'aime ❤️ (Clique sur une photo pour l'agrandir !)\n\n" +
             "<div style='display: flex; gap: 12px; justify-content: center; margin-top: 15px; flex-wrap: wrap;'>" +
             "<img src='https://i.postimg.cc/BZjtGY2J/IMG-1060.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 1'>" +
             "<img src='https://i.postimg.cc/8PW577y2/IMG-1062.jpg' class='zoomable-photo' style='width: 45%; max-width: 150px; aspect-ratio: 1/1; object-fit: cover; border-radius: 8px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 2'>" +
             "</div>"
  },
  15: {
    icon: "🌟",
    title: "Les 3 choses que je préfère chez toi",
    content: "1. Ton flair d'enfer : tu sais toujours quand quelque chose ne va pas, même à distance.\n" +
             "2. Ta cuisine : personne ne reproduit tes plats avec la même touche de douceur \n" +
             "3. Ta force de caractère : elle m'inspire énormément pour l'avenir 🤣🤣🤣\n\n" +
             "💬 Bref, t'es tout simplement la meilleure maman du monde ! ✨"
  },
  21: {
    icon: "🌟",
    title: "Si je devais te décrire en 3 mots❤️",
    content: "1. Parfaite ! Car tu es une maman parfaite \n" +
             "2. Incroyable ! Car tu es la maman la plus cool et gentille sur terre \n" +
             "3. Reine du dernier mot ! Car tu veux toujours avoir le dernier mot dans une discution 🤣 \n\n" +
             "💬 Malgré ton caractère, ton envie d'avoir toujours le dernier mot , tu restes une maman exceptionnelle. Ne change jamais, parce que tu es incroyable et que je n'aurais pas pu rêver meilleure maman que toi. Je t'aime fort. ❤️"
  },
  22: {
    icon: "🤣",
    title: "Si tu étais un personnage de film, tu serais…",
    content: "Si tu étais un personnage de film, tu ressemblerais a Natalie Portman ou Ana de Armas, mais tu serais Cruella(avec emma stone) pour le caractère et Mary Poppins parce que tu veux toujours que les choses sont parfaitement faites🤣🤣🤣, je t'aime bisosus ❤️"
  },
  23: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  24: {
    icon: "🎁",
    title: "Joyeux Noël Maman !",
    content: "Joyeux Noël maman ! ❤️ J'espère que ce calendrier t'aura plu ? Pour cette dernière case, voici toutes nos photos de Noël tous les 4 ! De 2014 à 2025 ! J'espère que ce mini album va te plaire. (Clique sur l'une d'elles pour l'agrandir) ✨\n\n💬 Quel a été ton moment préféré dans ce calendrier ?\n\n" +
             "<div style='display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 15px;'>" +
             "<img src='https://i.postimg.cc/HLKD02nX/IMG-0244.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 1'>" +
             "<img src='https://i.postimg.cc/Jz499gB0/IMG-4240.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 2'>" +
             "<img src='https://i.postimg.cc/ncZ81MFG/IMG-1707.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 3'>" +
             "<img src='https://i.postimg.cc/6qrkXx0H/IMG-1477.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 4'>" +
             "<img src='https://i.postimg.cc/d0hg0yBg/IMG-7053.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 5'>" +
             "<img src='https://i.postimg.cc/KYCw38ps/IMG-20191224-185046.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 6'>" +
             "<img src='https://i.postimg.cc/vZNSCmyy/IMG-20201128-171430.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 7'>" +
             "<img src='https://i.postimg.cc/ZRr79FdJ/IMG-20211224-181202.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 8'>" +
             "<img src='https://i.postimg.cc/dQjNw6Fp/IMG-20221224-194407-1.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 9'>" +
             "<img src='https://i.postimg.cc/6p5sSK5b/IMG-20261125-WA0000.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 10'>" +
             "<img src='https://i.postimg.cc/Dz9M23F6/IMG-20261125-WA0001.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 11'>" +
             "<img src='https://i.postimg.cc/gjdtZyx7/IMG-20261125-WA0002.jpg' class='zoomable-photo' style='width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 6px; border: 1px solid #f4c96b44; cursor: pointer;' alt='Photo 12'>" +
             "</div>"
  },
  25: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  26: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  27: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  28: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  29: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  "30: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
  31: {
    icon: "🎄",
    title: "Presque Noël !",
    content: "Demain c'est le grand jour ! La dernière surprise t'attend demain matin, j'espère qu'elle te plaira !... Je t'aime fort ! ❤️"
  },
};

const loginScreen = document.getElementById("login-screen");
const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const site = document.getElementById("site");

const calendarGrid = document.getElementById("calendar-grid");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");

const modal = document.getElementById("surprise-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const closeModalButton = document.getElementById("close-modal");
const modalOkButton = document.getElementById("modal-ok");
const modalIcon = document.getElementById("modal-icon");
const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");

const snowContainer = document.getElementById("snow");
const effectsContainer = document.getElementById("effects");

// Modale d'agrandissement d'image (support tactile amélioré)
const imageZoomModal = document.createElement("div");
imageZoomModal.id = "image-zoom-modal";
imageZoomModal.className = "hidden";
imageZoomModal.style.cssText = "position: fixed; inset: 0; background: rgba(0,0,0,0.85); display: flex; align-items: center; justify-content: center; z-index: 9999; cursor: pointer; padding: 20px;";
imageZoomModal.innerHTML = `<img id="zoomed-image" style="max-width: 90%; max-height: 90%; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); object-fit: contain;">`;
document.body.appendChild(imageZoomModal);

const zoomedImgElement = document.getElementById("zoomed-image");
imageZoomModal.addEventListener("click", () => {
  imageZoomModal.classList.add("hidden");
});

function getToday() {
  if (MODE_TEST) {
    return 24;
  }

  const now = new Date();
  if (now.getMonth() < 11) return 0;
  if (now.getMonth() > 11) return 24;
  return Math.min(now.getDate(), 24);
}

// Mélange aléatoire à CHAQUE chargement de page
function dailySeed() {
  if (MODE_TEST) {
    return 12345;
  }
  return Math.floor(Math.random() * 1000000);
}

function seededRandomGenerator(seed) {
  let state = seed;
  return function () {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function getShuffledDays() {
  const days = Array.from({ length: 24 }, (_, index) => index + 1);
  const random = seededRandomGenerator(dailySeed());

  for (let i = days.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [days[i], days[j]] = [days[j], days[i]];
  }
  return days;
}

function getOpenedDays() {
  try {
    const saved = JSON.parse(localStorage.getItem("pourMamanOpenedDays") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveOpenedDay(day) {
  const openedDays = getOpenedDays();
  if (!openedDays.includes(day)) {
    openedDays.push(day);
    try {
      localStorage.setItem("pourMamanOpenedDays", JSON.stringify(openedDays));
    } catch (error) {}
  }
}

function createCalendar() {
  calendarGrid.replaceChildren();

  const today = getToday();
  const openedDays = getOpenedDays();
  const shuffledDays = getShuffledDays();
  
  const randomColorGen = seededRandomGenerator(dailySeed() + 999);
  const colorClasses = ["color-red", "color-green", "color-blue"];

  shuffledDays.forEach((day) => {
    const isLocked = day > today;
    const isOpened = openedDays.includes(day);

    const button = document.createElement("button");
    button.type = "button";
    
    const randomColor = colorClasses[Math.floor(randomColorGen() * colorClasses.length)];
    button.className = `day-card ${randomColor}`;

    if (isLocked) {
      button.classList.add("is-locked");
      button.disabled = true;
    }

    if (isOpened) {
      button.classList.add("is-opened");
    }

    button.setAttribute(
      "aria-label",
      isLocked ? `Jour ${day}, encore fermé` : `Ouvrir la surprise du jour ${day}`
    );

    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = String(day).padStart(2, "0");

    const symbol = document.createElement("span");
    symbol.className = "day-symbol";
    symbol.textContent = isLocked ? "🔒" : isOpened ? "♥" : "✦";

    button.append(number, symbol);

    if (!isLocked) {
      button.addEventListener("click", () => openSurprise(day));
    }

    calendarGrid.appendChild(button);
  });

  updateProgress();
}

function updateProgress() {
  const openedDays = getOpenedDays();
  const count = openedDays.length;

  progressText.textContent = `${count} / 24 cases`;
  progressBar.style.width = `${Math.min((count / 24) * 100, 100)}%`;
}

function openSurprise(day) {
  if (day > getToday()) return;

  const surprise = surprises[day];
  if (!surprise) return;

  modalIcon.textContent = surprise.icon;
  modalDay.textContent = `SURPRISE DU ${day} DÉCEMBRE`;
  modalTitle.textContent = surprise.title;

  if (surprise.solution) {
    modalContent.innerHTML = `
      <div style="white-space: pre-line; text-align: left;">${surprise.content}</div>
      <button id="reveal-solution-btn" class="secondary-button" style="margin-top: 20px; background: #28785c; color: white; width: 100%;">🔍 Voir la solution</button>
      <div id="solution-box" class="hidden" style="margin-top: 15px; padding: 15px; background: #071426; border-radius: 12px; border: 1px solid #f4c96b44; text-align: left;">
        <strong>💡 Solution :</strong> <span style="color: #f4c96b;">${surprise.solution}</span>
      </div>
    `;
  } else {
    modalContent.innerHTML = `<div style="white-space: pre-line;">${surprise.content}</div>`;
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  const photos = modalContent.querySelectorAll(".zoomable-photo");
  photos.forEach((photo) => {
    photo.addEventListener("click", (e) => {
      e.stopPropagation();
      zoomedImgElement.src = photo.src;
      imageZoomModal.classList.remove("hidden");
    });
  });

  const revealBtn = document.getElementById("reveal-solution-btn");
  if (revealBtn) {
    revealBtn.addEventListener("click", () => {
      document.getElementById("solution-box").classList.remove("hidden");
      revealBtn.style.display = "none";
    });
  }

  saveOpenedDay(day);
  updateProgress();
  createCalendar();
  launchConfetti();

  closeModalButton.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// CORRECTION MOBILE DE LA SAISIE DU MOT DE PASSE
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Retire les espaces automatiques et ignore les majuscules sur téléphone
  const inputClean = passwordInput.value.trim().toLowerCase();

  if (inputClean === PASSWORD) {
    loginError.textContent = "";
    loginScreen.classList.add("hidden");
    site.classList.remove("hidden");
    
    const todayNum = getToday();
    const heroTextElement = document.querySelector(".hero-text");
    if (todayNum >= 1 && todayNum <= 24) {
      heroTextElement.innerHTML = `Aujourd'hui on est le ${todayNum} décembre...<br><strong>Ouvre ta case du jour ! ✨</strong>`;
    } else {
      heroTextElement.innerHTML = "Chaque jour cache une petite surprise. Ouvre les cases au fil de décembre !";
    }

    createCalendar();
    passwordInput.value = "";
  } else {
    loginError.textContent = "Ce n'est pas le bon mot de passe. Réessaie ❤️";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

const toggleAdminBtn = document.getElementById("toggle-admin-btn");
const adminPanel = document.getElementById("admin-panel");
const adminForm = document.getElementById("admin-form");
const adminPassword = document.getElementById("admin-password");
const adminActions = document.getElementById("admin-actions");
const adminError = document.getElementById("admin-error");
const unlockAllBtn = document.getElementById("unlock-all-btn");
const lockAllBtn = document.getElementById("lock-all-btn");
const resetProgressBtn = document.getElementById("reset-progress-btn");

toggleAdminBtn.addEventListener("click", () => {
  adminPanel.classList.toggle("hidden");
});

adminForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputCleanAdmin = adminPassword.value.trim().toLowerCase();

  if (inputCleanAdmin === "lylou") {
    adminError.textContent = "";
    adminForm.classList.add("hidden");
    adminActions.classList.remove("hidden");
  } else {
    adminError.textContent = "Mauvais mot de passe !";
    adminPassword.value = "";
  }
});

unlockAllBtn.addEventListener("click", () => {
  MODE_TEST = true;
  const allDays = Array.from({ length: 24 }, (_, i) => i + 1);
  localStorage.setItem("pourMamanOpenedDays", JSON.stringify(allDays));
  createCalendar();
  alert("✨ Toutes les cases ont été débloquées et ouvertes !");
});

lockAllBtn.addEventListener("click", () => {
  MODE_TEST = false;
  localStorage.removeItem("pourMamanOpenedDays");
  createCalendar();
  alert("🔒 Calendrier verrouillé en mode réel ! Les cases se débloqueront selon la vraie date.");
});

resetProgressBtn.addEventListener("click", () => {
  localStorage.removeItem("pourMamanOpenedDays");
  createCalendar();
  alert("🔄 L'historique d'ouverture des cases a été réinitialisé.");
});

closeModalButton.addEventListener("click", closeModal);
modalOkButton.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (!imageZoomModal.classList.contains("hidden")) {
      imageZoomModal.classList.add("hidden");
    } else if (!modal.classList.contains("hidden")) {
      closeModal();
    }
  }
});

function createSnowflake() {
  if (snowContainer.childElementCount > 45) return;

  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.5 ? "•" : "❄";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  flake.style.animationDuration = `${5 + Math.random() * 8}s`;

  snowContainer.appendChild(flake);
  flake.addEventListener("animationend", () => flake.remove());
}

setInterval(createSnowflake, 450);

function launchConfetti() {
  const symbols = ["❤️", "✨", "❄️", "⭐"];
  for (let i = 0; i < 16; i++) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDuration = `${2 + Math.random() * 2}s`;

    effectsContainer.appendChild(confetti);
    confetti.addEventListener("animationend", () => confetti.remove());
  }
}

// Gestion du clic sur le nouveau bouton d'information de la page d'accueil
const infoBtn = document.getElementById("info-btn");
const infoBox = document.getElementById("info-box");

if (infoBtn && infoBox) {
  infoBtn.addEventListener("click", () => {
    infoBox.classList.toggle("hidden");
  });
}

// Enregistrement du Service Worker pour permettre l'installation PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(() => console.log("Service Worker enregistré avec succès !"))
      .catch((err) => console.log("Erreur Service Worker :", err));
  });
}
function openLockedMessage(day) {
  modalIcon.textContent = "🤫";
  modalDay.textContent = `CASE N°${day}`;
  modalTitle.textContent = "Pas si vite maman !";
  modalContent.innerHTML = `<div style="white-space: pre-line;">Cette case garde encore son secret pour le moment... Continue de chercher ou reviens au bon jour ! ❤️✨</div>`;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  closeModalButton.focus();
}
if (isLocked) {
      button.classList.add("is-locked-hidden");
    }

    if (isOpened) {
      button.classList.add("is-opened");
    }

    button.setAttribute(
      "aria-label",
      `Case mystère numéro ${day}`
    );

    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = String(day).padStart(2, "0");

    const symbol = document.createElement("span");
    symbol.className = "day-symbol";
    symbol.textContent = isOpened ? "♥" : "✦";

    button.append(number, symbol);

    button.addEventListener("click", () => {
      if (isLocked) {
        openLockedMessage(day);
      } else {
        openSurprise(day);
      }
    });
