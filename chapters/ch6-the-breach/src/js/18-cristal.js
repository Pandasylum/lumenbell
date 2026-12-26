/* un cristal d'obsidienne : l'Umbryn en porte aux phases II et III */
const cristal=(c,x,y,a,l,w,v)=>{c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w,4],[-w*.7,-l*.55],[0,-l],[w*.12,-l*.3],[0,5]],T('obs',v+.26));poly(c,[[0,-l],[w*.75,-l*.5],[w,4],[0,5],[w*.12,-l*.3]],T('obs',v));brise(c,[[-w,4],[-w*.7,-l*.55],[0,-l]],T('obs',.98,.8),1.1);c.restore()};
