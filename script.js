

const AUDIO_FILES = {
  ambient: "audio/ambient.mp3", // optional looping atmosphere
  click: "audio/ambient.mp3"      // optional short interaction sound
};

const scenes = [
  {
    id:"dream", title:"The Dream", image:"images/dream-gate.jpg",
    poem:`One day, I'll fly high and high;
    \nHigh enough to reach heaven.`,
    links:["shadows","garden","door"],
    hotspots:[
      {x:72,y:28,label:"The Door",text: `I urge to be freed, 
        And so I plead `,memory:"The door — A small light remained, even when the path disappeared."},
      {x:48,y:54,label:"The Light",text: `Within a dream , I see myself;  

Full of joy, full of crimson`,memory:"The light — Perhaps leaving and returning are the same movement."},
      {x:22,y:72,label:"The Grass",text: `The hopes are false; 

        like stars on the grass `,memory:"The Grass — A door can exist long before we are ready to enter."}
    ]
  },
  {
    id:"shadows", title:"The Shadows", image:"images/shadow-forest.jpg",
    poem:`The dream is all I recall.
    \nI close my eyes.
    \nWith nothing to be seen,
    \nExcept for the shadows following me. `, 
   
    links:["path","voice","dream"],
    hotspots:[
      {x:28,y:57,label:"A long shadow",text:"It stretches when you move closer, as though distance is the only thing keeping it alive.",memory:"The shadow — Some memories follow without asking to be remembered."},
      {x:70,y:42,label:"A broken branch",text:"The branch points backwards. The forest may be warning you, or inviting you.",memory:"The branch — A direction can be both warning and invitation."}
    ]
  },
  {
    id:"path", title:"The Path Home", image:"images/forest-path.jpg",
    poem:`The blurry vision finally finds,
    \nThe path to the home that I yearn for.
    \nAs my eyes find heaven's door;
    \nStaring blankly without blinking,
    \nAs if scared of losing sight.`,
    links:["forest","fields","voice","garden"],
    hotspots:[
      {x:51,y:67,label:"Footprints",text:"Two sets of footprints appear in the dust. One set is yours. The other stops ahead.",memory:"The footprints — I was not the only one walking."},
      {x:80,y:74,label:"A wooden sign",text:"The word HOME has almost disappeared. Only the final letter remains.",memory:"The sign — Home is a word that can fade and still be followed."}
    ]
  },
  {
    id:"voice", title:"The Familiar Voice", image:"images/voice-trail.jpg",
    poem:`A known voice whispers my name;
    \nCausing my heart to skip a beat, 
    \nAppears a smile softly on my face, 
    \nSaying to myself the war has ended. 
    \nSo I run fast tracking the sound, 
    \nBut the melody is nowhere to be found. `,
    links:["garden","room","path","door"],
    hotspots:[
      {x:66,y:38,label:"The whisper",text:"You hear your name, spoken with the tenderness of someone who has been waiting.",memory:"The voice — I knew the voice before I remembered the face."},
      {x:34,y:70,label:"A still bell",text:"The bell does not ring. Yet its silence sounds strangely familiar.",memory:"The bell — Silence can carry a voice."}
    ]
  },
  {
    id:"garden", title:"The Scenery", image:"images/garden-of-silence.jpg",
    poem:`I move past the scenery that looks unreal;
    \nAs the green gardens hold my breath, 
    \nAlongside the rivers that are fresh, 
    \nAnd the blissful flowers that bloom, 
    \nWith the sweet smell nourishing the air.
    \nUpon hearing the sound of water drops,
    \nJust to feel the moment is why I stop. `,
    links:["river","forest","voice","room"],
    hotspots:[
      {x:31,y:69,label:"A pale flower",text:"Its petals hold the scent of a place you cannot name. For a moment, you almost remember.",memory:"The flower — A scent can return before a memory does."},
      {x:75,y:62,label:"A glassy leaf",text:"A drop of water trembles on the leaf, reflecting a different sky.",memory:"The leaf — The world changes when seen through a single drop."}
    ]
  },
  {
    id:"river", title:"The River of Memory", image:"images/ocean-route.jpg",
    poem:`An inside voice suddenly recalls,
    \nThat the movement must not stop. 
    \nAnd so the journey continues; 
    \nThrough the forests that are dense, 
    \nAnd the fields alongside the trees.  
    \nMaking my way through the bushes, 
    \nClimbing the mountains, 
    \nSwimming the oceans, 
    \nIs all I do. `,
    links:["garden","fields","voice"],
    hotspots:[
      {x:53,y:63,label:"The water",text:"The river repeats a melody, but every time you approach, one note disappears.",memory:"The river — I remember the melody, not the song."},
      {x:83,y:45,label:"A floating photograph",text:"The photograph turns face down before you can see it.",memory:"The photograph — There is an image I am not ready to recognise."}
    ]
  },
  {
    id:"forest", title:"The Nearness", image:"images/nearness.jpg",
    poem:`The familiar voice reaches my ears, 
    \nAs if it is somewhere near. 
    \nThe tears again find their way; 
    \nTo blur the sight is all they want, 
    \nBut I fight back harshly. 
    \nThe hustle goes on and so do I. `,
    links:["fields","mountains","garden","path"],
    hotspots:[
      {x:43,y:49,label:"The old tree",text:"A mark is carved into its bark: two small lines meeting beneath a larger one.",memory:"The tree — Someone left a sign in a place no one was meant to find."},
      {x:76,y:76,label:"The hidden clearing",text:"The clearing is empty, but the grass is pressed down as if someone has just stood there.",memory:"The clearing — An absence can leave evidence."}
    ]
  },
  {
    id:"fields", title:"The Encounter", image:"images/encounter2.jpeg",
    poem:`The running stops when I see,
    \nAnd the war ends at the sight of him. 
    \nThe frozen feet and trembling hands, 
    \nMake me numb for a while.  
    \nHe reaches for my hand, but I make no move, 
    \nHis cold touch freezes my soul. `,
    links:["forest","mountains","river","path"],
    hotspots:[
      {x:67,y:55,label:"The tall grass",text:"The grass bends in a direction the wind is not blowing.",memory:"The grass — Something passed here against the natural order."},
      {x:20,y:42,label:"A distant figure",text:"A figure stands at the edge of sight. When you blink, the field is empty.",memory:"The figure — I keep seeing someone just beyond recognition."}
    ]
  },
  {
    id:"mountains", title:"The Awakening", image:"images/awakening.jpg",
    poem:`Along with it, the nightmare vanishes,
    \nAnd I find myself sweating and shivering. 
    \nAgain, with the same hope: 
    \nOf reunion, until we meet. `,
    links:["awakening","forest","fields"],
    hotspots:[
      {x:74,y:35,label:"The summit",text:"At the summit, the horizon looks like the edge of a memory.",memory:"The summit — I have travelled far, but distance has not answered me."},
      {x:34,y:76,label:"A stone marker",text:"A name has been scratched into the stone, then carefully erased.",memory:"The marker — Someone wanted a name to remain, and someone else wanted it gone."}
    ]
  },
];

