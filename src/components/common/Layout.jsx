import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Header from './Header';

const Main = styled.main`
  position:relative;width:min(1440px,100%);margin:0 auto;
  padding:clamp(2rem,5vw,4.5rem) clamp(1rem,5vw,4.5rem) 5rem;
  min-height:calc(100vh - 76px);
  ${p=>p.$home&&`
    width:100%;max-width:none;height:calc(100vh - 76px);height:calc(100dvh - 76px);
    min-height:0;padding:0;overflow:hidden;
  `}
`;
const PageFrame = styled(motion.div)`
  transform-origin:top center;will-change:clip-path,opacity,transform;
  ${p=>p.$home&&'height:100%;min-height:0;'}
`;
const pageVariants = {
  initial: { opacity: 0, y: 34, scale: .985, filter: 'blur(12px)', clipPath: 'inset(0 0 100% 0)' },
  enter: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0)', transition: { duration: .72, ease: [.76, 0, .24, 1] } },
  exit: { opacity: 0, y: -24, scale: .975, filter: 'blur(8px)', clipPath: 'inset(0 0 0 100%)', transition: { duration: .38, ease: [.7, 0, .84, 0] } },
};
export default function Layout({ children }) {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const isHome = location.pathname === '/';
  return <>
    <Header />
    <Main $home={isHome}>
      <AnimatePresence mode="wait" initial={isHome}>
        <PageFrame key={location.pathname} $home={isHome} variants={reduceMotion || isHome ? undefined : pageVariants} initial={reduceMotion || isHome ? false : 'initial'} animate={reduceMotion || isHome ? { opacity: 1 } : 'enter'} exit={reduceMotion || isHome ? { opacity: 1 } : 'exit'}>
          {children}
        </PageFrame>
      </AnimatePresence>
    </Main>
  </>;
}
