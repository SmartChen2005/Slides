"use strict";

window.drawRecordingDiagram = function drawRecordingDiagram(canvas) {
  const context = canvas.getContext("2d");
  context.scale(2, 2);
  context.lineCap = "round";
  context.lineJoin = "round";

  function project(x, height, depth) {
    return [31 + x + depth * .65, 291 - height - depth * .35];
  }

  function line(points, color, width) {
    context.beginPath();
    context.moveTo(...points[0]);
    for (const point of points.slice(1)) context.lineTo(...point);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  }

  for (let depth = 0; depth <= 200; depth += 25) {
    line([project(0, 0, depth), project(335, 0, depth)], "#292a34", 1);
  }
  for (let x = 0; x <= 335; x += 33.5) {
    line([project(x, 0, 0), project(x, 0, 200)], "#292a34", 1);
  }

  const strokes = [
    { points: [[206, 155], [161, 207], [172, 64], [309, 90]], depth: 115, color: "#f779b5" },
    { points: [[130, 150], [222, 207], [85, 44], [190, 63]], depth: 63, color: "#a789ff" },
    { points: [[33, 71], [98, 206], [135, 222], [106, 91]], depth: 8, color: "#4ba7ff" },
  ];
  for (const { points, depth, color } of strokes) {
    const paint = [];
    const nozzle = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const u = 1 - t;
      const weights = [u ** 3, 3 * u ** 2 * t, 3 * u * t ** 2, t ** 3];
      const [x, y] = points.reduce(([x, y], point, j) => [
        x + point[0] * weights[j],
        y + point[1] * weights[j],
      ], [0, 0]);
      const distance = 56 + 16 * Math.sin(t * Math.PI);
      paint.push(project(x, y, depth));
      nozzle.push(project(x, y + 12, depth + distance));
    }

    for (const i of [5, 17, 30, 43]) {
      line([paint[i], nozzle[i]], "#626a7b", 1.7);
    }
    line(nozzle, "#c8cedb", 2);
    context.globalAlpha = .3;
    line(paint, color, 15);
    context.globalAlpha = 1;
    for (let i = 1; i < paint.length; i++) {
      const width = 6 + 6 * Math.sin((i / 49) * Math.PI);
      line([paint[i - 1], paint[i]], color, width);
    }
    line(paint.map(([x, y]) => [x, y - 1.9]), "rgba(255, 255, 255, .38)", 1.6);
  }
};
