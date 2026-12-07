import { motion, useAnimate, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import PersonaCard from '../components/ui/PersonaCard';

const HomeSequence = styled(motion.div)`
  display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden;
  padding:clamp(.8rem,1.8vh,1.5rem) clamp(1rem,4vw,3.5rem) .75rem;
  ${p=>!p.$reduceMotion&&'& [data-home-reveal]{opacity:0;transform:translate3d(0,24px,0);filter:blur(6px);will-change:opacity,transform,filter;}'}
  @media(max-width:800px){padding:.65rem 1rem .55rem;}
`;
const Hero=styled.section`
  position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(250px,.65fr);
  align-items:center;gap:clamp(1.5rem,4vw,4.5rem);flex:1;min-height:0;padding:.5rem 0 1rem;
  @media(max-width:800px){grid-template-columns:1fr;grid-template-rows:auto auto;align-content:center;gap:clamp(.8rem,2vh,1.3rem);padding:.25rem 0 .65rem;}
  @media(max-height:680px) and (min-width:801px){gap:1.5rem;padding:0;}
`;
const Copy=styled(motion.div)`position:relative;z-index:2;min-width:0;`;
const Eyebrow=styled(motion.p)`display:flex;align-items:center;gap:.7rem;margin:0 0 clamp(.65rem,1.8vh,1.4rem);color:var(--color-accent);font:600 .72rem var(--font-mono);letter-spacing:.12em;text-transform:uppercase;&::before{content:'';width:28px;height:2px;background:currentColor;}`;
const Name=styled(motion.h1)`
  position:relative;max-width:100%;color:var(--color-text);font-size:clamp(4.2rem,10.5vw,10rem);line-height:.76;letter-spacing:-.065em;isolation:isolate;
  span{display:block;position:relative;color:var(--color-accent);margin-left:clamp(.7rem,5vw,4.5rem);text-shadow:5px 5px 0 color-mix(in srgb,var(--color-accent) 18%,transparent);}
  span::after{content:'BURON.';position:absolute;inset:0;color:transparent;-webkit-text-stroke:1px var(--color-text);opacity:.18;transform:translate(6px,6px);z-index:-1;}
  @media(max-width:800px){font-size:clamp(4.2rem,15vw,7.4rem);}
  @media(max-height:680px) and (min-width:801px){font-size:clamp(4rem,8.5vw,7.5rem);}
`;
const Role=styled(motion.p)`max-width:590px;margin:clamp(1rem,2.2vh,1.8rem) 0 clamp(.9rem,2vh,1.5rem);color:var(--color-muted);font-size:clamp(.88rem,1.35vw,1.08rem);line-height:1.6;`;
const Actions=styled(motion.div)`display:flex;flex-wrap:wrap;gap:.75rem;`;
const Action=styled(Link)`
  position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:.7rem;min-height:44px;padding:.72rem 1.15rem;
  color:var(--color-background);background:var(--color-accent);border:1px solid var(--color-accent);font:700 .7rem var(--font-mono);
  letter-spacing:.06em;text-transform:uppercase;transform:skewX(-8deg);transition:transform .25s,box-shadow .25s,background .25s;
  &::after{content:'';position:absolute;inset:-20% auto -20% -50%;width:35%;background:rgba(255,255,255,.38);transform:skewX(-18deg);transition:left .45s;}
  &:hover{color:var(--color-background);background:var(--color-text);border-color:var(--color-text);transform:skewX(-8deg) translateY(-3px);box-shadow:6px 6px 0 var(--color-shadow);}
  &:hover::after{left:130%;}
  &.secondary{color:var(--color-text);background:transparent;border-color:var(--color-border);}
  &.secondary:hover{color:var(--color-background);background:var(--color-accent);border-color:var(--color-accent);}
`;
const Orbit=styled.div`
  position:absolute;z-index:-1;right:2%;top:7%;width:clamp(210px,31vw,410px);aspect-ratio:1;border:1px solid var(--color-border);
  border-radius:50%;opacity:.48;pointer-events:none;animation:persona-spin 42s linear infinite;
  &::before,&::after{content:'';position:absolute;border:1px dashed var(--color-accent);border-radius:50%;inset:12%;transform:rotate(35deg) scaleX(.56);}
  &::after{inset:27%;border-style:solid;transform:rotate(-42deg) scaleX(.72);}
  @media(max-width:800px){right:-12%;top:0;width:48vw;opacity:.2;}
`;
const OrbitDot=styled.i`position:absolute;top:10%;left:50%;width:10px;height:10px;border-radius:50%;background:var(--color-accent);box-shadow:0 0 22px var(--color-accent);animation:persona-pulse 2.2s ease-in-out infinite;`;
const Side=styled(motion.div)`
  position:relative;z-index:2;display:flex;flex-direction:column;gap:clamp(.65rem,1.5vh,1rem);min-width:0;
  @media(max-width:800px){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem;}
`;
const FloatCard=styled(motion.div)`min-width:0;transform-style:preserve-3d;&:nth-child(2){margin-left:clamp(0px,2vw,28px);}@media(max-width:800px){&:nth-child(2){margin-left:0;}}`;
const CardLabel=styled.p`margin:0 0 .55rem;color:var(--color-accent);font:600 .62rem var(--font-mono);letter-spacing:.1em;text-transform:uppercase;`;
const CardTitle=styled.h3`font-size:clamp(1.45rem,2.3vw,2rem);line-height:.95;letter-spacing:-.02em;`;
const CardCopy=styled.p`margin:.6rem 0 0;color:var(--color-muted);font-size:clamp(.72rem,.95vw,.84rem);line-height:1.5;`;
const CardIndex=styled.span`position:absolute;right:.85rem;top:.85rem;color:var(--color-muted);font:.6rem var(--font-mono);`;
const Marquee=styled(motion.div)`
  position:relative;flex:0 0 auto;overflow:hidden;margin:0 calc(clamp(1rem,4vw,3.5rem) * -1);padding:.68rem 0;color:var(--color-background);background:var(--color-accent);
  transform:rotate(-.8deg) scale(1.015);font:800 clamp(.9rem,1.7vw,1.2rem) var(--font-display);letter-spacing:.12em;text-transform:uppercase;
  &::before,&::after{content:'';position:absolute;z-index:1;top:0;bottom:0;width:50px;pointer-events:none;}
  &::before{left:0;background:linear-gradient(90deg,var(--color-accent),transparent);}
  &::after{right:0;background:linear-gradient(-90deg,var(--color-accent),transparent);}
  @media(max-width:800px){margin-inline:-1rem;padding:.55rem 0;}
`;
const MarqueeTrack=styled.div`display:flex;width:max-content;animation:persona-marquee 32s linear infinite;&:hover{animation-play-state:paused;}span{padding:0 1.2rem;white-space:nowrap;}b{font-size:.7em;}`;
const Bottom=styled(motion.div)`
  display:flex;justify-content:space-between;gap:1rem;flex:0 0 auto;padding-top:.75rem;margin-top:.8rem;border-top:1px solid var(--color-border);
  color:var(--color-muted);font:.6rem var(--font-mono);letter-spacing:.08em;text-transform:uppercase;
  @media(max-width:560px){gap:.35rem;font-size:.53rem;}
`;
const Corner=styled.span`position:absolute;width:18px;height:18px;border-color:var(--color-accent);border-style:solid;opacity:.8;&.top{top:-7px;left:-7px;border-width:2px 0 0 2px;}&.bottom{right:-7px;bottom:-7px;border-width:0 2px 2px 0;}`;

export default function Home(){
  const reduceMotion=useReducedMotion()===true;
  const [scope, animate]=useAnimate();
  useEffect(()=>{
    if(reduceMotion||!scope.current)return;
    const controls=[...scope.current.querySelectorAll('[data-home-reveal]')].map((element,index)=>animate(element,{opacity:1,y:0,filter:'blur(0px)'},{duration:.58,delay:index*.1,ease:[.22,1,.36,1]}));
    return ()=>controls.forEach(control=>control.stop());
  },[animate,reduceMotion,scope]);
  const cardMotion=reduceMotion?{}:{whileHover:{y:-7,rotateX:2,rotateY:-2,transition:{type:'spring',stiffness:260,damping:18}}};
  return <HomeSequence ref={scope} $reduceMotion={reduceMotion}>
    <Hero>
      {!reduceMotion&&<Orbit aria-hidden="true"><OrbitDot/></Orbit>}
      <Copy>
        <Eyebrow data-home-reveal>Software · Systems · Data <span>✦</span></Eyebrow>
        <Name data-home-reveal>GABRIEL<span>BURON.</span></Name>
        <Role data-home-reveal>Systems Analyst Assistant & Software Developer. I turn complex systems, data and everyday problems into practical software.</Role>
        <Actions data-home-reveal><Action to="/projects">Explore projects <span>↗</span></Action><Action className="secondary" to="/about">Get to know me <span>＋</span></Action></Actions>
      </Copy>
      <Side>
        <FloatCard data-home-reveal {...cardMotion}><PersonaCard><Corner className="top"/><Corner className="bottom"/><CardIndex>NO. 001</CardIndex><CardLabel>01 / Current status</CardLabel><CardTitle>Building<br/>useful things.</CardTitle><CardCopy>Working with software development, SQL, data analysis and internal systems.</CardCopy></PersonaCard></FloatCard>
        <FloatCard data-home-reveal {...cardMotion}><PersonaCard><Corner className="top"/><Corner className="bottom"/><CardIndex>NO. 002</CardIndex><CardLabel>02 / Technical focus</CardLabel><CardTitle>Code meets<br/>data.</CardTitle><CardCopy>PostgreSQL · TypeScript · React · Cloudflare · Python</CardCopy></PersonaCard></FloatCard>
      </Side>
    </Hero>
    <Marquee data-home-reveal aria-label="Development focus"><MarqueeTrack><span>DESIGN <b>✳</b> BUILD <b>✳</b> BREAK <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b> SOFTWARE <b>✳</b> SYSTEMS <b>✳</b> DATA <b>✳</b></span><span aria-hidden="true">DESIGN <b>✳</b> BUILD <b>✳</b> BREAK <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b> SOFTWARE <b>✳</b> SYSTEMS <b>✳</b> DATA <b>✳</b></span></MarqueeTrack></Marquee>
    <Bottom data-home-reveal><span>Computer Science · Unijuí</span><span>Based in Ijuí, Brazil</span><span>Portfolio / 2026</span></Bottom>
  </HomeSequence>;
}
