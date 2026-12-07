import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Header from './Header';

const Main = styled.main`
  position: relative; width: min(1440px, 100%); margin: 0 auto;
  padding: clamp(2rem, 5vw, 4.5rem) clamp(1rem, 5vw, 4.5rem) 5rem;
  min-height: calc(100vh - 76px);
`;
const PageFrame = styled(motion.div)`transform-origin: top center; will-change: clip-path, opacity, transform;`;
const pageVariants = {
  initial: { opacity: 0, y: 34, scale: .985, filter: 'blur(12px)', clipPath: 'inset(0 0 100% 0)' },
  enter: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0)', transition: { duration: .72, ease: [.76, 0, .24, 1], staggerChildren: .08 } },
  exit: { opacity: 0, y: -24, scale: .975, filter: 'blur(8px)', clipPath: 'inset(0 0 0 100%)', transition: { duration: .38, ease: [.7, 0, .84, 0] } },
};
export default function Layout({ children }) {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  return <>
    <Header />
    <Main>
      <AnimatePresence mode="wait" initial={false}>
        <PageFrame key={location.pathname} variants={reduceMotion ? undefined : pageVariants} initial={reduceMotion ? false : 'initial'} animate={reduceMotion ? { opacity: 1 } : 'enter'} exit={reduceMotion ? { opacity: 1 } : 'exit'}>
          {children}
        </PageFrame>
      </AnimatePresence>
    </Main>
  </>;
}
