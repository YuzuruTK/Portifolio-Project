import { motion, useReducedMotion } from 'framer-motion';
import styled from 'styled-components';
import Header from './Header';
const Main=styled.main`width:min(1440px,100%);margin:0 auto;padding:clamp(2rem,5vw,4.5rem) clamp(1rem,5vw,4.5rem) 5rem;min-height:calc(100vh - 76px);`;
export default function Layout({children}){const reduceMotion=useReducedMotion();return <><Header/><Main><motion.div initial={{opacity:0,y:reduceMotion?0:18}} animate={{opacity:1,y:0}} transition={{duration:reduceMotion?0:.42,ease:[.2,.8,.2,1]}}>{children}</motion.div></Main></>}
