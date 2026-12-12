"use strict";

const conceptDeck = window.GRAFFITI_DECK;

function conceptSlide(page, stageName) {
  const { seconds, ...slide } = conceptDeck[page - 1];
  const html = slide.html.replace(/\b(src|href)="assets\//g, '$1="../vr-graffiti/assets/');
  return {
    ...slide,
    html: stageName ? html.replace(/<ol class="learning-progress"[^>]*>.*?<\/ol>/s, progression(stageName)) : html,
  };
}

const stages = [
  {
    name: "Safety",
    title: "Getting Ready to Spray",
    layout: "safety",
    visuals: [
      { src: "assets/stills/safety-briefing.jpg", alt: "The first spray safety screen tells players to paint outdoors on a wall they have permission to use." },
      { src: "assets/stills/safety-gear-bench.jpg", alt: "A respirator, goggles, and two gloves on the gear bench." },
    ],
    topics: [
      ["Safety briefing", "Before their first session in Learn or Playground, players review wall permission, ventilation, and protective gear."],
      ["Put on the gear", "Players use their VR controllers to put on a respirator, goggles, and both gloves before they spray."],
    ],
  },
  {
    name: "Lines",
    title: "Learning Spray Control",
    layout: "lines",
    visuals: [[
      { src: "assets/stills/lines-ghost-can.jpg", alt: "A translucent spray can leads the player along a straight guide on the wall." },
      { src: "assets/stills/lines-feedback.jpg", alt: "A blue line drips and the feedback panel asks the player to sweep steadily and release the trigger when pausing." },
    ]],
    topics: [
      ["Follow the ghost can", "Players paint one horizontal line. After each attempt, they get one tip on speed, distance from the wall, or spray angle."],
      ["Angle Lab", "Speed and distance stay fixed. Players compare spray patterns with the can straight on, tilted along the stroke, or tilted across it."],
    ],
  },
  {
    name: "Shapes",
    title: "Connecting Body Movement to Line Control",
    layout: "shapes",
    visuals: [[
      { src: "assets/stills/shapes-triangle.jpg", alt: "The ghost can demonstrates a triangular path on the practice wall." },
      { src: "assets/stills/shapes-wave.jpg", alt: "A blue spray can follows the ghost can along a wave guide." },
    ]],
    topics: [
      ["Corners and curves", "Players paint a triangle, square, wave, and circle. They use their arm and body to turn at corners and sweep through curves."],
      ["Pace and coverage", "As they turn, players practice keeping a steady pace and distance from the wall. TAG! checks whether paint follows the path and covers it evenly."],
    ],
  },
  {
    name: "Lettering",
    title: "From Individual Strokes to a Tag",
    layout: "lettering",
    visuals: [
      [
        { src: "assets/stills/lettering-alphabet.jpg", alt: "The in-game A–Z graffiti alphabet." },
        { src: "assets/stills/lettering-tracing.jpg", alt: "A ghost can traces a letter with a gold marker showing the fan cap angle." },
      ],
      { src: "assets/stills/lettering-make-tag.jpg", alt: "The Make a tag keyboard shows the composed letters T, A, and G." },
    ],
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
    visuals: [[
      { src: "assets/stills/playground-tools.jpg", alt: "The Playground cap bench and rows of colored spray cans sit in front of a tag guide." },
      { src: "assets/stills/playground-artwork.jpg", alt: "A freehand piece painted in red, blue, and white on the Playground wall." },
    ]],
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
  visuals: [{ src: "assets/stills/environment-gallery.png", alt: "The concrete practice gallery has a cross-shaped skylight that casts a matching patch of daylight on the floor." }],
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

const evaluation = [
  {
    name: "Research Question",
    title: "Research Question",
    theme: "final-slide final-evaluation final-research",
    html: `<header class="final-heading"><p>User Evaluation</p><h2>Research Question</h2></header>
      <div class="final-body">
        <p class="evaluation-question">Can VR recreate the feel of spray-can graffiti and help beginners learn basic techniques?</p>
        <div class="evaluation-columns">
          ${topic(["Spray experience", "How does the virtual spray feel, and how does using the controller compare with using a real can?"])}
          ${topic(["Learning support", "Can players complete the guided lessons and apply what they practiced in free creation?"])}
        </div>
      </div>`,
  },
  {
    name: "Playtest Method",
    title: "Playtest Method",
    theme: "final-slide final-evaluation final-playtest",
    html: `<header class="final-heading"><p>User Evaluation</p><h2>Playtest Method</h2></header>
      <div class="final-body">
        <p class="evaluation-sample"><strong>4 participants</strong><span>3 had never done graffiti. 1 had beginner-level experience.</span></p>
        <ol class="evaluation-steps" aria-label="Playtest sequence"><li>Lines</li><li>Shapes</li><li>Letters</li><li>Playground</li></ol>
        <div class="evaluation-photos">${playtestPhotos.map(visual).join("")}</div>
        <div class="evaluation-columns">
          ${topic(["Technical observations", "We observed task completion, can movement, and line drawing. Players could repeat lessons. Facilitator help was limited to occasional interface button reminders."])}
          ${topic(["Verbal feedback", "After free creation in the Playground, players described how the spray felt and how clearly the lessons guided them."])}
        </div>
      </div>`,
  },
  {
    name: "What We Asked Players",
    title: "What We Asked Players",
    theme: "final-slide final-evaluation final-interview",
    html: `<header class="final-heading"><p>User Evaluation</p><h2>What We Asked Players</h2></header>
      <div class="final-body">
        <p class="evaluation-interview-note">Post-playtest discussion, paraphrased</p>
        <div class="evaluation-columns">
          <section class="final-topic">
            <h3>Spray experience</h3>
            <ul>
              <li>How did the spray feel as you moved the controller? What felt natural or awkward?</li>
              <li><span>Follow-up for the participant with graffiti experience</span>How did holding and spraying with the controller compare with using a real can?</li>
            </ul>
          </section>
          <section class="final-topic">
            <h3>Learning and controls</h3>
            <ul>
              <li>What was easy or difficult about following the lessons and moving between them?</li>
              <li>How did your control of the spray change as you practiced drawing lines?</li>
              <li>What, if anything, did you use from the lessons when you painted in the Playground?</li>
            </ul>
          </section>
        </div>
      </div>`,
  },
  {
    name: "Findings & Next Steps",
    title: "Findings & Next Steps",
    theme: "final-slide final-evaluation final-findings",
    html: `<header class="final-heading"><p>User Evaluation</p><h2>Findings &amp; Next Steps</h2></header>
      <div class="final-body">
        <div class="evaluation-results">
          <div class="evaluation-evidence">
            <div class="evaluation-metric final-topic">
              <p class="evaluation-count">4/4</p>
              <div><h3>completed all three lessons</h3><p>All four used techniques from the lessons in the Playground.</p></div>
            </div>
            <figure class="evaluation-artwork">
              <img src="assets/user-evaluation/participant-artwork.png" alt="Green TAG lettering with dark outlines and white highlights on a concrete wall.">
              <figcaption>Playground artwork by one participant</figcaption>
            </figure>
          </div>
          <div class="final-copy">
            ${topic(["Learning support", "Players found the steps easy to follow. In the short sessions, we observed progress in can movement and basic line drawing."])}
            ${topic(["Spray experience", "Players generally found the spray feel convincing. The participant with prior experience described a different grip and noted that pressing a nozzle with the thumb felt different from pulling a trigger. The controller lacked the feel of varying nozzle pressure."])}
          </div>
        </div>
        ${topic(["Design priorities", "Keep the option to repeat lessons. Show the relevant controller button at each interface step. Explore ways to better convey the spray-can grip and nozzle press."])}
      </div>`,
  },
];

const video = {
  name: "TAG! Demo Video",
  title: "TAG! Demo Video",
  theme: "dark final-video",
  html: `<div class="final-video-frame">
    <a href="https://youtu.be/5jVf7gn8JEk" target="_blank" rel="noopener">Watch the TAG! demo on YouTube</a>
    <template><iframe src="https://www.youtube-nocookie.com/embed/5jVf7gn8JEk"
      title="TAG! demo video" referrerpolicy="strict-origin-when-cross-origin"
      allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></template>
  </div>`,
};

const recording = {
  name: "Every Artwork Remembers",
  title: "Every Artwork Remembers",
  theme: "dark final-slide final-recording",
  html: `<header class="final-heading"><p>One More Thing —</p><h2>Every Artwork Remembers</h2></header>
    <div class="final-body">
      <div class="final-copy">
        ${topic(["What is recorded", "When a player selects <strong>Record</strong> in Playground Studio, the system captures where and when paint lands, its color, and the spray nozzle’s position, angle, and distance from the wall. It also logs undo and clear actions so the session can be replayed in order."])}
        ${topic(["How it is presented", "Selecting <strong>Finish</strong> turns the recording into a 3D installation players can walk around. <strong>Colored tubes</strong> represent paint paths, <strong>thin metal lines</strong> represent nozzle movement, and <strong>connecting rods</strong> show spray distance. Players can adjust how stroke speed affects tube thickness."])}
      </div>
      ${visual({ src: "assets/stills/recording-installation.jpg", alt: "The installation shows red, white, and blue paint paths spread through time, with dark rods linking the paths to nozzle movement." })}
    </div>
    <p class="recording-time">Players can pull the <strong>TIME</strong> handle to spread the strokes out from earliest to latest, or select any part of the installation to replay the spray gesture that created it.</p>`,
};

function progression(currentStage) {
  return `<ol class="learning-progress final-progress" aria-label="Learning progression">${stages.map(({ name }, index) => `
    <li${name === currentStage ? ' aria-current="step"' : ""}><span>0${index + 1}</span>${name}${index < stages.length - 1 ? '<b aria-hidden="true">→</b>' : ""}</li>`).join("")}</ol>`;
}

function visual({ label, src, alt }) {
  return `<figure class="final-visual">${src
    ? `<img src="${src}" alt="${alt}">`
    : `<span>${label}</span>`}</figure>`;
}

function visualGroup(slot) {
  return Array.isArray(slot)
    ? `<div class="final-gallery">${slot.map(visual).join("")}</div>`
    : visual(slot);
}

function topic([heading, text]) {
  return `<div class="final-topic"><h3>${heading}</h3><p>${text}</p></div>`;
}

function section({ name, title, layout, theme = "", visuals, topics }, index) {
  const paired = visuals.length === 2;
  const body = paired
    ? visuals.map((item, i) => `<div class="final-pair">${visualGroup(item)}${topic(topics[i])}</div>`).join("")
    : `${visualGroup(visuals[0])}<div class="final-copy">${topics.map(topic).join("")}</div>`;
  return {
    name,
    title,
    theme: `final-slide final-${layout} ${theme}`,
    html: `<header class="final-heading"><p>${name}</p><h2>${title}</h2></header>
      <div class="final-body${paired ? " final-paired" : ""}">${body}</div>
      ${index < stages.length ? progression(name) : ""}`,
  };
}

const [safety, lines, shapes, lettering, playground, gallery] = [...stages, environment].map(section);

window.GRAFFITI_DECK = [
  {
    name: "TAG!",
    title: "TAG! Full Project Presentation",
    theme: "dark cover-slide final-cover",
    duration: 8,
    loop: true,
    render: GraffitiCover.render,
    staticTime: 5.65,
    html: `<figure class="cover-visual"><canvas id="hero-motion" width="2560" height="1440" role="img" aria-label="A spray can moves across the wall and deposits blue paint."></canvas></figure>
      <h1 class="hero-title">TAG!</h1><p class="hero-subtitle"><strong>Full Project Presentation</strong><span>Learn the technique and art of graffiti in VR.</span></p>`,
  },
  ...[2, 3, 4, 5, 6].map(page => conceptSlide(page)),
  video,
  gallery,
  safety,
  conceptSlide(8, "Lines"),
  lines,
  shapes,
  conceptSlide(9, "Lettering"),
  lettering,
  playground,
  ...evaluation,
  video,
  conceptSlide(12),
  recording,
];

window.GraffitiMotion = {
  init() {
    if (location.protocol !== "https:" && location.protocol !== "http:") return;
    document.querySelectorAll(".final-video").forEach(slide => {
      const frame = slide.querySelector(".final-video-frame");
      const player = frame.querySelector("template").content.firstElementChild;
      new MutationObserver(() => {
        if (slide.inert) frame.querySelector("iframe")?.remove();
        else if (!frame.querySelector("iframe")) frame.append(player.cloneNode(true));
      }).observe(slide, { attributeFilter: ["inert"] });
    });
  },
  render(index, time) {
    window.GRAFFITI_DECK[index].render?.(time);
  },
  staticTimes: window.GRAFFITI_DECK.map(slide => slide.staticTime ?? 0),
};
