"""Modela e gera a paisagem do Início. Não faz parte do aplicativo.

Requer Python 3.11 e `pip install bpy==4.5.18`.
Uso: python cena.py <manha|tarde|noite> 1170 28 <saida.png> <fundo|meio|aceso>
Depois, recortar.py monta os arquivos usados pelo aplicativo.
"""
import bpy,sys,math,random
from mathutils import Vector,noise
modo,larg,am,saida,camada=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;col=sc.collection
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
def mat(n,cor,rug=.7,var=.0,esc=6,bump=0,emi=None,forca=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=srgb(cor);b.inputs['Roughness'].default_value=rug
    if var or bump:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=esc;t.inputs['Detail'].default_value=6
        co=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(co.outputs['Object'],t.inputs['Vector'])
        if var:
            r=nt.nodes.new('ShaderNodeValToRGB');c=srgb(cor);r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.7
            r.color_ramp.elements[0].color=tuple(x*(1-var) for x in c[:3])+(1,);r.color_ramp.elements[1].color=tuple(min(1,x*(1+var)) for x in c[:3])+(1,)
            nt.links.new(t.outputs['Fac'],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            k=nt.nodes.new('ShaderNodeBump');k.inputs['Strength'].default_value=bump;k.inputs['Distance'].default_value=.05;nt.links.new(t.outputs['Fac'],k.inputs['Height']);nt.links.new(k.outputs[0],b.inputs['Normal'])
    if emi:b.inputs['Emission Color'].default_value=srgb(emi);b.inputs['Emission Strength'].default_value=forca
    return m
def obj(n,vs,fs,m,bev=0,suave=False):
    me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new(n,me);col.objects.link(o);me.materials.append(m)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=3;d.limit_method='ANGLE'
    if suave:
        for p in me.polygons:p.use_smooth=True
    return o
def caixa(n,c,t,m,bev=.02):
    x,y,z=[v/2 for v in t];vs=[(c[0]+a*x,c[1]+b*y,c[2]+d*z) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
    return obj(n,vs,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,bev)
def ss(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
HX,HY=2.7,1.5
def lago(x,y):return ((x+4.5)/8.5)**2+((y-24)/7.5)**2
def caminho_x(y):return HX-.75-3.6*ss(-.5,-9,y)+1.5*math.sin((y+1)*.5)*ss(-.5,-4,y)
def alt(x,y):
    d=math.hypot(x-HX,(y-HY)*.9)
    ond=.5*math.sin(x*.42+1.1)+.3*math.sin(y*.3+x*.2)
    enc=ss(7,36,y)*(6.2*ss(5,24,x+4.5)+6.8*ss(8,24,-4.5-x))
    z=ond*ss(3,8,d)*.6+enc+.5*ss(6,12,y)*math.sin(x*.5+y*.2)*ss(1,1.6,lago(x,y))
    return z*ss(.8,1.7,lago(x,y))-.9*(1-ss(.75,1.25,lago(x,y)))
noite=modo=='noite'
ceu={'manha':'#AEC8EE','tarde':'#8DB4EE','noite':'#26347E'}[modo]
# terreno
nx,ny=230,240;vs=[];fs=[]
for j in range(ny):
    y=-14+j*(62/(ny-1))
    for i in range(nx):
        x=-32+i*(64/(nx-1));vs.append((x,y,alt(x,y)+.03*noise.noise(Vector((x*2,y*2,0)))))
for j in range(ny-1):
    for i in range(nx-1):a=j*nx+i;fs.append((a,a+1,a+nx+1,a+nx))
grama=mat('grama','#5C9A3E',.9,.28,.55,.4)
# neblina com a distancia
nt=grama.node_tree;b=nt.nodes['Principled BSDF'];out=nt.nodes['Material Output'];cd=nt.nodes.new('ShaderNodeCameraData');mr=nt.nodes.new('ShaderNodeMapRange')
mr.inputs[1].default_value=22;mr.inputs[2].default_value=62;mr.inputs[4].default_value=.5
em=nt.nodes.new('ShaderNodeEmission');em.inputs[0].default_value=srgb(ceu);mx=nt.nodes.new('ShaderNodeMixShader')
nt.links.new(cd.outputs['View Z Depth'],mr.inputs[0]);nt.links.new(mr.outputs[0],mx.inputs[0]);nt.links.new(b.outputs[0],mx.inputs[1]);nt.links.new(em.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],out.inputs[0])
ter=obj('terreno',vs,fs,grama,0,True)
vg=ter.vertex_groups.new(name='g')
def caminho(x,y):return abs(x-caminho_x(y)) if y<.3 else 9
for i,(x,y,z) in enumerate(vs):
    w=1-ss(5,16,y)
    if abs(x-HX)<2.1 and abs(y-HY)<1.8:w=0
    if caminho(x,y)<.5:w=0
    if abs(x)>11:w=0
    if w>0:vg.add([i],w,'REPLACE')
ps=ter.modifiers.new('gr','PARTICLE_SYSTEM').particle_system;s=ps.settings;s.type='HAIR';s.count=34000;s.hair_length=.17;s.hair_step=3;s.render_step=3
s.child_type='INTERPOLATED';s.rendered_child_count=10;s.child_length=1;s.roughness_2=.06;s.roughness_endpoint=.05;s.root_radius=1.6;s.tip_radius=.15;s.radius_scale=.01;s.brownian_factor=.03
ps.vertex_group_density='g';ps.vertex_group_length='g'
fio=mat('fio','#77B24A',.8,.25,.6);ter.data.materials.append(fio);s.material=2
# caminho de pedras
pedra=mat('pedra','#D2C4AC',.85,.15,4,.4)
y=-.4
while y>-12:
    cx=caminho_x(y)
    for k in(-.24,.24):
        r=random.uniform(.2,.25);z=alt(cx+k,y)+.03;n=9;px,py=cx+k+random.uniform(-.03,.03),y+random.uniform(-.06,.06)
        pts=[(px+r*math.cos(a*6.283/n)*random.uniform(.85,1.1),py+r*.8*math.sin(a*6.283/n)*random.uniform(.85,1.1)) for a in range(n)]
        obj('p',[(a,c,z) for a,c in pts]+[(a,c,z-.12) for a,c in pts],[tuple(range(n))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],pedra,.025)
    y-=.5
# casa: a base entra no chao
par=mat('parede','#FFF4E2',.85,.03,8,.15);tel=mat('telha','#D9583C',.65,.16,3);mad=mat('madeira','#8A5A3B',.6,.15,5,.2);bra=mat('branco','#FFFFFF',.5)
por=mat('porta','#2C6E8F',.45);base=mat('base','#A79B8D',.9,.12,6,.4);tij=mat('tijolo','#B5563F',.85,.15,8,.4)
vid=mat('vidro','#9CC4DC',.08,emi='#FFC25A' if noite or camada=='aceso' else None,forca=(3 if camada=='aceso' else 1.6) if noite else 3.2)
raiz=bpy.data.objects.new('casa',None);col.objects.link(raiz);antes=set(col.objects)
W,D,H,T=2.7,2.2,1.55,1.2
caixa('base',(0,0,0),(W+.12,D+.12,.5),base,.03)
vs=[(-W/2,-D/2,.2),(W/2,-D/2,.2),(W/2,D/2,.2),(-W/2,D/2,.2),(-W/2,-D/2,H),(W/2,-D/2,H),(W/2,D/2,H),(-W/2,D/2,H),(-W/2,0,H+T),(W/2,0,H+T)]
obj('paredes',vs,[(0,3,2,1),(0,1,5,4),(2,3,7,6),(1,2,6,9,5),(3,0,4,8,7),(4,5,9,8),(6,7,8,9)],par,.01)
# telhas: fileiras de meia-cana
incl=math.atan2(T,D/2);comp=math.hypot(T,D/2)+.32
for lado in(-1,1):
    o=caixa('agua',(0,0,0),(W+.5,comp,.07),tel,.015);o.rotation_euler=(-lado*-incl if lado<0 else -incl,0,0);o.location=(0,lado*(D/4+.11),H+T/2-.05)
    o.rotation_euler=(incl if lado<0 else -incl,0,0)
    for i in range(24):
        for f in range(7):
            bpy.ops.mesh.primitive_cylinder_add(vertices=14,radius=.066,depth=comp/7+.05);c=bpy.context.object;c.data.materials.append(tel)
            for p in c.data.polygons:p.use_smooth=True
            c.parent=o;c.rotation_euler=(math.pi/2+.07*lado*-1,0,0);c.location=(-(W+.5)/2+.07+i*(W+.36)/23,-comp/2+(f+.5)*comp/7,.045)
bpy.ops.mesh.primitive_cylinder_add(vertices=16,radius=.1,depth=W+.54,rotation=(0,math.pi/2,0),location=(0,0,H+T+.06));bpy.context.object.data.materials.append(tel)
caixa('chamine',(.75,.35,H+T-.05),(.36,.36,1.0),tij,.02);caixa('topo',(.75,.35,H+T+.47),(.46,.46,.1),base,.02)
f=-D/2
caixa('porta',(-.55,f-.02,.8),(.58,.08,1.12),por,.02);caixa('mp',(-.55,f-.01,.83),(.74,.06,1.24),bra,.015)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.035,location=(-.36,f-.09,.78));bpy.context.object.data.materials.append(mat('latao','#E0B050',.25))
caixa('degrau',(-.55,f-.28,.14),(.95,.5,.3),base,.03)
def janela(x,y,z,l,a,eixo):
    def c(n,u,v,w,h,e,m,off=0):
        return caixa(n,(x+u,y-off,z+v),(w,e,h),m,.008) if eixo=='f' else caixa(n,(x+off,y+u,z+v),(e,w,h),m,.008)
    c('v',0,0,l,a,.03,vid,.01)
    for u in(-l/2,l/2):c('q',u,0,.07,a+.07,.08,bra,.03)
    for v in(-a/2,a/2):c('q',0,v,l+.07,.07,.08,bra,.03)
    c('q',0,0,.035,a,.05,bra,.02);c('q',0,0,l,.035,.05,bra,.02);c('peit',0,-a/2-.06,l+.2,.06,.16,bra,.05)
janela(.55,f,.98,.72,.68,'f');janela(W/2,0,.98,.66,.68,'l');janela(W/2,0,1.95,.4,.4,'l')
# floreira
caixa('flo',(.55,f-.14,.53),(.8,.18,.15),mad,.015)
fl=[mat('f1','#FF6F61',.6),mat('f2','#FFD24A',.6)];fo=mat('folha0','#3F8F46',.8)
for i in range(26):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=random.uniform(.03,.05),location=(.55+random.uniform(-.36,.36),f-.14+random.uniform(-.07,.07),.62+random.uniform(0,.07)));bpy.context.object.data.materials.append(random.choice(fl+[fo]))
bpy.context.view_layer.update()
for o in list(col.objects):
    if o not in antes and o.parent is None:o.parent=raiz
raiz.location=(HX,HY,alt(HX,HY)-.02);raiz.rotation_euler=(0,0,math.radians(-27));raiz.scale=(1.3,)*3
# arvores com folhas
tro=mat('tronco','#6E4B34',.9,.2,8,.5)
fm=[mat('fa','#4E9A45',.7,.2,2),mat('fb','#69AE4C',.7,.2,2),mat('fc','#3B8244',.7,.2,2)]
for m in fm:m.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=0
fme=[]
for m in fm:
    me=bpy.data.meshes.new('fl');me.from_pydata([(0,-.5,0),(.3,0,.08),(0,.5,0),(-.3,0,.08)],[],[(0,1,2),(0,2,3)]);me.materials.append(m);fme.append(me)
def copa(c,r,n,esc):
    bolas=[(Vector(c)+Vector((random.gauss(0,.5)*r,random.gauss(0,.5)*r,random.gauss(0,.42)*r)),r*random.uniform(.5,.7)) for _ in range(9)]
    from mathutils import Euler
    V=[];F=[];M=[]
    for p,q in bolas:
        nucleo(p,q*.86)
        for _ in range(n//9):
            v=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized();g=p+v*q*random.uniform(.85,1.1);R=Euler([random.uniform(0,6.3) for _ in range(3)]).to_matrix();k=esc*random.uniform(.7,1.2);i=len(V)
            V+=[tuple(g+R@(Vector(t)*k)) for t in((0,-.5,0),(.3,0,.08),(0,.5,0),(-.3,0,.08))];F+=[(i,i+1,i+2),(i,i+2,i+3)];m=random.randrange(3);M+=[m,m]
    o=obj('folhas',V,F,fm[0]);[o.data.materials.append(m) for m in fm[1:]];o.data.polygons.foreach_set('material_index',M)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1,location=(0,0,-50));ESF=bpy.context.object.data;ESF.materials.append(fm[2])
def nucleo(p,q):
    o=bpy.data.objects.new('n',ESF);o.location=p;o.scale=(q,q,q);col.objects.link(o)
def arvore(x,y,h,r,n=2200,e=.15):
    z=alt(x,y);bpy.ops.mesh.primitive_cone_add(vertices=14,radius1=.17*r,radius2=.08*r,depth=h+.3,location=(x,y,z+h/2-.15));bpy.context.object.data.materials.append(tro);copa((x,y,z+h+r*.45),r,n,e)
arvore(5.9,3.2,1.6,1.35,4200);arvore(-6.2,4.5,1.5,1.3,3400);arvore(-7.9,6,1.3,1.1,2400)
for x,y,r in((.75,.3,.32),(4.75,.5,.36),(5.2,1.1,.28)):copa((x,y,alt(x,y)+.16),r,500,.09)
# pinheiros: tres modelos repetidos
pv=[mat('pa','#2F6B4A',.85,.25,3),mat('pb','#3C7A4E',.85,.25,3),mat('pc','#28594A',.85,.25,3)]
def pinheiro(m,sem):
    random.seed(sem);V=[];F=[]
    for k in range(9):
        t=k/8;r=.62*(1-t)**.85+.05;z=.35+t*2.2;n=22;b=len(V)
        V.append((0,0,z+.5))
        for i in range(n):
            a=i*6.283/n;q=r*(1 if i%2 else .62)*random.uniform(.85,1.12);V.append((q*math.cos(a),q*math.sin(a),z-random.uniform(0,.1)-(.1 if i%2 else 0)))
        F+=[(b,b+1+i,b+1+(i+1)%n) for i in range(n)]
    me=bpy.data.meshes.new('pin');me.from_pydata(V,[],F);me.materials.append(m);return me
pin=[pinheiro(m,i) for i,m in enumerate(pv)];random.seed(11);n=0
while n<620:
    x=random.uniform(-30,30);y=random.uniform(11,46)
    if lago(x,y)<1.9 or abs(x+4.5)<2+y*.05 or noise.noise(Vector((x*.16,y*.16,3)))<-.12+.35*ss(20,10,y):continue
    o=bpy.data.objects.new('pn',random.choice(pin));e=random.uniform(.75,1.35);o.location=(x,y,alt(x,y)-.1);o.scale=(e,e,e*random.uniform(.95,1.25));o.rotation_euler=(0,0,random.uniform(0,6));col.objects.link(o);n+=1
for x,y,e in((-10.5,9,1.5),(-9.3,10.5,1.15),(9.3,8,1.5),(10.6,9.5,1.9),(8.3,10,1.15)):
    o=bpy.data.objects.new('pn',random.choice(pin));o.location=(x,y,alt(x,y)-.1);o.scale=(e,e,e);col.objects.link(o)
# agua
ag=mat('agua','#3E7FA6' if modo!='noite' else '#1B2C66',.06,bump=.12,esc=3);ag.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.35
obj('agua',[(-20,14,-.34),(10,14,-.34),(10,36,-.34),(-20,36,-.34)],[(0,1,2,3)],ag)
# cerca
def poste(x,y,h=.62):
    return caixa('ct',(x,y,alt(x,y)+h/2-.08),(.1,.1,h),bra,.015)
def cerca(pts):
    for (a,b) in zip(pts,pts[1:]):
        n=max(1,round(math.dist(a,b)/.85));q=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(n+1)]
        for p in q:poste(*p)
        for p,k in zip(q,q[1:]):
            for h in(.2,.4):
                A,B=Vector((*p,alt(*p)+h)),Vector((*k,alt(*k)+h));o=caixa('tb',(0,0,0),((B-A).length,.04,.075),bra,.008);o.location=(A+B)/2;o.rotation_euler=(B-A).to_track_quat('X','Z').to_euler()
