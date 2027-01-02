"use client";

import type { MotifId } from "@/lib/templates";

/**
 * Original CSS/SVG motif artwork per template (categories v2).
 * Every template gets genuinely different imagery — botanical arch,
 * crescent, balloons, lantern, rose, crest, mehndi paisley, pearls,
 * confetti, photo frames, business marks — not a recolour.
 */
export default function MotifArt({
  motif, accent, deep, mid, soft,
}: {
  motif: MotifId; accent: string; deep: string; mid: string; soft: string;
}) {
  const common = {
    viewBox: "0 0 320 190",
    role: "img" as const,
    "aria-hidden": true,
    className: `motif-art motif-${motif}`,
    preserveAspectRatio: "xMidYMid slice",
  };
  const stars = (
    <g fill={accent}>
      {[[38,34],[78,18],[250,24],[288,52],[214,14],[112,26],[300,110],[22,96]].map(([x,y],i)=>(
        <path key={i} d={`M${x} ${y-7} L${x+2} ${y-2} L${x+7} ${y} L${x+2} ${y+2} L${x} ${y+7} L${x-2} ${y+2} L${x-7} ${y} L${x-2} ${y-2} Z`} opacity={0.55+ (i%3)*0.2}/>
      ))}
    </g>
  );
  const leaves = (cx:number, flip=1) => (
    <g fill="none" stroke={mid} strokeWidth="3" strokeLinecap="round">
      <path d={`M${cx} 178 C ${cx+flip*6} 120, ${cx+flip*26} 70, ${cx+flip*52} 34`} />
      {[0,1,2,3,4].map(i=>(
        <path key={i} fill={i%2?mid:deep} stroke="none" opacity={0.9}
          d={`M${cx+flip*(8+i*10)} ${150-i*27} q ${flip*30} ${-6-i*2} ${flip*38} ${-26-i*3} q ${flip*-30} ${2} ${flip*-38} ${26+i*3} Z`}/>
      ))}
    </g>
  );
  const lantern = (x:number,y:number,s=1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="-70" x2="0" y2="-34" stroke={accent} strokeWidth="2"/>
      <circle cx="0" cy="8" r="34" fill={accent} opacity="0.22"/>
      <path d="M-16 -34 h32 l6 12 h-44 Z" fill={accent}/>
      <path d="M-22 -22 h44 l8 52 q-30 14 -60 0 Z" fill="#f7c948" stroke={accent} strokeWidth="2.5"/>
      <path d="M-12 -22 v54 M0 -22 v58 M12 -22 v54" stroke={accent} strokeWidth="2" fill="none" opacity="0.75"/>
      <circle cx="0" cy="4" r="9" fill="#fff3c4"/>
      <path d="M-14 34 h28 l-5 10 h-18 Z" fill={accent}/>
      <path d="M0 44 v22 M-8 44 l-4 18 M8 44 l4 18" stroke={accent} strokeWidth="2.5" strokeLinecap="round"/>
    </g>
  );
  const balloon = (x:number,y:number,c:string,s=1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 34 C -14 66, 14 88, 0 122" fill="none" stroke={deep} strokeWidth="1.8" opacity="0.55"/>
      <ellipse cx="0" cy="0" rx="27" ry="34" fill={c}/>
      <ellipse cx="-9" cy="-13" rx="8" ry="14" fill="#ffffff" opacity="0.38"/>
      <path d="M-6 33 h12 l-6 9 Z" fill={c}/>
    </g>
  );
  const rose = (x:number,y:number,s=1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 26 C -4 70, 6 104, -2 142" fill="none" stroke="#3f6b3a" strokeWidth="4" strokeLinecap="round"/>
      <path d="M-2 82 q-34 -4 -42 -30 q30 -2 42 30Z" fill="#4c7a45"/>
      <path d="M1 108 q32 -8 44 -34 q-32 0 -44 34Z" fill="#5d8a52"/>
      {[30,23,16,9].map((r,i)=>(
        <path key={r} fill={["#a63d50","#c04a63","#d4657f","#e58aa0"][i]}
          d={`M${-r} 0 a${r} ${r*0.92} 0 1 1 ${r*2} 0 a${r} ${r*0.92} 0 1 1 ${-r*2} 0 M${-r*0.55} ${-r*0.4} q${r*0.55} ${-r*0.5} ${r*1.1} 0 q${-r*0.55} ${r*0.55} ${-r*1.1} 0Z`}/>
      ))}
      <path d="M-7 -2 q7 -8 14 0 q-7 7 -14 0Z" fill="#8e2f45"/>
    </g>
  );
  const crescent = (x:number,y:number,s=1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M34 -52 A58 58 0 1 0 34 52 A45 45 0 1 1 34 -52Z" fill={accent}/>
      <path d="M52 -30 l4 11 11 1 -9 7 3 11 -9 -7 -10 6 3 -11 -8 -8 11 -1Z" fill={accent}/>
    </g>
  );
  const paisley = (x:number,y:number,c:string,r=0,s=1) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 -34 C 26 -18, 30 14, 12 30 C -6 46, -34 34, -34 8 C -34 -14, -16 -24, 0 -34Z" fill="none" stroke={c} strokeWidth="3.5"/>
      <circle cx="-2" cy="4" r="12" fill="none" stroke={c} strokeWidth="3"/>
      <circle cx="-2" cy="4" r="4.5" fill={c}/>
      {[0,60,120,180,240,300].map(a=>(
        <circle key={a} cx={-2+19*Math.cos(a*Math.PI/180)} cy={4+19*Math.sin(a*Math.PI/180)} r="2.6" fill={c}/>
      ))}
    </g>
  );
  const confetti = (
    <g>
      {Array.from({length:42},(_,i)=>{
        const x=(i*47)%320, y=(i*29)%170, c=["#f06423","#0e9594","#f2c063","#d64570","#5b8def"][i%5];
        return i%3===0
          ? <circle key={i} cx={x} cy={y} r={3+(i%3)} fill={c} opacity="0.9"/>
          : <rect key={i} x={x} y={y} width="10" height="4" rx="2" fill={c} opacity="0.9" transform={`rotate(${(i*37)%160} ${x} ${y})`}/>;
      })}
    </g>
  );
  const photoScene = (variant:string) => (
    <g>
      <rect width="320" height="190" fill={soft}/>
      <circle cx="252" cy="42" r="24" fill={accent} opacity="0.85"/>
      <path d="M0 150 L84 74 L150 128 L214 62 L320 142 V190 H0Z" fill={mid} opacity="0.75"/>
      <path d="M0 172 L110 104 L196 156 L262 108 L320 150 V190 H0Z" fill={deep}/>
      {variant!=="frame" && <g fill="#fff8e6"><circle cx="128" cy="96" r="17"/><path d="M104 150 q24 -38 48 0Z"/><circle cx="178" cy="92" r="15"/><path d="M156 150 q22 -34 44 0Z"/></g>}
      {variant==="frame" && <g><rect x="92" y="22" width="136" height="146" rx="8" fill="#fffdf4" stroke={accent} strokeWidth="5"/><rect x="106" y="36" width="108" height="92" fill={mid}/><circle cx="140" cy="66" r="13" fill={accent}/><path d="M106 128 L150 82 L184 112 L202 94 L214 128Z" fill={deep}/><path d="M128 150 h64" stroke={accent} strokeWidth="4" strokeLinecap="round"/></g>}
    </g>
  );

  switch (motif) {
    case "botanical":
      return <svg {...common}><path d="M62 190 V96 a98 82 0 0 1 196 0 V190" fill="none" stroke={accent} strokeWidth="3"/><path d="M78 190 V100 a82 68 0 0 1 164 0 V190" fill="none" stroke={mid} strokeWidth="2" opacity="0.7"/>{leaves(44,1)}{leaves(276,-1)}<g fill={accent}>{[96,128,160,192,224].map((x,i)=><circle key={x} cx={x} cy={34+Math.abs(i-2)*10} r="4"/>)}</g></svg>;
    case "crescent":
      return <svg {...common}>{stars}{crescent(160,92,1.05)}<path d="M0 190 q80 -34 160 -12 q84 22 160 -8 V190Z" fill={mid} opacity="0.55"/>{lantern(52,108,0.62)}{lantern(272,104,0.55)}</svg>;
    case "balloons":
      return <svg {...common}>{confetti}{balloon(74,58,"#d64570")}{balloon(132,38,"#f2c063",0.9)}{balloon(196,52,"#0e9594",1.05)}{balloon(256,40,"#5b8def",0.85)}<path d="M0 190 q160 -26 320 0 V190Z" fill={soft}/></svg>;
    case "lantern":
      return <svg {...common}>{stars}{lantern(160,96,1.12)}{lantern(62,82,0.72)}{lantern(262,78,0.66)}<ellipse cx="160" cy="182" rx="130" ry="10" fill={accent} opacity="0.25"/></svg>;
    case "rose":
      return <svg {...common}><path d="M36 18 h248 v154 h-248Z" fill="none" stroke={accent} strokeWidth="2" opacity="0.55"/><path d="M36 18 l124 76 124 -76" fill="none" stroke={accent} strokeWidth="2" opacity="0.55"/>{rose(96,66,0.92)}{rose(224,58,0.72)}{leaves(282,-1)}</svg>;
    case "crest":
      return <svg {...common}><path d="M160 14 l74 24 v62 q0 58 -74 82 q-74 -24 -74 -82 V38Z" fill={deep} stroke={accent} strokeWidth="4"/><path d="M160 30 l58 19 v50 q0 46 -58 66 q-58 -20 -58 -66 V49Z" fill="none" stroke={accent} strokeWidth="2"/><path d="M118 118 l42 -62 42 62 M132 96 h56" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><path d="M92 176 q68 18 136 0" fill="none" stroke={accent} strokeWidth="3"/></svg>;
    case "mehndi":
      return <svg {...common}><rect x="10" y="10" width="300" height="170" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round"/>{paisley(82,92,accent,-14)}{paisley(160,82,"#fff3d6",8,1.12)}{paisley(240,94,accent,16)}<g fill={accent}>{[42,92,142,192,242,282].map(x=><circle key={x} cx={x} cy="168" r="3.5"/>)}</g></svg>;
    case "pearl":
      return <svg {...common}><path d="M42 176 V92 a118 82 0 0 1 236 0 V176" fill="none" stroke={mid} strokeWidth="2.5"/><g>{Array.from({length:15},(_,i)=>{const a=Math.PI*(i/14);return <circle key={i} cx={160+112*Math.cos(a)} cy={104-76*Math.sin(a)} r={i%2?5:7} fill="#fffdf2" stroke={accent} strokeWidth="1.6"/>;})}</g>{leaves(30,1)}{leaves(290,-1)}<circle cx="160" cy="118" r="17" fill="#fffdf2" stroke={accent} strokeWidth="2.5"/><circle cx="154" cy="111" r="5" fill="#ffffff"/></svg>;
    case "ornate":
      return <svg {...common}><g fill="none" stroke={accent} strokeWidth="3"><path d="M160 16 q28 34 0 62 q-28 -28 0 -62Z"/><path d="M96 44 q40 8 48 42 q-38 -4 -48 -42Z"/><path d="M224 44 q-40 8 -48 42 q38 -4 48 -42Z"/></g><circle cx="160" cy="96" r="15" fill={accent}/>{leaves(58,1)}{leaves(262,-1)}<path d="M70 172 h180" stroke={accent} strokeWidth="2.5"/></svg>;
    case "minimal":
      return <svg {...common}><path d="M70 96 h180" stroke={accent} strokeWidth="2"/><path d="M160 58 q20 24 0 44 q-20 -20 0 -44Z" fill="none" stroke={accent} strokeWidth="2.5"/><circle cx="160" cy="124" r="4" fill={accent}/><path d="M104 140 h112" stroke={accent} strokeWidth="1.5" opacity="0.7"/></svg>;
    case "eid-crescent":
      return <svg {...common}>{stars}{crescent(132,88,1.15)}{lantern(248,104,0.78)}<path d="M0 190 v-34 q40 -30 74 -6 q12 -34 44 -34 q30 0 42 28 q34 -24 68 0 q12 -30 46 -28 q34 2 46 32 V190Z" fill={deep}/><g fill={accent}><rect x="92" y="138" width="10" height="16" rx="5"/><rect x="158" y="132" width="10" height="16" rx="5"/><rect x="226" y="140" width="10" height="16" rx="5"/></g></svg>;
    case "simple-arch":
      return <svg {...common}><path d="M92 190 V86 a68 64 0 0 1 136 0 V190Z" fill={soft} stroke={accent} strokeWidth="3"/><path d="M112 190 V94 a48 46 0 0 1 96 0 V190" fill="none" stroke={mid} strokeWidth="2.5"/>{leaves(52,1)}{leaves(268,-1)}</svg>;
    case "simple-stripe":
      return <svg {...common}><g>{[0,1,2,3,4].map(i=><rect key={i} x={i*68-20} y="-30" width="34" height="260" fill={i%2?mid:accent} opacity={i%2?0.75:0.55} transform="rotate(18 160 95)"/>)}</g><circle cx="160" cy="94" r="46" fill="#fffdf4" stroke={accent} strokeWidth="3"/><path d="M132 112 l28 -44 28 44 M143 94 h34" fill="none" stroke={deep} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case "simple-confetti":
      return <svg {...common}>{confetti}{balloon(66,62,"#d64570",0.88)}{balloon(258,56,"#0e9594",0.92)}<path d="M104 150 q56 -26 112 0" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round"/></svg>;
    case "photo-arch":
      return <svg {...common}><defs><clipPath id="cg-photo-arch"><path d="M58 190 V84 a102 78 0 0 1 204 0 V190Z"/></clipPath></defs><g clipPath="url(#cg-photo-arch)">{photoScene("arch")}</g><path d="M58 190 V84 a102 78 0 0 1 204 0 V190" fill="none" stroke={accent} strokeWidth="5"/></svg>;
    case "photo-story":
      return <svg {...common}>{photoScene("story")}{confetti}<rect x="14" y="14" width="292" height="162" rx="18" fill="none" stroke="#fff8e6" strokeWidth="3" opacity="0.8"/></svg>;
    case "photo-frame":
      return <svg {...common}>{stars}{photoScene("frame")}{crescent(52,52,0.48)}{lantern(276,92,0.58)}</svg>;
    case "business-center":
      return <svg {...common}><circle cx="160" cy="88" r="58" fill={deep} stroke={accent} strokeWidth="4"/><circle cx="160" cy="88" r="46" fill="none" stroke={accent} strokeWidth="1.8"/><path d="M126 118 l34 -58 34 58 M138 96 h44" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><path d="M58 168 h204" stroke={accent} strokeWidth="3"/></svg>;
    case "business-split":
      return <svg {...common}><rect width="128" height="190" fill={deep}/><circle cx="64" cy="82" r="38" fill="none" stroke={accent} strokeWidth="3.5"/><path d="M42 104 l22 -42 22 42 M50 88 h28" fill="none" stroke="#fff8e6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><g stroke={mid} strokeWidth="7" strokeLinecap="round"><path d="M156 56 h118"/><path d="M156 92 h92"/><path d="M156 128 h108"/></g><g fill={accent}><circle cx="142" cy="56" r="5"/><circle cx="142" cy="92" r="5"/><circle cx="142" cy="128" r="5"/></g></svg>;
    case "business-menu":
      return <svg {...common}><rect x="34" y="16" width="252" height="158" fill="none" stroke={accent} strokeWidth="3"/><rect x="46" y="28" width="228" height="134" fill="none" stroke={accent} strokeWidth="1.5"/>{lantern(160,86,0.82)}<path d="M76 152 h168" stroke={accent} strokeWidth="2.5"/></svg>;
    default:
      return <svg {...common}>{leaves(60,1)}{leaves(260,-1)}</svg>;
  }
}
