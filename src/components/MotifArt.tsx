"use client";

import type { MotifId } from "@/lib/templates";

/**
 * Original CSS/SVG motif artwork per template (categories v2).
 * Every template gets genuinely different imagery — botanical arch,
 * crescent, balloons, lantern, rose, crest, mehndi paisley, pearls,
 * confetti, photo frames, business marks — not a recolour.
 */
export default function MotifArt({
  motif, accent, deep, mid, soft, fit,
}: {
  motif: MotifId; accent: string; deep: string; mid: string; soft: string;
  fit?: "meet" | "slice";
}) {
  const common = {
    viewBox: "0 0 320 190",
    role: "img" as const,
    "aria-hidden": true,
    className: `motif-art motif-${motif}`,
    preserveAspectRatio: `xMidYMid ${fit ?? (motif.startsWith("photo-") || motif === "business-split" ? "slice" : "meet")}`,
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
  const photoScene = (variant:string) => {
    if (variant === "story") return (
      <g>
        <rect width="320" height="190" fill="#fff1d6"/>
        <path d="M0 0 h320 v118 q-80 34 -160 10 q-80 -24 -160 6Z" fill={mid}/>
        {Array.from({length:9},(_,i)=>(<path key={i} d={`M${i*40} 6 q20 26 40 0 l-20 30Z`} fill={["#f06423","#0e9594","#f2c063","#d64570"][i%4]}/>))}
        {confetti}
        <g><rect x="104" y="128" width="112" height="42" rx="8" fill="#fff8e6"/><rect x="118" y="102" width="84" height="34" rx="8" fill="#d64570"/><path d="M118 110 q14 14 28 0 q14 14 28 0 q14 14 28 0" fill="none" stroke="#fff8e6" strokeWidth="5"/><g stroke={accent} strokeWidth="3" strokeLinecap="round"><path d="M138 102 v-20M160 102 v-24M182 102 v-20"/></g><g fill="#f2c063"><ellipse cx="138" cy="76" rx="5" ry="8"/><ellipse cx="160" cy="72" rx="5" ry="8"/><ellipse cx="182" cy="76" rx="5" ry="8"/></g></g>
        <circle cx="58" cy="128" r="20" fill="#5b8def"/><circle cx="264" cy="122" r="24" fill="#0e9594"/>
      </g>);
    if (variant === "frame") return (
      <g>
        <rect width="320" height="190" fill={deep}/>
        {stars}
        <path d="M52 190 V92 a108 78 0 0 1 216 0 V190Z" fill={soft}/>
        <path d="M70 190 V100 a90 64 0 0 1 180 0 V190Z" fill={mid}/>
        {crescent(160,74,0.62)}
        <path d="M70 190 v-28 q30 -26 52 -4 q10 -30 38 -30 q26 0 36 24 q28 -20 54 2 V190Z" fill={deep}/>
        <g fill="#ffe9a8"><rect x="112" y="152" width="10" height="18" rx="5"/><rect x="155" y="146" width="10" height="18" rx="5"/><rect x="198" y="152" width="10" height="18" rx="5"/></g>
        {lantern(42,104,0.52)}{lantern(282,104,0.52)}
      </g>);
    return (
      <g>
        <rect width="320" height="190" fill="#f7e3d3"/>
        <circle cx="160" cy="76" r="38" fill={accent} opacity="0.9"/>
        <path d="M0 138 q70 -42 128 -12 q58 28 104 2 q48 -26 88 4 V190 H0Z" fill={mid}/>
        <path d="M0 164 q90 -34 170 -8 q82 26 150 -4 V190 H0Z" fill={deep}/>
        <g fill="#fff8e6"><circle cx="136" cy="104" r="15"/><path d="M112 162 q10 -44 30 -44 q18 0 22 44Z"/><circle cx="184" cy="102" r="14"/><path d="M160 162 q6 -42 26 -42 q20 0 28 42Z"/></g>
        <path d="M146 128 q14 12 28 0" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round"/>
        {leaves(18,1)}{leaves(302,-1)}
      </g>);
  };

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
      return <svg {...common}><path d="M36 168 q124 30 248 0" fill="none" stroke={mid} strokeWidth="3"/><g>{Array.from({length:13},(_,i)=>{const a=Math.PI*(i/12);return <circle key={i} cx={160+118*Math.cos(a)} cy={116-82*Math.sin(a)} r={i%2?6:8.5} fill="#fffdf2" stroke={accent} strokeWidth="1.8"/>;})}</g><g>{Array.from({length:9},(_,i)=>(<circle key={i} cx={72+i*22} cy={168+Math.sin(i/8*Math.PI)*10} r="6" fill="#fffdf2" stroke={accent} strokeWidth="1.6"/>))}</g><path d="M104 132 a58 48 0 0 1 112 0 q-14 22 -56 22 q-42 0 -56 -22Z" fill={soft} stroke={mid} strokeWidth="3"/><path d="M160 86 v62 M126 96 q10 28 6 52 M194 96 q-10 28 -6 52" fill="none" stroke={mid} strokeWidth="2.4"/><circle cx="160" cy="122" r="21" fill="#fffdf2" stroke={accent} strokeWidth="3"/><circle cx="152" cy="114" r="6" fill="#ffffff"/><path d="M52 62 q10 -14 24 -8 M268 62 q-10 -14 -24 -8" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round"/></svg>;
    case "ornate":
      return <svg {...common}><g fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round"><path d="M160 12 q30 36 0 66 q-30 -30 0 -66Z"/><path d="M160 28 q16 20 0 36 q-16 -16 0 -36Z"/><path d="M88 42 q44 6 54 44 q-42 -2 -54 -44Z"/><path d="M232 42 q-44 6 -54 44 q42 -2 54 -44Z"/><path d="M54 104 q34 -28 66 -8 q-30 24 -66 8Z"/><path d="M266 104 q-34 -28 -66 -8 q30 24 66 8Z"/><path d="M96 142 q64 26 128 0"/><path d="M116 156 q44 16 88 0"/></g><circle cx="160" cy="96" r="13" fill={accent}/><circle cx="160" cy="96" r="6" fill="#fff8e6"/><g fill={accent}>{[70,105,140,180,215,250].map(x=><circle key={x} cx={x} cy="172" r="3.2"/>)}</g></svg>;
    case "minimal":
      return <svg {...common}><path d="M70 96 h180" stroke={accent} strokeWidth="2"/><path d="M160 58 q20 24 0 44 q-20 -20 0 -44Z" fill="none" stroke={accent} strokeWidth="2.5"/><circle cx="160" cy="124" r="4" fill={accent}/><path d="M104 140 h112" stroke={accent} strokeWidth="1.5" opacity="0.7"/></svg>;
    case "eid-crescent":
      return <svg {...common}>{stars}{crescent(132,88,1.15)}{lantern(248,104,0.78)}<path d="M0 190 v-34 q40 -30 74 -6 q12 -34 44 -34 q30 0 42 28 q34 -24 68 0 q12 -30 46 -28 q34 2 46 32 V190Z" fill={deep}/><g fill={accent}><rect x="92" y="138" width="10" height="16" rx="5"/><rect x="158" y="132" width="10" height="16" rx="5"/><rect x="226" y="140" width="10" height="16" rx="5"/></g></svg>;
    case "simple-arch":
      return <svg {...common}><path d="M92 190 V86 a68 64 0 0 1 136 0 V190Z" fill={soft} stroke={accent} strokeWidth="3"/><path d="M112 190 V94 a48 46 0 0 1 96 0 V190" fill="none" stroke={mid} strokeWidth="2.5"/>{leaves(52,1)}{leaves(268,-1)}</svg>;
    case "simple-stripe":
      return <svg {...common}><g>{[0,1,2,3,4].map(i=><rect key={i} x={i*68-20} y="-30" width="34" height="260" fill={i%2?mid:accent} opacity={i%2?0.75:0.55} transform="rotate(18 160 95)"/>)}</g><circle cx="160" cy="94" r="46" fill="#fffdf4" stroke={accent} strokeWidth="3"/><path d="M132 112 l28 -44 28 44 M143 94 h34" fill="none" stroke={deep} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case "simple-confetti":
      return <svg {...common}>{confetti}<ellipse cx="160" cy="172" rx="92" ry="10" fill={soft}/><rect x="82" y="126" width="156" height="42" rx="10" fill="#d64570"/><rect x="102" y="92" width="116" height="40" rx="10" fill="#fff8e6"/><path d="M102 102 q16 16 32 0 q16 16 32 0 q16 16 32 0 q10 10 20 2" fill="none" stroke="#f06423" strokeWidth="6"/><g stroke={deep} strokeWidth="3.5" strokeLinecap="round"><path d="M128 92 v-24M160 92 v-30M192 92 v-24"/></g><g fill="#f2c063"><ellipse cx="128" cy="60" rx="6" ry="10"/><ellipse cx="160" cy="54" rx="6" ry="10"/><ellipse cx="192" cy="60" rx="6" ry="10"/></g><path d="M62 150 q-18 -22 0 -40 M258 150 q18 -22 0 -40" fill="none" stroke="#0e9594" strokeWidth="4" strokeLinecap="round"/></svg>;
    case "photo-arch":
      return <svg {...common}><defs><clipPath id="cg-photo-arch"><path d="M58 190 V84 a102 78 0 0 1 204 0 V190Z"/></clipPath></defs><g clipPath="url(#cg-photo-arch)">{photoScene("arch")}</g><path d="M58 190 V84 a102 78 0 0 1 204 0 V190" fill="none" stroke={accent} strokeWidth="5"/></svg>;
    case "photo-story":
      return <svg {...common}>{photoScene("story")}{confetti}<rect x="14" y="14" width="292" height="162" rx="18" fill="none" stroke="#fff8e6" strokeWidth="3" opacity="0.8"/></svg>;
    case "photo-frame":
      return <svg {...common}>{stars}{photoScene("frame")}{crescent(52,52,0.48)}{lantern(276,92,0.58)}</svg>;
    case "business-center":
      return <svg {...common}><path d="M160 18 l62 62 -62 62 -62 -62Z" fill={deep} stroke={accent} strokeWidth="4"/><path d="M160 36 l44 44 -44 44 -44 -44Z" fill="none" stroke={accent} strokeWidth="2"/><path d="M160 52 l24 28 -24 28 -24 -28Z" fill={accent}/><path d="M52 168 h216" stroke={accent} strokeWidth="3"/><path d="M96 180 h128" stroke={accent} strokeWidth="2" opacity="0.65"/></svg>;
    case "business-split":
      return <svg {...common}><rect width="128" height="190" fill={deep}/><circle cx="64" cy="82" r="38" fill="none" stroke={accent} strokeWidth="3.5"/><path d="M42 104 l22 -42 22 42 M50 88 h28" fill="none" stroke="#fff8e6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><g stroke={mid} strokeWidth="7" strokeLinecap="round"><path d="M156 56 h118"/><path d="M156 92 h92"/><path d="M156 128 h108"/></g><g fill={accent}><circle cx="142" cy="56" r="5"/><circle cx="142" cy="92" r="5"/><circle cx="142" cy="128" r="5"/></g></svg>;
    case "business-menu":
      return <svg {...common}><rect x="30" y="14" width="260" height="162" fill="none" stroke={accent} strokeWidth="3"/><rect x="42" y="26" width="236" height="138" fill="none" stroke={accent} strokeWidth="1.5"/><path d="M92 118 a68 52 0 0 1 136 0Z" fill={accent}/><path d="M108 118 a52 38 0 0 1 104 0" fill="none" stroke="#fff8e6" strokeWidth="3" opacity="0.75"/><circle cx="160" cy="60" r="7" fill={accent}/><path d="M76 130 h168" stroke={accent} strokeWidth="5" strokeLinecap="round"/><g stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.8"><path d="M104 150 h112M122 162 h76"/></g></svg>;
    default:
      return <svg {...common}>{leaves(60,1)}{leaves(260,-1)}</svg>;
  }
}