const endings = {
  "ending-hand": {
    id:"ending-hand", title:"Neverending Grief", image:"images/mountain-route.jpg",
    poem:`The grief one holds, 
    \nEmbedded within a tiny being. 
    \nUpon me, it leaves no scar, 
    \nSo, remains unfinished the work of art. `,
    links:["awakening","door"]
  },
  "ending-still": {
    id:"ending-still", title:"The Nostalgia", image:"images/forgotten-room.jpg",
    poem:`To the days! 
    \n(I once cherished) 
    \nThat used to bloom. 
    \nNow, they gloom. `,
    links:["awakening","voice"]
  },
  "ending-away": {
    id:"ending-away", title:"The Truth", image:"images/nearness.jpg",
    poem:`Still, it hurts; still, I breathe; 
    \nDemands the life that I grieve. 
    \nI tell myself; 
    \nThe truth about life.  `,
    links:["awakening","dream"]
  },
  "awakening": {
    id:"awakening", title:"The Acceptance", image:"images/door.jpg",
    poem:`Still, I wish; still, I want; 
    \nThe life, to which I no longer belong.  
    \nSo, must I go with the wind, 
    \nAnd live again like a teen. `,
    links:["dream","ending-hand","ending-still","ending-away"]
  }
};

const sceneById = Object.fromEntries(scenes.map(s => [s.id, s]));
const allScenes = {...sceneById, ...endings};
const background = document.getElementById("background");
const titleScreen = document.getElementById("titleScreen");
const sceneScreen = document.getElementById("sceneScreen");
const poemText = document.getElementById("poemText");
const hotspots = document.getElementById("hotspots");
const sceneLinks = document.getElementById("sceneLinks");
const revealPanel = document.getElementById("revealPanel");
const revealText = document.getElementById("revealText");
const memoryPanel = document.getElementById("memoryPanel");
const memoryList = document.getElementById("memoryList");
const ambientAudio = document.getElementById("ambientAudio");
const effectAudio = document.getElementById("effectAudio");

