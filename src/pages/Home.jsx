import { motion, useReducedMotion } from 'framer-motion';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import PersonaCard from '../components/ui/PersonaCard';

const reveal = { hidden: { opacity: 0, y: 34, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .65, ease: [.22, 1, .36, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: .11, delayChildren: .12 } } };
const Hero=styled.section`position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(250px,.65fr);align-items:center;gap:clamp(2rem,6vw,6rem);min-height:min(700px,calc(100vh - 150px));padding:2rem 0 3.5rem;@media(max-width:800px){grid-template-columns:1fr;min-height:auto;padding-top:2rem;}`;
const Copy=styled(motion.div)`position:relative;z-index:2;`;
const Eyebrow=styled(motion.p)`display:flex;align-items:center;gap:.7rem;margin:0 0 1.5rem;color:var(--color-accent);font:600 .75rem var(--font-mono);letter-spacing:.12em;text-transform:uppercase;&::before{content:'';width:28px;height:2px;background:currentColor;}`;
const Name=styled(motion.h1)`position:relative;max-width:950px;color:var(--color-text);font-size:clamp(5rem,14vw,12rem);line-height:.72;letter-spacing:-.065em;isolation:isolate;span{display:block;position:relative;color:var(--color-accent);margin-left:clamp(1rem,7vw,6rem);text-shadow:5px 5px 0 color-mix(in srgb,var(--color-accent) 18%,transparent);}span::after{content:'BURON.';position:absolute;inset:0;color:transparent;-webkit-text-stroke:1px var(--color-text);opacity:.18;transform:translate(7px,7px);z-index:-1;}`;
const Role=styled(motion.p)`max-width:620px;margin:2.2rem 0 1.7rem;color:var(--color-muted);font-size:clamp(1rem,1.7vw,1.2rem);line-height:1.7;`;
const Actions=styled(motion.div)`display:flex;flex-wrap:wrap;gap:.8rem;`;
const Action=styled(Link)`position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:.7rem;min-height:50px;padding:.85rem 1.35rem;color:var(--color-background);background:var(--color-accent);border:1px solid var(--color-accent);font:700 .75rem var(--font-mono);letter-spacing:.06em;text-transform:uppercase;transform:skewX(-8deg);transition:transform .25s,box-shadow .25s,background .25s;&::after{content:'';position:absolute;inset:-20% auto -20% -50%;width:35%;background:rgba(255,255,255,.38);transform:skewX(-18deg);transition:left .45s;}&:hover{color:var(--color-background);background:var(--color-text);border-color:var(--color-text);transform:skewX(-8deg) translateY(-4px);box-shadow:7px 7px 0 var(--color-shadow);}&:hover::after{left:130%;}&.secondary{color:var(--color-text);background:transparent;border-color:var(--color-border);}&.secondary:hover{color:var(--color-background);background:var(--color-accent);border-color:var(--color-accent);}`;
const Orbit=styled.div`position:absolute;z-index:0;right:2%;top:7%;width:clamp(230px,35vw,470px);aspect-ratio:1;border:1px solid var(--color-border);border-radius:50%;opacity:.55;pointer-events:none;animation:persona-spin 34s linear infinite;&::before,&::after{content:'';position:absolute;border:1px dashed var(--color-accent);border-radius:50%;inset:12%;transform:rotate(35deg) scaleX(.56);}&::after{inset:27%;border-style:solid;transform:rotate(-42deg) scaleX(.72);}@media(max-width:800px){right:-18%;top:3%;width:70vw;opacity:.24;}`;
const OrbitDot=styled.i`position:absolute;top:10%;left:50%;width:12px;height:12px;border-radius:50%;background:var(--color-accent);box-shadow:0 0 22px var(--color-accent);animation:persona-pulse 2.2s ease-in-out infinite;`;
const Side=styled(motion.div)`position:relative;z-index:2;display:flex;flex-direction:column;gap:1rem;perspective:1000px;@media(max-width:800px){display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));}`;
const FloatCard=styled(motion.div)`transform-style:preserve-3d;&:nth-child(2){margin-left:clamp(0px,3vw,36px);}`;
const CardLabel=styled.p`margin:0 0 .7rem;color:var(--color-accent);font:600 .68rem var(--font-mono);letter-spacing:.1em;text-transform:uppercase;`;
const CardTitle=styled.h3`font-size:1.8rem;line-height:.95;letter-spacing:-.02em;`;
const CardCopy=styled.p`margin:.7rem 0 0;color:var(--color-muted);font-size:.9rem;`;
const CardIndex=styled.span`position:absolute;right:1rem;top:1rem;color:var(--color-muted);font:.65rem var(--font-mono);`;
const Marquee=styled.div`position:relative;overflow:hidden;margin:0 calc(clamp(1rem,5vw,4.5rem) * -1);padding:.85rem 0;color:var(--color-background);background:var(--color-accent);transform:rotate(-1.2deg) scale(1.02);font:800 clamp(1rem,2vw,1.35rem) var(--font-display);letter-spacing:.12em;text-transform:uppercase;&::before,&::after{content:'';position:absolute;z-index:1;top:0;bottom:0;width:50px;pointer-events:none;}&::before{left:0;background:linear-gradient(90deg,var(--color-accent),transparent);}&::after{right:0;background:linear-gradient(-90deg,var(--color-accent),transparent);}`;
const MarqueeTrack=styled.div`display:flex;width:max-content;animation:persona-marquee 26s linear infinite;&:hover{animation-play-state:paused;}span{padding:0 1.2rem;white-space:nowrap;}b{font-size:.7em;}`;
const Bottom=styled(motion.div)`display:flex;justify-content:space-between;gap:1rem;padding-top:1.2rem;margin-top:2.2rem;border-top:1px solid var(--color-border);color:var(--color-muted);font:.65rem var(--font-mono);letter-spacing:.08em;text-transform:uppercase;@media(max-width:560px){flex-direction:column;}`;
const Corner=styled.span`position:absolute;width:22px;height:22px;border-color:var(--color-accent);border-style:solid;opacity:.8;&.top{top:-9px;left:-9px;border-width:2px 0 0 2px;}&.bottom{right:-9px;bottom:-9px;border-width:0 2px 2px 0;}`;