pass
# lanternas: uma para cada parte do dia concluida, da frente ate a porta
fer=mat('ferro','#26304F',.45);vl=mat('vlant','#FFF0C4',.25,emi='#FFA826' if camada=='aceso' else None,forca=6 if camada=='aceso' else 0)
LANT=[]
for y,l in((-8.3,1),(-5.9,-1),(-3.6,1),(-1.5,-1)):
    x=caminho_x(y)+l*.85;z=alt(x,y)
    caixa('lh',(x,y,z+.33),(.07,.07,.8),fer,.015);caixa('lb',(x,y,z+.75),(.27,.27,.05),fer,.015)
    caixa('lv',(x,y,z+.93),(.19,.19,.32),vl,.02)
    for a in(-1,1):
        for b in(-1,1):caixa('lc',(x+a*.1,y+b*.1,z+.93),(.03,.03,.34),fer,.005)
    t=.19;obj('lt',[(x-t,y-t,z+1.1),(x+t,y-t,z+1.1),(x+t,y+t,z+1.1),(x-t,y+t,z+1.1),(x,y,z+1.3)],[(3,2,1,0),(0,1,4),(1,2,4),(2,3,4),(3,0,4)],fer,.01)
    LANT.append((x,y,z+.93))
# flores do campo
fc=[mat('ca','#FFFFFF',.7),mat('cb','#FFD24A',.7),mat('cc','#F2789F',.7),mat('cd','#8C7BE8',.7)]
fm2=[]
for m in fc:
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.055,location=(0,0,-60));me=bpy.context.object.data;me.materials.append(m);fm2.append(me)
k=0
while k<520:
    x=random.uniform(-9,9);y=random.uniform(-11,5)
    if caminho(x,y)<.6 or (abs(x-HX)<2.2 and abs(y-HY)<1.9) or noise.noise(Vector((x*.5,y*.5,9)))<.12:continue
    o=bpy.data.objects.new('fc',random.choice(fm2));o.location=(x,y,alt(x,y)+random.uniform(.13,.23));o.scale=(1,1,.6);col.objects.link(o);k+=1
