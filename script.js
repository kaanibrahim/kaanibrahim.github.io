// Draws the repeated shapes in the pictures.

// WORD HIVE: nine cells
{
  const rows = ["HO", "NEYCO", "MB"];
  const hexagon = (x, y, r) => [0, 1, 2, 3, 4, 5]
    .map(i => (x + r * Math.sin(i * Math.PI / 3)).toFixed(1) + "," + (y - r * Math.cos(i * Math.PI / 3)).toFixed(1))
    .join(" ");
  let cells = "";
  // Empty comb behind, running off the edges
  for (let row = -3; row < 6; row++) {
    for (let column = -4; column < 10; column++) {
      const x = 82 + column * 134 + (row % 2 ? 0 : 67);
      cells += `<polygon points="${hexagon(x, 104 + row * 116, 70)}" fill="#f3ae22"/>`;
    }
  }
  rows.forEach((letters, row) => [...letters].forEach((letter, column) => {
    const x = 350 + (column - (letters.length - 1) / 2) * 134;
    const y = 104 + row * 116;
    const centre = row === 1 && column === 2;
    cells += `<polygon points="${hexagon(x + 6, y + 9, 70)}" fill="#c47a0c"/>
      <polygon points="${hexagon(x, y, 70)}" fill="${centre ? "#3a1d05" : "#fff6d8"}"/>
      <text x="${x}" y="${y + 20}" font-size="58" font-weight="800" text-anchor="middle" fill="${centre ? "#ffd15c" : "#3a1d05"}">${letter}</text>`;
  }));
  const bee = `<g transform="translate(596 78) rotate(-14)">
    <path d="M-150 62c40 30 74-26 40-34s-30 44 62 8" fill="none" stroke="#3a1d05" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 12"/>
    <ellipse cx="-14" cy="-34" rx="19" ry="32" transform="rotate(-24 -14 -34)" fill="#fff"/>
    <ellipse cx="14" cy="-36" rx="19" ry="32" transform="rotate(16 14 -36)" fill="#fff6d8"/>
    <path d="M-46 0C-40-30 30-36 46-4 38 32-34 34-46 0z" fill="#ffd84d"/>
    <path d="M-24-20c-7 13-7 30 1 41l13 3c-8-15-8-33 0-48zM4-26c-6 16-6 34 0 50l14-3c-6-15-6-29 0-45z" fill="#3a1d05"/>
    <path d="M36-12c10-20 22-20 26-16M28-18c2-18 12-24 18-22" fill="none" stroke="#3a1d05" stroke-width="4" stroke-linecap="round"/>
    <circle cx="32" cy="-4" r="4" fill="#3a1d05"/></g>`;
  document.getElementById("hive").innerHTML = cells + bee;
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