export default function Home(){
  const reduceMotion=useReducedMotion();
  const cardMotion=reduceMotion?{}:{whileHover:{y:-9,rotateX:3,rotateY:-3,transition:{type:'spring',stiffness:260,damping:16}}};
  return <>
    <Hero>
      {!reduceMotion&&<Orbit aria-hidden="true"><OrbitDot/></Orbit>}
      <Copy variants={stagger} initial="hidden" animate="show">
        <Eyebrow variants={reveal}>Software · Systems · Data <span>✦</span></Eyebrow>
        <Name variants={reveal}>GABRIEL<span>BURON.</span></Name>
        <Role variants={reveal}>Systems Analyst Assistant & Software Developer. I turn complex systems, data and everyday problems into practical software.</Role>
        <Actions variants={reveal}><Action to="/projects">Explore projects <span>↗</span></Action><Action className="secondary" to="/about">Get to know me <span>＋</span></Action></Actions>
      </Copy>
      <Side variants={stagger} initial="hidden" animate="show">
        <FloatCard variants={reveal} {...cardMotion}><PersonaCard><Corner className="top"/><Corner className="bottom"/><CardIndex>NO. 001</CardIndex><CardLabel>01 / Current status</CardLabel><CardTitle>Building<br/>useful things.</CardTitle><CardCopy>Working with software development, SQL, data analysis and internal systems.</CardCopy></PersonaCard></FloatCard>
        <FloatCard variants={reveal} {...cardMotion}><PersonaCard><Corner className="top"/><Corner className="bottom"/><CardIndex>NO. 002</CardIndex><CardLabel>02 / Technical focus</CardLabel><CardTitle>Code meets<br/>data.</CardTitle><CardCopy>PostgreSQL · TypeScript · React · Cloudflare · Python</CardCopy></PersonaCard></FloatCard>
      </Side>
    </Hero>
    <Marquee aria-label="Development focus"><MarqueeTrack>{Array.from({length:2},(_,i)=><span key={i}>DESIGN <b>✳</b> BUILD <b>✳</b> BREAK <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b> SOFTWARE <b>✳</b> SYSTEMS <b>✳</b> DATA <b>✳</b></span>)}</MarqueeTrack></Marquee>
    <Bottom initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.75,duration:.5}}><span>Computer Science · Unijuí</span><span>Based in Ijuí, Brazil</span><span>Portfolio / 2026</span></Bottom>
  </>;
}