let currentScene = null;
let currentFragment = null;
let audioOn = false;
const memories = new Map();
const visited = new Set();

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function setBackground(image) {
  background.style.backgroundImage = `url("${image}")`;
}

function renderPoem(text) {
  // Text between [[ and ]] becomes a hover-to-reveal link.
  // Example: Follow the [[familiar voice|A voice crosses the dark...]].
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const html = escaped.replace(/\[\[(.*?)\|(.*?)\]\]/g, (_, label, hidden) =>
    `<a class="hover-word" href="#" data-hidden="${hidden.replaceAll('"', '&quot;')}">${label}</a>`
  );
  poemText.innerHTML = html.split("\n").map(line => `<p>${line || "&nbsp;"}</p>`).join("");
  poemText.querySelectorAll(".hover-word").forEach(link => {
    const reveal = () => openReveal(link.dataset.hidden, null);
    link.addEventListener("mouseenter", reveal);
    link.addEventListener("focus", reveal);
    link.addEventListener("click", e => { e.preventDefault(); reveal(); });
  });
}

function showScene(id) {
  const scene = allScenes[id];
  if (!scene) return;
  currentScene = scene;
  visited.add(id);
  titleScreen.hidden = true;
  sceneScreen.hidden = false;
  memoryPanel.hidden = true;
  revealPanel.hidden = true;
  setBackground(scene.image);
  document.getElementById("sceneNumber").textContent =
    `SCENE ${String([...scenes, ...Object.values(endings)].findIndex(s => s.id === id) + 1).padStart(2,"0")}`;
  document.getElementById("sceneTitle").textContent = scene.title;
  document.getElementById("instruction").textContent = scene.note || "Explore the surroundings.";
  renderPoem(scene.poem || "");
  renderHotspots(scene.hotspots || []);
  renderLinks(scene.links || []);
  if (audioOn) playAmbient();
}

function renderHotspots(items) {
  hotspots.innerHTML = "";
  items.forEach(item => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.style.left = `${item.x}%`;
    button.style.top = `${item.y}%`;
    button.setAttribute("aria-label", item.label);
    button.title = item.label;
    button.addEventListener("click", () => {
      openReveal(item.text, item.memory);
      playEffect();
    });
    hotspots.appendChild(button);
  });
}

function renderLinks(links) {
  sceneLinks.innerHTML = "";
  links.forEach(id => {
    const target = allScenes[id];
    if (!target) return;
    const button = document.createElement("button");
    button.className = "scene-link";
    button.textContent = target.title;
    button.addEventListener("click", () => showScene(id));
    sceneLinks.appendChild(button);
  });
}

function openReveal(text, memory) {
  currentFragment = memory ? {title: currentScene?.title || "A hidden line", text: memory} : null;
  revealText.textContent = text;
  document.getElementById("keepMemory").hidden = !memory;
  revealPanel.hidden = false;
}
function revealMemory(object) {
  const memories = {
    tree: "I remember the shade, but not the day.",
    river: "The past flows, but never returns.",
    flower: "Some memories never lose their fragrance."
  };

  document.getElementById("memory").innerText =
    memories[object];
}
function keepCurrentMemory() {
  if (!currentFragment) return;
  memories.set(currentFragment.text, currentFragment);
  updateMemories();
  revealPanel.hidden = true;
  showToast("A fragment has been added to your memories.");
}

