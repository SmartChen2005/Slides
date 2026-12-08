"use strict";

const stages = [
  {
    name: "Safety",
    title: "Getting Ready to Spray",
    layout: "safety",
    visuals: [{ label: "First-time safety briefing" }, { label: "Gear bench" }],
    topics: [
      ["Safety briefing", "Before their first session in Learn or Playground, players review wall permission, ventilation, and protective gear."],
      ["Put on the gear", "Players use their VR controllers to put on a respirator, goggles, and both gloves before they spray."],
    ],
  },
  {
    name: "Lines",
    title: "Learning Spray Control",
    layout: "lines",
    visuals: [{ label: "Ghost can and horizontal line" }, { label: "Angle Lab comparison" }],
    topics: [
      ["Follow the ghost can", "Players paint one horizontal line. After each attempt, they get one tip on speed, distance from the wall, or spray angle."],
      ["Angle Lab", "Speed and distance stay fixed. Players compare spray patterns with the can straight on, tilted along the stroke, or tilted across it."],
    ],
  },
  {
    name: "Shapes",
    title: "Connecting Body Movement to Line Control",
    layout: "shapes",
    visuals: [{ label: "Triangle, square, wave, and circle practice" }],
    topics: [
      ["Corners and curves", "Players paint a triangle, square, wave, and circle. They use their arm and body to turn at corners and sweep through curves."],
      ["Pace and coverage", "As they turn, players practice keeping a steady pace and distance from the wall. TAG! checks whether paint follows the path and covers it evenly."],
    ],
  },
  {
    name: "Lettering",
    title: "From Individual Strokes to a Tag",
    layout: "lettering",
    visuals: [{ label: "Letter demo and gold fan-cap marker" }, { label: "Make tag practice" }],
    topics: [
      ["Watch and trace", "Players pick a letter from A–Z, watch a demo, and trace it stroke by stroke. A gold marker shows how to turn the fan cap to change stroke width."],
      ["Paint from memory", "The guide disappears for a second attempt. Players then use <strong>Make tag</strong> to combine letters into a name and practice the whole tag."],
    ],
  },
  {
    name: "Playground",
    title: "Learning Through Free Creation",
    layout: "playground",
    theme: "dark",
    visuals: [{ label: "Playground artwork and PNG framing" }],
    topics: [
      ["Paint and save", "Players choose what to paint, pick colors, and switch between round and fan caps. They use a tag guide or paint freehand, then frame and save the piece as a PNG."],
      ["Constructionism", "Players refine their skills by making a piece of graffiti that matters to them."],
    ],
  },
];

const environment = {
  name: "Environment Design",
  title: "A Space for Focused Practice",
  layout: "environment",
  visuals: [{ label: "Practice gallery and cross-shaped roof opening" }],
  topics: [
    ["Concrete and daylight", "Inspired by Tadao Ando, the practice gallery uses exposed concrete and simple forms. Daylight enters through a cross-shaped opening in the roof."],
    ["Room to practice", "The open floor and uncluttered walls keep attention on the demo, the movement of the can, and the paint appearing on the wall."],
  ],
};

const playtestPhotos = [
  { src: "assets/user-evaluation/playtest-01.jpg", alt: "A participant in a VR headset holds one controller out in front and the other near their waist." },
  { src: "assets/user-evaluation/playtest-02.jpg", alt: "A side view of a participant using a VR headset with one arm extended." },
  { src: "assets/user-evaluation/playtest-03.jpg", alt: "A participant in a VR headset raises one controller above eye level." },
  { src: "assets/user-evaluation/playtest-04.jpg", alt: "A close side view of a participant wearing a VR headset and holding two controllers." },
];

const evaluation = {
  name: "User Evaluation",
  title: "User Evaluation",
  theme: "final-slide final-evaluation",
  html: `<header class="final-heading"><h2>User Evaluation</h2></header>
    <div class="final-body">${playtestPhotos.map(visual).join("")}</div>`,
};

