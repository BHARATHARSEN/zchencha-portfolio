import { THEME_IDS } from "./registry";

export const themeScript = `(()=>{try{const p=new URLSearchParams(location.search),d=document.documentElement.dataset;for(const [a,k,v] of [["theme","theme",${JSON.stringify(THEME_IDS)}],["motion","intensity",["full","calm"]]]){const q=p.get(a),s="zc-"+k;if(v.includes(q)){d[k]=q;try{localStorage.setItem(s,q)}catch{}}else{try{const t=localStorage.getItem(s);if(v.includes(t))d[k]=t}catch{}}}}catch{}})();`;
