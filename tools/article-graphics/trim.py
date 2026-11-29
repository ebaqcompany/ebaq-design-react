# Trims every logo in <dir>/logos-up to its visible ink. Rasters (*.src.*) get a white background keyed out first and are upscaled to >=1200px.
import os,sys,numpy as np
from PIL import Image
d=sys.argv[1]+'/logos-up'
for f in sorted(os.listdir(d)):
    p=f'{d}/{f}'; im=Image.open(p).convert('RGBA')
    if '.src.' in f:
        a=np.array(im).astype(int)
        if (a[...,3]>250).mean()>0.98:  # opaque raster: key out near-white
            w=np.clip((a[...,:3].min(-1)-215)/40,0,1); a[...,3]=(a[...,3]*(1-w)).astype(int)
        im=Image.fromarray(a.astype('uint8'),'RGBA'); os.remove(p); p=f'{d}/'+f.split('.src.')[0]+'.png'
    bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox(); im=im.crop(bb)
    if max(im.size)<1200: s=1200/max(im.size); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    im.save(p)
print(len(os.listdir(d)))