function updateMemories() {
  document.getElementById("memoryCount").textContent = memories.size;
  memoryList.innerHTML = "";
  if (memories.size === 0) {
    memoryList.innerHTML = '<p class="empty-memory">No memories collected yet. Explore the objects hidden in each scene.</p>';
    return;
  }
  memories.forEach(memory => {
    const entry = document.createElement("div");
    entry.className = "memory-entry";
    const heading = document.createElement("strong");
    heading.textContent = memory.title;
    const content = document.createElement("span");
    content.textContent = memory.text;
    entry.append(heading, content);
    memoryList.appendChild(entry);
  });
}

function playAmbient() {
  if (!AUDIO_FILES.ambient) return;
  if (!ambientAudio.src.endsWith(AUDIO_FILES.ambient)) ambientAudio.src = AUDIO_FILES.ambient;
  ambientAudio.volume = 0.28;
  ambientAudio.play().catch(() => showToast("Add audio/ambient.mp3 to enable ambient sound."));
}
function playEffect() {
  if (!audioOn || !AUDIO_FILES.click) return;
  effectAudio.src = AUDIO_FILES.click;
  effectAudio.volume = 0.55;
  effectAudio.play().catch(() => {});
}

document.getElementById("beginButton").addEventListener("click", () => showScene("dream"));
document.getElementById("homeButton").addEventListener("click", () => {
  sceneScreen.hidden = true; memoryPanel.hidden = true; revealPanel.hidden = true;
  titleScreen.hidden = false; setBackground("images/reunion.jpeg");
});
document.getElementById("journalButton").addEventListener("click", () => {
  updateMemories(); memoryPanel.hidden = !memoryPanel.hidden;
});
document.getElementById("closeJournal").addEventListener("click", () => memoryPanel.hidden = true);
document.getElementById("closeReveal").addEventListener("click", () => revealPanel.hidden = true);
document.getElementById("keepMemory").addEventListener("click", keepCurrentMemory);
document.getElementById("audioButton").addEventListener("click", () => {
  audioOn = !audioOn;
  const button = document.getElementById("audioButton");
  button.textContent = audioOn ? "Sound: On" : "Sound: Off";
  button.setAttribute("aria-pressed", String(audioOn));
  if (audioOn) playAmbient();
  else { ambientAudio.pause(); ambientAudio.currentTime = 0; }
});

  function showChoices(choices) {

  const container =
    document.getElementById("choices");

  container.innerHTML = "";

  choices.forEach(choice => {

    const button =
      document.createElement("button");

    button.textContent = choice.label;

    button.addEventListener("click", () => {

      if (choice.flag) {

        state.flags[choice.flag] = true;

      }

      if (choice.next) {

        goToScene(choice.next);

      }

    });

    container.appendChild(button);

  });

}

// Set the title screen background as well.
setBackground("images/reunion.jpeg");
updateMemories();
function revealPoem(lines) {

  stanzaElement.innerHTML = "";

  lines.forEach((line, index) => {

    const paragraph =
      document.createElement("p");

    paragraph.textContent = line;

    paragraph.style.animation =
      `fadeIn 2s ease ${index * 0.8}s both`;

    stanzaElement.appendChild(paragraph);

  });

}

document.addEventListener("mousemove", function(event) {
    const word = document.getElementById("movingWord");

    word.style.left = event.clientX + "px";
    word.style.top = event.clientY + "px";
});
const poem = document.getElementById("scatteredPoem");
const words = document.querySelectorAll(".word");
const gatherButton = document.getElementById("gatherButton");

// Give every word a random position
function scatterWords() {
    words.forEach((word, index) => {
        const x = Math.random() * 400 - 200;
        const y = Math.random() * 250 - 125;
        const rotation = Math.random() * 50 - 25;

        word.style.setProperty("--x", `${x}px`);
        word.style.setProperty("--y", `${y}px`);
        word.style.setProperty("--rotation", `${rotation}deg`);

        word.style.transitionDelay = `${index * 0.15}s`;
    });

    poem.classList.add("scattered");
}

// Gather words into a sentence
gatherButton.addEventListener("click", function () {
    poem.classList.remove("scattered");
    poem.classList.add("gathered");
});

// Start the effect
scatterWords();