# montanhas
def serra(y0,prof,base,altm,esc,sem,cor,neve,hz):
    m=mat('serra%d'%sem,cor,.95,.22,.25);nt=m.node_tree;b=nt.nodes['Principled BSDF'];ou=nt.nodes['Material Output']
    em=nt.nodes.new('ShaderNodeEmission');em.inputs[0].default_value=srgb(ceu)
    if noite:em.inputs[1].default_value=.55
    if neve:
        g=nt.nodes.new('ShaderNodeNewGeometry');sx=nt.nodes.new('ShaderNodeSeparateXYZ');mr=nt.nodes.new('ShaderNodeMapRange');nt.links.new(g.outputs['Position'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],mr.inputs[0]);mr.inputs[1].default_value=neve;mr.inputs[2].default_value=neve+1.6
        mm=nt.nodes.new('ShaderNodeMix');mm.data_type='RGBA';src=b.inputs['Base Color'].links[0].from_socket;nt.links.new(mr.outputs[0],mm.inputs['Factor']);nt.links.new(src,mm.inputs[6]);mm.inputs[7].default_value=(.9,.93,1,1);nt.links.new(mm.outputs[2],b.inputs['Base Color'])
    mx=nt.nodes.new('ShaderNodeMixShader');mx.inputs[0].default_value=hz;nt.links.new(b.outputs[0],mx.inputs[1]);nt.links.new(em.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],ou.inputs[0])
    NX,NY=300,70;V=[];F=[]
    for j in range(NY):
        t=j/(NY-1)
        for i in range(NX):
            x=-75+150*i/(NX-1);y=y0+prof*t
            rid=noise.ridged_multi_fractal(Vector((x*esc+sem*7,y*esc,sem)),1.0,2.1,6,1.0,2.0)
            V.append((x,y,base+altm*math.sin(math.pi*min(1,t*1.0))**.8*(.25+.42*rid)))
    for j in range(NY-1):
        for i in range(NX-1):q=j*NX+i;F.append((q,q+1,q+NX+1,q+NX))
    return obj('serra',V,F,m)
