// Draws the repeated shapes in the pictures.

// WORD WHEEL: the letter wheel from the game, eight wedges around a centre letter
{
  const outer = ["F", "S", "W", "N", "O", "U", "R", "L"];
  const letter = (text, x, y, colour) =>
    `<text x="${x.toFixed(1)}" y="${(y + 16).toFixed(1)}" font-size="46" text-anchor="middle" fill="${colour}">${text}</text>`;
  const point = (degrees, radius) => {
    const angle = degrees * Math.PI / 180;
    return [220 + radius * Math.sin(angle), 220 - radius * Math.cos(angle)];
  };
  let wheel = `<circle cx="220" cy="232" r="214" fill="#d98f12" opacity=".45"/>
    <circle cx="220" cy="220" r="214" fill="#fffbf0"/><circle cx="220" cy="220" r="196" fill="#f7b733"/>`;
  outer.forEach((text, i) => {
    const [x, y] = point(i * 45 + 22.5, 198);
    wheel += `<path d="M220 220L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#fffbf0" stroke-width="5"/>`;
    wheel += letter(text, ...point(i * 45, 133), "#241505");
  });
  wheel += `<circle cx="220" cy="220" r="73" fill="#241505" stroke="#fffbf0" stroke-width="5"/>${letter("E", 220, 220, "#ffc94d")}`;
  document.getElementById("hive").innerHTML = wheel;
}

// MATHS GAME: keypad
document.getElementById("keys").innerHTML = [1, 2, 3, 4, 5, 6].map((n, i) => {
  const x = 104 + (i % 3) * 32, y = 137 + Math.floor(i / 3) * 34;
  return `<rect x="${x}" y="${y}" width="28" height="30" rx="5" fill="#2a66dc"/>
    <text x="${x + 14}" y="${y + 21}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${n}</text>`;
}).join("");

// PIANO: the white keys first, then the black ones on top
{
  let white = "", black = "";
  for (let i = -8; i < 22; i++) {
    const x = i * 50;
    white += `<path d="M${x + 1} 0h48v236a8 8 0 0 1-8 8H${x + 9}a8 8 0 0 1-8-8z" fill="#fff"/><path d="M${x + 1} 226h48v10a8 8 0 0 1-8 8H${x + 9}a8 8 0 0 1-8-8z" fill="#cfdcd8"/>`;
    if (![2, 6].includes((i + 14) % 7)) {
      black += `<path d="M${x + 35} 0h36v150H${x + 35}z" fill="#0a2623" opacity=".25"/><path d="M${x + 35} 0h30v144a5 5 0 0 1-5 5H${x + 40}a5 5 0 0 1-5-5z" fill="#15191a"/><path d="M${x + 40} 0h20v132H${x + 40}z" fill="#333b3c"/>`;
    }
  }
  document.getElementById("piano").innerHTML = white + black;
}

// SUPER CHESS: a board running away to the horizon
{
  let squares = '<path d="M-300-300h1300v450H-300z" fill="#ffcf4d"/><path d="M-300 150h1300v100H-300z" fill="#f6ecd6"/>';
  const depths = [150, 162, 180, 208, 250];
  for (let row = 0; row < 4; row++) {
    for (let column = -16; column < 16; column++) {
      if ((row + column) % 2) continue;
      const [top, bottom] = [depths[row], depths[row + 1]];
      const x = (edge, y) => (350 + edge * (y - 110) * 0.75).toFixed(1);
      squares += `<path d="M${x(column, top)} ${top}H${x(column + 1, top)}L${x(column + 1, bottom)} ${bottom}H${x(column, bottom)}z" fill="#5a45a8"/>`;
    }
  }
  document.getElementById("board").innerHTML = squares;
}
