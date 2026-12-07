import styled from 'styled-components';
const Wrap=styled.div`display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;`;
const Index=styled.span`color:var(--color-accent);font:600 .75rem var(--font-mono);letter-spacing:.1em;`;
const Heading=styled.h2`color:var(--color-text);font-size:clamp(2.4rem,6vw,4.5rem);letter-spacing:-.02em;`;
const Rule=styled.span`height:2px;flex:1;background:var(--color-border);`;
export default function SectionHeading({index='01',children}){return <Wrap><Index>{index} /</Index><Heading>{children}</Heading><Rule/></Wrap>}
