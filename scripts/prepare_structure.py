"""Generate a lightweight ribbon-style representation from the deposited 6ESM coordinates."""
import json,re
from pathlib import Path
import numpy as np
from scipy.interpolate import CubicSpline
p=Path('public/assets/6ESM.pdb')
lines=p.read_text().splitlines()
ranges=[]
for l in lines:
    if l.startswith('HELIX '): ranges.append((int(l[21:25]),int(l[33:37]),'helix'))
    if l.startswith('SHEET '): ranges.append((int(l[22:26]),int(l[33:37]),'sheet'))
res={}; lig={}; conect=[]
for l in lines:
    if l.startswith('ATOM  ') and l[21]=='A' and l[16] in (' ','A'):
        r=int(l[22:26]); a=l[12:16].strip()
        res.setdefault(r,{})[a]=np.array([float(l[i:i+8]) for i in (30,38,46)])
    if l.startswith('HETATM') and l[17:20]=='B9Z' and l[16] in (' ','A'):
        lig[int(l[6:11])]={'xyz':np.array([float(l[i:i+8]) for i in (30,38,46)]),'element':l[76:78].strip()}
    if l.startswith('CONECT'):
        ids=[int(x) for x in re.findall(r'\d+',l[6:])]
        if ids: conect.extend((ids[0],x) for x in ids[1:])
keys=[k for k in sorted(res) if 'CA' in res[k]]
ca=np.array([res[k]['CA'] for k in keys])
center=ca.mean(axis=0)
ligcenter=np.mean([q['xyz'] for q in lig.values()],axis=0)
z=(ligcenter-center);z/=np.linalg.norm(z)
project=ca-center-np.outer((ca-center)@z,z)
_,_,vt=np.linalg.svd(project,full_matrices=False)
x=vt[0];x-=x.dot(z)*z;x/=np.linalg.norm(x)
y=np.cross(z,x); y/=np.linalg.norm(y)
mat=np.array([x,y,z])
def tx(a):return (np.array(a)-center)@mat.T
ca=tx(ca)
# Break any chain gaps rather than inventing a backbone connection.
groups=[];g=[]
for i,k in enumerate(keys):
    if g and (k!=keys[i-1]+1 or np.linalg.norm(ca[i]-ca[i-1])>5):groups.append(g);g=[]
    g.append(i)
if g:groups.append(g)
def typ(k):return next((t for a,b,t in ranges if a<=k<=b),'coil')
def rgba(t):
    return {'helix':[0.06,0.74,0.83],'sheet':[0.47,0.36,0.91],'coil':[0.22,0.49,0.69]}[t]
verts=[];faces=[];colors=[]
for g in groups:
    if len(g)<3:continue
    pts=ca[g]; t=np.arange(len(g),dtype=float); cur=CubicSpline(t,pts,axis=0)
    norms=[]; widths=[];thicks=[]; cols=[]
    for ii,i in enumerate(g):
        tangent=cur(t[ii],1); tangent/=np.linalg.norm(tangent)
        o=tx(res[keys[i]].get('O',res[keys[i]]['CA']+np.array([1,0,0])))-pts[ii]
        o-=o.dot(tangent)*tangent
        if np.linalg.norm(o)<.01:o=np.cross(tangent,[0,1,0])
        o/=np.linalg.norm(o)
        if norms and o.dot(norms[-1])<0:o=-o
        norms.append(o)
        ty=typ(keys[i]); nextty=typ(keys[i]+1)
        widths.append(1.02 if ty=='helix' else (1.53 if ty=='sheet' and nextty!='sheet' else 1.16 if ty=='sheet' else .29))
        thicks.append(.15 if ty!='coil' else .26);cols.append(rgba(ty))
    q=np.linspace(0,len(g)-1,(len(g)-1)*6+1)
    ns=CubicSpline(t,norms,axis=0)(q)
    ws=np.interp(q,t,widths);hs=np.interp(q,t,thicks)
    cs=np.stack([np.interp(q,t,np.array(cols)[:,j]) for j in range(3)],axis=1)
    pos=cur(q);tan=cur(q,1)
    off=len(verts); sides=10
    for i,(pt,tt,n) in enumerate(zip(pos,tan,ns)):
        tt/=np.linalg.norm(tt); n-=np.dot(n,tt)*tt;n/=max(np.linalg.norm(n),1e-6)
        b=np.cross(tt,n)
        for j in range(sides):
            a=2*np.pi*j/sides
            verts.append((pt+n*ws[i]*np.cos(a)+b*hs[i]*np.sin(a)).round(3).tolist())
            colors.append(cs[i].round(3).tolist())
        if i:
            for j in range(sides):
                a=off+(i-1)*sides+j;b=off+(i-1)*sides+(j+1)%sides;c=off+i*sides+j;d=off+i*sides+(j+1)%sides
                faces.extend([[a,b,c],[b,d,c]])
    faces.extend([[off,off+j,off+j+1] for j in range(1,sides-1)])
    end=off+(len(q)-1)*sides
    faces.extend([[end,end+j+1,end+j] for j in range(1,sides-1)])
ids=list(lig)
ligatoms=[{'p':tx(lig[k]['xyz']).round(3).tolist(),'e':lig[k]['element']} for k in ids]
bonds=list({tuple(sorted((ids.index(a),ids.index(b)))) for a,b in conect if a in lig and b in lig and a!=b})
if not bonds:
    for i,a in enumerate(ligatoms):
        for j,b in enumerate(ligatoms):
            if i<j and np.linalg.norm(np.array(a['p'])-b['p'])<1.95:bonds.append((i,j))
data={'vertices':verts,'triangles':faces,'colors':colors,'atoms':ligatoms,'bonds':bonds,'center':center.tolist(),'basis':mat.tolist(),'source':'6ESM; deposited MMP-9 coordinates and B9Z co-crystal ligand'}
Path('public/assets/hero-structure.json').write_text(json.dumps(data,separators=(',',':')))
print(len(verts),len(faces),len(ligatoms),len(bonds))
