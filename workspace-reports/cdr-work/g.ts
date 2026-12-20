import { PUNJAB_COURT_GLOSSARY as G } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
console.log(G.map((g:any)=>`${g.romanPunjabi} / ${g.gurmukhi} / ${g.englishLegal}`).join('; '));
