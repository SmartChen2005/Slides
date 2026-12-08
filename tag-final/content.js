"use strict";

const constructionism = {
  label: "Papert & Harel, Situating Constructionism (1991)",
  url: "https://www.papert.org/articles/SituatingConstructionism.html",
};

const stages = [
  {
    name: "Safety",
    title: "Getting Ready to Spray",
    visuals: [{ label: "First-time safety briefing" }, { label: "Gear bench" }],
    topics: [
      ["Safety briefing", "Before their first session in Learn or Playground, players review wall permission, ventilation, and protective gear."],
      ["Put on the gear", "Players use their VR controllers to put on a respirator, goggles, and both gloves before they spray."],
    ],
  },
  {
    name: "Lines",
    title: "Learning Spray Control",
    visuals: [{ label: "Ghost can and horizontal line" }, { label: "Angle Lab comparison" }],
    topics: [
      ["Follow the ghost can", "Players paint one horizontal line. After each attempt, they get one tip on speed, distance from the wall, or spray angle."],
      ["Angle Lab", "Speed and distance stay fixed. Players compare spray patterns with the can straight on, tilted along the stroke, or tilted across it."],
    ],
  },
  {
    name: "Shapes",
    title: "Connecting Body Movement to Line Control",
    visuals: [{ label: "Triangle, square, wave, and circle practice" }],
    topics: [
      ["Corners and curves", "Players move their arm and body to paint a triangle, square, wave, and circle. They change direction at corners and sweep continuously around curves."],
      ["Pace and coverage", "As players turn, they practice keeping a steady pace and wall distance. TAG! checks whether the paint follows the path and covers it evenly."],
    ],
  },
  {
    name: "Lettering",
    title: "From Individual Strokes to a Tag",
    visuals: [{ label: "Letter demo and gold fan-cap marker" }, { label: "Make tag practice" }],
    topics: [
      ["Watch and trace", "Players pick a letter from A–Z, watch a demo, and trace it stroke by stroke. A gold marker shows how to turn the fan cap to change stroke width."],
      ["Paint from memory", "The guide disappears for a second attempt. With <strong>Make tag</strong>, players combine letters into a name and practice painting the whole tag."],
    ],
  },
  {
    name: "Playground",
    title: "Learning Through Free Creation",
    visuals: [{ label: "Playground artwork and PNG framing" }],
    topics: [
      ["Paint and save", "Players choose what to paint, pick colors, and switch between round and fan caps. They use a tag guide or paint freehand, then frame and save the piece as a PNG."],
      ["Constructionism", "Players refine their skills by making a piece of graffiti that matters to them."],
    ],
    source: constructionism,
  },
];

const environment = {
  name: "Environment Design",
  title: "A Space for Focused Practice",
  visuals: [{ label: "Practice gallery and cross-shaped roof opening" }],
  topics: [
    ["Concrete and daylight", "Inspired by Tadao Ando, the practice gallery uses exposed concrete and simple forms. Daylight enters through a cross-shaped opening in the roof."],
    ["Room to practice", "The open floor and uncluttered walls keep attention on the demo, the movement of the can, and the paint appearing on the wall."],
  ],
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

function section({ name, title, visuals, topics, source }, index) {
  const paired = visuals.length === 2;
  const reference = source
    ? `<p class="final-reference"><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a></p>`
    : "";
  const body = paired
    ? visuals.map((item, i) => `<div>${visual(item)}${topic(topics[i])}</div>`).join("")
    : `${visual(visuals[0])}<div class="final-copy">${topics.map(topic).join("")}${reference}</div>`;
  return {
    name,
    title,
    theme: "final-slide",
    html: `<header class="final-heading centered"><p>${name}</p><h2>${title}</h2></header>
      <div class="final-body ${paired ? "final-paired" : "final-feature"}">${body}</div>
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
      <h1 class="hero-title">TAG!</h1><p class="hero-subtitle"><strong>Final Presentation</strong><span>Learn the Art of Graffiti in VR</span></p>`,
  },
  ...[...stages, environment].map(section),
];

window.GraffitiMotion = {
  init() {},
  render(index, time) {
    if (index === 0) window.GraffitiCover.render(time);
  },
  staticTimes: [5.65, ...Array(stages.length + 1).fill(0)],
};
