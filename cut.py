import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('logo-original.jpg').convert('RGB')).astype(float)
m=im.max(2)
lab,n=nd.label(m<26); sz=nd.sum(np.ones_like(m),lab,range(n+1))
bg=(sz>60)[lab]&(lab>0)
near=nd.binary_dilation(bg,iterations=3)
a=np.where(bg,0,1.0); a=np.where(near&~bg,np.clip((m-14)/75,0,1),a)
rgb=np.where(a[...,None]>0.02,np.clip(im/np.maximum(a[...,None],.02),0,255),0)
out=np.dstack([rgb,a*255]).astype('uint8')
Image.fromarray(out).save('cut.png')
bgc=Image.new('RGBA',(1280,853),(214,234,250,255)); bgc.alpha_composite(Image.fromarray(out)); bgc.save('prev.png')
bgc.crop((820,230,1120,420)).resize((1500,950),3).save('plane_prev.png')
from PIL import ImageDraw
def mask(poly):
    M=Image.new('L',(1280*4,853*4)); ImageDraw.Draw(M).polygon([(x*4,y*4) for x,y in poly],fill=255)
    return np.asarray(M.resize((1280,853),3)).astype(float)/255
o=out.astype(float)
cap=mask([(500,180),(620,122),(745,128),(752,190),(778,250),(700,226),(640,224),(560,245),(470,308),(478,215)])>.5
o[cap,:3]=np.maximum(im[cap],[4,34,92]); o[cap,3]=255
pl=mask([(862,340),(872,270),(1000,240),(1110,240),(1110,300),(1030,400),(905,408),(911,386),(896,390),(889,368)])
plane=o.copy(); plane[...,3]*=pl
base=o.copy(); base[...,3]*=1-pl
Image.fromarray(base.astype('uint8')).save('logo-globe.webp',quality=92)
c=(985,325); h=140
P=Image.fromarray(plane.astype('uint8')).crop((c[0]-h,c[1]-h,c[0]+h,c[1]+h))
# premultiply so resampling leaves no dark fringe
p=np.asarray(P).astype(float); p[...,:3]*=p[...,3:]/255
P=Image.fromarray(p.astype('uint8')).resize((840,840),Image.LANCZOS).rotate(-32,Image.BICUBIC)
p=np.asarray(P).astype(float); p[...,:3]=np.clip(p[...,:3]*255/np.maximum(p[...,3:],1),0,255)
Image.fromarray(p.astype('uint8')).save('plane.webp',quality=92)