const recording = {
  name: "Every Artwork Remembers",
  title: "Every Artwork Remembers",
  theme: "dark final-slide final-recording",
  html: `<header class="final-heading"><p>One more thing</p><h2>Every Artwork Remembers</h2></header>
    <div class="final-body">
      <div class="final-copy">
        ${topic(["What is recorded", "When a player selects <strong>Record</strong> in Playground Studio, the system captures where and when paint lands, its color, and the spray nozzle’s position, angle, and distance from the wall. It also logs undo and clear actions so the session can be replayed in order."])}
        ${topic(["How it is presented", "Selecting <strong>Finish</strong> turns the recording into a 3D installation players can walk around. <strong>Colored tubes</strong> represent paint paths, <strong>thin metal lines</strong> represent nozzle movement, and <strong>connecting rods</strong> show spray distance. Players can adjust how stroke speed affects tube thickness."])}
      </div>
      <figure class="recording-figure">
        <canvas id="recording-diagram" width="1040" height="664" role="img" aria-label="Installation schematic showing colored paint tubes, thin metal nozzle paths, and rods connecting each spray position to its paint mark."></canvas>
        <figcaption>
          <span class="recording-paint">Paint path</span>
          <span class="recording-nozzle">Nozzle movement</span>
          <span class="recording-distance">Spray distance</span>
        </figcaption>
      </figure>
    </div>
    <p class="recording-time">Players can pull the <strong>TIME</strong> handle to spread the strokes out from earliest to latest, or select any part of the installation to replay the spray gesture that created it.</p>`,
};

function progression(currentStage) {
  return `<ol class="learning-progress final-progress" aria-label="Learning progression">${stages.map(({ name }, index) => `
    <li${index === currentStage ? ' aria-current="step"' : ""}><span>0${index + 1}</span>${name}${index < stages.length - 1 ? '<b aria-hidden="true">→</b>' : ""}</li>`).join("")}</ol>`;
}

function visual({ label, src, alt }) {
  return `<figure class="final-visual">${src
    ? `<img src="${src}" alt="${alt}">`
    : `<span>${label}</span>`}</figure>`;
}

function topic([heading, text]) {
  return `<div class="final-topic"><h3>${heading}</h3><p>${text}</p></div>`;
}

function section({ name, title, layout, theme = "", visuals, topics }, index) {
  const paired = visuals.length === 2;
  const body = paired
    ? visuals.map((item, i) => `<div class="final-pair">${visual(item)}${topic(topics[i])}</div>`).join("")
    : `${visual(visuals[0])}<div class="final-copy">${topics.map(topic).join("")}</div>`;
  return {
    name,
    title,
    theme: `final-slide final-${layout} ${theme}`,
    html: `<header class="final-heading"><p>${name}</p><h2>${title}</h2></header>
      <div class="final-body${paired ? " final-paired" : ""}">${body}</div>
      ${index < stages.length ? progression(index) : ""}`,
  };
}

window.GRAFFITI_DECK = [
  {
    name: "TAG!",
    title: "TAG! Final Presentation",
    theme: "dark cover-slide final-cover",
    duration: 8,
    html: `<figure class="cover-visual"><canvas id="hero-motion" width="2560" height="1440" role="img" aria-label="A spray can moves across the wall and deposits blue paint."></canvas></figure>
      <h1 class="hero-title">TAG!</h1><p class="hero-subtitle"><strong>Final Presentation</strong><span>Learn the technique and art of graffiti in VR.</span></p>`,
  },
  ...[...stages, environment].map(section),
  evaluation,
  recording,
];

window.GraffitiMotion = {
  init() {
    window.drawRecordingDiagram(document.getElementById("recording-diagram"));
  },
  render(index, time) {
    if (index === 0) window.GraffitiCover.render(time);
  },
  staticTimes: window.GRAFFITI_DECK.map((_, index) => index === 0 ? 5.65 : 0),
};
