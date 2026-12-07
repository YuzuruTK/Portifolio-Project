import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import ThemeToggle from './ThemeToggle';
const Bar=styled.header`position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:76px;padding:.8rem clamp(1rem,4vw,3.5rem);background:color-mix(in srgb,var(--color-nav) 92%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--color-border);`;
const Brand=styled(Link)`display:inline-flex;align-items:center;gap:.65rem;color:var(--color-text);font:800 1.2rem var(--font-display);letter-spacing:.08em;white-space:nowrap;span{display:grid;place-items:center;width:34px;height:34px;color:var(--color-background);background:var(--color-accent);transform:skewX(-10deg);}`;
const Right=styled.div`display:flex;align-items:center;gap:clamp(.7rem,2vw,1.6rem);`;
export default function Header(){return <Bar><Brand to="/" aria-label="Gabriel Buron home"><span>GB</span> PORTFOLIO</Brand><Right><Navigation/><ThemeToggle/></Right></Bar>}
