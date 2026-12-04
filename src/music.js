export const scales={minor:[0,2,3,5,7,8,10],major:[0,2,4,5,7,9,11]};
export function chord(degree,root=0,scale='minor'){const s=scales[scale];return [0,2,4].map(n=>60+root+s[(degree+n)%7]+12*Math.floor((degree+n)/7));}
export function stepDuration(bpm){return 60/Math.max(45,Math.min(180,bpm))/4;}
export function makePattern(scene){const sets=scene==='drop'?[[0,4,8,12],[4,12],[0,2,4,6,8,10,12,14],[0,3,6,8,11,14]]:scene==='break'?[[0,8],[],[2,6,10,14],[0,6,10]]:[[0,4,8,12],[4,12],[2,6,10,14],[]];return sets.map(a=>Array.from({length:16},(_,i)=>a.includes(i)));}
