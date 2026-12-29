/* 100 original level definitions, generated deterministically for offline play. */
window.LEVELS = Array.from({length:100}, (_,i)=>({
  id:i+1,
  target: 550 + i*95 + Math.floor(i/10)*80,
  moves: Math.max(16, 27-Math.floor(i/12)),
  colors: Math.min(6, 4+Math.floor(i/18)),
  star1: 550+i*95+Math.floor(i/10)*80,
  star2: Math.round((550+i*95+Math.floor(i/10)*80)*1.45),
  star3: Math.round((550+i*95+Math.floor(i/10)*80)*2.05),
  objective: i%3===0?'Reach the score target':i%3===1?'Create special candies':'Clear the board with smart swaps'
}));
