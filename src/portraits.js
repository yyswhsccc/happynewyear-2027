// Fixed registration for lemo-animi replacement drawings. One texture per
// sheet. The outline and the colour pass share the same UVs and depth test.
import {T,put} from './paper.js';
const cache=new Map();
export function atlas(file,cols,rows=2){
 if(cache.has(file))return cache.get(file);
 const texture=new T.TextureLoader().load(new URL(file,import.meta.url).href);
 texture.colorSpace=T.SRGBColorSpace;
 const sheets=[];
 for(let i=0;i<cols*rows;i++){
  const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv;
  for(let j=0;j<4;j++)uv.setXY(j,(i%cols+.003+.994*uv.getX(j))/cols,1-(Math.floor(i/cols)+.997-.994*uv.getY(j))/rows);
  sheets.push(g)
 }
 function print(parent,width,height,emission=.39){
  const material=new T.MeshStandardMaterial({map:texture,emissiveMap:texture,emissive:0xffffff,emissiveIntensity:emission,alphaTest:.42,roughness:1,side:T.DoubleSide});
  const card=put(parent,new T.Mesh(sheets[0],material),0,0,0);
  card.scale.set(width,height,1);card.castShadow=true;
  card.userData.cell=i=>{card.geometry=sheets[i]};
  return card
 }
 cache.set(file,print);return print
}
