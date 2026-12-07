import styled from 'styled-components';
const Surface=styled.article`
  position:relative;min-width:0;padding:${p=>p.$compact?'1rem':'1.5rem'};
  background:var(--color-surface);border:1px solid var(--color-border);
  box-shadow:8px 8px 0 var(--color-shadow);overflow:hidden;
  clip-path:polygon(0 0,calc(100% - var(--card-cut)) 0,100% var(--card-cut),100% 100%,0 100%);
  transition:transform .28s cubic-bezier(.2,.8,.2,1),border-color .28s,box-shadow .28s;
  &::before{content:'';position:absolute;inset:0 auto 0 0;width:4px;background:var(--color-accent);transform:scaleY(0);transform-origin:bottom;transition:transform .3s;}
  &::after{content:'';position:absolute;top:-40%;left:-80%;width:45%;height:180%;pointer-events:none;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--color-accent) 18%,transparent),transparent);transform:rotate(18deg);transition:left .65s cubic-bezier(.2,.8,.2,1);}
  &:hover{transform:translateY(-5px);border-color:var(--color-accent);box-shadow:12px 14px 0 var(--color-shadow);}
  &:hover::before{transform:scaleY(1);}
  &:hover::after{left:145%;}
`;
export default function PersonaCard({children,compact=false,...props}){return <Surface $compact={compact} {...props}>{children}</Surface>}
