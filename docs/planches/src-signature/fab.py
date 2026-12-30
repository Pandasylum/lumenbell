import base64
b=lambda f,m:'data:'+m+';base64,'+base64.b64encode(open(f,'rb').read()).decode()
s=open('signature.src.js').read()
for k,v in {'CARTE':b('carte.webp','image/webp'),'LN':b('signature-long-notes.mp3','audio/mpeg'),'LL':b('signature-long-loquet.mp3','audio/mpeg'),'CN':b('signature-court-notes.mp3','audio/mpeg'),'CL':b('signature-court-loquet.mp3','audio/mpeg'),'NOM':open('../nom.json').read()}.items(): s=s.replace('@@'+k+'@@',v)
open('signature-pandasylum.js','w').write(s);print(len(s))

h=open('planche.src.html').read().replace('@@JS@@',open('signature-pandasylum.js').read());open('planche-signature.html','w').write(h)
