import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";

type SceneData = {start:number; end:number; eyebrow:string; title:string; body:string; kind?:"hero"|"score"|"quiet"; score?:string; label?:string; note?:string};

const scenes: SceneData[] = [
 {start:0,end:180,eyebrow:"A SIGNAL IN THE NOISE",title:"EVERYTHING\nSTARTS WITH\nA QUESTION.",body:"A blank screen. A thought. A possibility.",kind:"hero"},
 {start:180,end:420,eyebrow:"NOT A PERSON. NOT MAGIC.",title:"A TOOL FOR\nHUMAN IDEAS.",body:"Language becomes a sketch. A sketch becomes code. Code becomes something real.",kind:"quiet"},
 {start:420,end:690,eyebrow:"GPT-6 ASTRA · PUBLISHED EVALUATION",title:"96.0%",body:"GPQA DIAMOND · graduate-level science questions",kind:"score",score:"96.0%",label:"GPQA DIAMOND",note:"OpenAI-reported result · GPT-6 Astra"},
 {start:690,end:960,eyebrow:"MATHEMATICAL REASONING",title:"97.6%",body:"FRONTIERMATH TIER 4 (v2)",kind:"score",score:"97.6%",label:"FRONTIERMATH TIER 4",note:"OpenAI-reported result · GPT-6 Astra"},
 {start:960,end:1230,eyebrow:"ABSTRACT REASONING",title:"99.9%",body:"ARC-AGI-3",kind:"score",score:"99.9%",label:"ARC-AGI-3",note:"OpenAI-reported result · GPT-6 Astra"},
 {start:1230,end:1500,eyebrow:"SOFTWARE ENGINEERING",title:"57.9%",body:"TERMINAL-BENCH 4.0",kind:"score",score:"57.9%",label:"TERMINAL-BENCH 4.0",note:"OpenAI-reported result · GPT-6 Astra"},
 {start:1500,end:1830,eyebrow:"THE NUMBERS ARE NOT THE POINT",title:"CAPABILITY\nMEANS NOTHING\nWITHOUT PURPOSE.",body:"The point is what people make possible with the right tools.",kind:"quiet"},
 {start:1830,end:2160,eyebrow:"AND THEN SUKIEOS ENTERED THE CHAT",title:"BUILD. BREAK.\nREBUILD.",body:"Curiosity is the part that makes the future move.",kind:"hero"},
 {start:2160,end:2364,eyebrow:"OPENAI · GPT-6",title:"MAKE\nSOMETHING\nMATTER.",body:"The next idea could be yours.",kind:"hero"}
];

const Scene: React.FC<{s:SceneData}> = ({s}) => {
 const f=useCurrentFrame(), local=f-s.start;
 const enter=interpolate(local,[0,22],[0,1],{extrapolateRight:"clamp"});
 const leave=interpolate(f,[s.end-20,s.end],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const lift=interpolate(local,[0,26],[70,0],{extrapolateRight:"clamp"});
 const glow=0.55+0.45*Math.sin(f/17);
 const isScore=s.kind==="score";
 return <AbsoluteFill style={{justifyContent:"center",padding:"0 78px",opacity:enter*leave}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 80% 28%, rgba(255,103,54,.23), transparent 42%), radial-gradient(ellipse at 8% 82%, rgba(71,91,255,.20), transparent 42%)"}}/>
  <div style={{position:"absolute",inset:30,border:"1px solid rgba(255,255,255,.17)"}}/>
  <div style={{position:"absolute",top:75,left:80,right:80,display:"flex",justifyContent:"space-between",fontFamily:"Arial",fontSize:17,letterSpacing:4,color:"rgba(255,255,255,.42)"}}>
   <span>OPENAI / RESEARCH REEL</span><span>2026</span>
  </div>
  <div style={{position:"relative",transform:`translateY(${lift}px)`}}>
   <div style={{fontFamily:"Arial",fontSize:20,fontWeight:700,letterSpacing:5,color:"#ff9a70",marginBottom:34}}>{s.eyebrow}</div>
   <div style={{fontFamily:"Arial Black,Arial",fontSize:isScore?172:104,fontWeight:900,lineHeight:.93,letterSpacing:-5,color:"#fffaf4",whiteSpace:"pre-line",textShadow:`0 0 ${30+glow*30}px rgba(255,113,69,.20)`}}>{s.title}</div>
   {isScore && <div style={{width:"100%",height:7,background:"rgba(255,255,255,.13)",marginTop:40,overflow:"hidden"}}>
    <div style={{height:"100%",width:s.score,background:"linear-gradient(90deg,#ff754d,#ffd0a8)",boxShadow:"0 0 22px #ff754d"}}/>
   </div>}
   <div style={{fontFamily:"Arial",fontSize:31,lineHeight:1.35,color:"rgba(255,250,244,.82)",marginTop:34,maxWidth:850}}>{s.body}</div>
   {isScore && <div style={{fontFamily:"Arial",fontSize:16,letterSpacing:2,color:"rgba(255,255,255,.48)",marginTop:28}}>{s.note}</div>}
  </div>
  <div style={{position:"absolute",bottom:82,left:80,right:80,display:"flex",justifyContent:"space-between",fontFamily:"Arial",fontSize:15,letterSpacing:3,color:"rgba(255,255,255,.35)"}}>
   <span>GPT-6 / SIGNAL_001</span><span>{String(Math.floor(f/30)).padStart(2,"0")} SEC</span>
  </div>
 </AbsoluteFill>;
};

export const GPT6Reel: React.FC = () => {
 const frame=useCurrentFrame();
 const flash=frame>1826&&frame<1840?interpolate(frame,[1826,1832,1840],[0,.8,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}):0;
 const pulse=0.5+0.5*Math.sin(frame*Math.PI*2/16.36);
 return <AbsoluteFill style={{background:"#07080d",overflow:"hidden"}}>
  <AbsoluteFill style={{backgroundImage:"linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)",backgroundSize:"56px 56px",opacity:.38}}/>
  <AbsoluteFill style={{border:"3px solid rgba(255,128,82,.18)",opacity:pulse*.55}}/>
  {scenes.map(s=><Sequence key={s.start} from={s.start} durationInFrames={s.end-s.start}><Scene s={s}/></Sequence>)}
  <AbsoluteFill style={{background:"white",opacity:flash,pointerEvents:"none"}}/>
  <Audio src={staticFile("custom-song.mp3")} volume={f=>interpolate(f,[0,40,2320,2364],[0,.88,.88,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}/>
 </AbsoluteFill>;
};