serra(52,26,-2,9.5,.045,3,'#4D7A63',0,.38)
serra(84,40,-3,29,.026,5,'#6C7C94',17,.5)
# luz
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=srgb({'manha':'#CFE6FF','tarde':'#BCD3FF','noite':'#4A5FC8'}[modo]);bg.inputs[1].default_value={'manha':.6,'tarde':.65,'noite':.42}[modo]
def sol(az,el,e,c,ang):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=srgb(c)[:3];l.angle=math.radians(ang);o=bpy.data.objects.new('s',l);col.objects.link(o)
    d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),-math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el))));o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
if modo=='manha':sol(72,17,5.2,'#FFC98A',1.5)
elif modo=='tarde':sol(-62,34,4.6,'#FFEBC8',1)
else:
    sol(55,40,1.5,'#A9BEFF',3)
    l=bpy.data.lights.new('j','POINT');l.energy=20;l.color=srgb('#FFC068')[:3];l.shadow_soft_size=.3;o=bpy.data.objects.new('j',l);o.location=raiz.matrix_world@Vector((.55,f-.7,.9));bpy.context.view_layer.update();o.location=raiz.matrix_world@Vector((.5,f-.75,.95));col.objects.link(o)
c=bpy.data.cameras.new('c');c.sensor_fit='HORIZONTAL';c.sensor_width=36;c.lens=52;cam=bpy.data.objects.new('c',c);col.objects.link(cam);sc.camera=cam
c.lens=34;cam.location=(0,-16,3.5);cam.rotation_euler=(math.radians(90),0,0);c.shift_y=-.02
r=sc.render;r.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=am;sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.cycles.max_bounces=5;sc.cycles.use_adaptive_sampling=True
r.resolution_x=larg;r.resolution_y=int(larg*340/390);r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure={'manha':.15,'tarde':-.05,'noite':.45}[modo]
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update();p=wc(sc,cam,Vector((HX,-1.2,0)));print('base',p.x*390,(1-p.y)*420)
def pos(v):
    p=wc(sc,cam,Vector(v));return [round(p.x*390,1),round((1-p.y)*340,1)]
bpy.context.view_layer.update()
print('POS',[pos(l) for l in LANT],'jan',pos(raiz.matrix_world@Vector((.55,-1.1,.98))),'lat',pos(raiz.matrix_world@Vector((1.35,0,.98))),'cham',pos(raiz.matrix_world@Vector((.75,.35,3.3))))
if camada=='aceso':
    def ponto(p,e,t):
        l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=srgb('#FFB54A')[:3];l.shadow_soft_size=t;o=bpy.data.objects.new('p',l);o.location=p;col.objects.link(o)
    for x,y,z in LANT:
        for dx in(-.3,.3):ponto((x+dx,y-.3,z-.05),14 if noite else 34,.12)
    ponto(raiz.matrix_world@Vector((.5,-1.9,1.0)),45 if noite else 70,.3);ponto(raiz.matrix_world@Vector((-.6,-1.9,1.3)),20 if noite else 40,.3)
FUNDO=('serra',)
for o in list(col.objects):
    if o.type!='MESH':continue
    eh=o.name.split('.')[0] in FUNDO
    if camada=='fundo' and not eh:o.hide_render=True
    if camada in('meio','aceso') and eh:o.hide_render=True
r.filepath=saida;bpy.ops.render.render(write_still=True)
