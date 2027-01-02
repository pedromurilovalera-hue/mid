"""Modela e gera a paisagem do Início. Não faz parte do aplicativo.

Requer Python 3.11 e `pip install bpy==4.5.18`.
Uso: python cena.py <manha|tarde|noite> 1170 56 saida.png
O céu, o sol e a lua são compostos depois, atrás da imagem transparente.
"""
import bpy,sys,math,random
from mathutils import Vector,noise
modo,larg,am,saida=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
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
HX,HY=1.9,0
def alt(x,y):
    d=math.hypot(x-HX,(y-HY)*.9)
    ond=.55*math.sin(x*.42+1.1)+.35*math.sin(y*.3+x*.2)
    longe=ss(7,26,y)*(1.35+.75*math.sin(x*.19+.5)+.4*math.sin(x*.37+y*.12))
    return ond*ss(2.6,7.5,d)*.75+longe-.02
noite=modo=='noite'
ceu={'manha':'#BFE3FA','tarde':'#4B74E0','noite':'#1B2564'}[modo]
# terreno
nx,ny=200,220;vs=[];fs=[]
for j in range(ny):
    y=-9+j*(60/(ny-1))
    for i in range(nx):
        x=-26+i*(52/(nx-1));vs.append((x,y,alt(x,y)+.03*noise.noise(Vector((x*2,y*2,0)))))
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
def caminho(x,y):
    cx=HX-.55+ .5*math.sin((y+1.5)*.55)*ss(0,-4,y)-.0
    return abs(x-cx) if y<-1.2 else 9
for i,(x,y,z) in enumerate(vs):
    w=1-ss(4,15,y)
    if abs(x-HX)<1.75 and abs(y-HY)<1.5:w=0
    if caminho(x,y)<.42:w=0
    if abs(x)>11:w=0
    if w>0:vg.add([i],w,'REPLACE')
ps=ter.modifiers.new('gr','PARTICLE_SYSTEM').particle_system;s=ps.settings;s.type='HAIR';s.count=26000;s.hair_length=.17;s.hair_step=3;s.render_step=3
s.child_type='INTERPOLATED';s.rendered_child_count=10;s.child_length=1;s.roughness_2=.06;s.roughness_endpoint=.05;s.root_radius=1.6;s.tip_radius=.15;s.radius_scale=.01;s.brownian_factor=.03
ps.vertex_group_density='g';ps.vertex_group_length='g'
fio=mat('fio','#77B24A',.8,.25,.6);ter.data.materials.append(fio);s.material=2
# caminho de pedras
pedra=mat('pedra','#D2C4AC',.85,.15,4,.4)
y=-1.75
while y>-8.5:
    cx=HX-.55+.5*math.sin((y+1.5)*.55)*ss(0,-4,y)
    for k in(-.19,.19):
        r=random.uniform(.16,.2);z=alt(cx+k,y)+.03;n=9;px,py=cx+k+random.uniform(-.03,.03),y+random.uniform(-.06,.06)
        pts=[(px+r*math.cos(a*6.283/n)*random.uniform(.85,1.1),py+r*.8*math.sin(a*6.283/n)*random.uniform(.85,1.1)) for a in range(n)]
        obj('p',[(a,c,z) for a,c in pts]+[(a,c,z-.12) for a,c in pts],[tuple(range(n))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],pedra,.025)
    y-=.42
# casa: a base entra no chao
par=mat('parede','#FFF4E2',.85,.03,8,.15);tel=mat('telha','#D9583C',.65,.16,3);mad=mat('madeira','#8A5A3B',.6,.15,5,.2);bra=mat('branco','#FFFFFF',.5)
por=mat('porta','#2C6E8F',.45);base=mat('base','#A79B8D',.9,.12,6,.4);tij=mat('tijolo','#B5563F',.85,.15,8,.4)
vid=mat('vidro','#9CC4DC',.08,emi='#FFC25A' if noite else None,forca=2.2 if noite else 0)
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
raiz.location=(HX,HY,alt(HX,HY)-.02);raiz.rotation_euler=(0,0,math.radians(-27));raiz.scale=(1.06,)*3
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
arvore(4.75,1.3,1.25,1.0,3600);arvore(-4.3,2.2,1.0,.85,2600)
for x,y,r in((.35,-1.0,.27),(3.55,-.75,.3)):copa((x,y,alt(x,y)+.16),r,500,.085)
for x,y in((-8.6,17),(-7.2,18.5)):arvore(x,y,1.1,1.0,700,.26)
# luz
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=srgb({'manha':'#CFE6FF','tarde':'#BCD3FF','noite':'#4A5FC8'}[modo]);bg.inputs[1].default_value={'manha':.75,'tarde':.8,'noite':.42}[modo]
def sol(az,el,e,c,ang):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=srgb(c)[:3];l.angle=math.radians(ang);o=bpy.data.objects.new('s',l);col.objects.link(o)
    d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),-math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el))));o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
if modo=='manha':sol(68,22,4.6,'#FFD9A0',2)
elif modo=='tarde':sol(-42,46,4.2,'#FFF3DC',1.5)
else:
    sol(55,40,1.5,'#A9BEFF',3)
    l=bpy.data.lights.new('j','POINT');l.energy=20;l.color=srgb('#FFC068')[:3];l.shadow_soft_size=.3;o=bpy.data.objects.new('j',l);o.location=raiz.matrix_world@Vector((.55,f-.7,.9));bpy.context.view_layer.update();o.location=raiz.matrix_world@Vector((.5,f-.75,.95));col.objects.link(o)
c=bpy.data.cameras.new('c');c.sensor_fit='HORIZONTAL';c.sensor_width=36;c.lens=52;cam=bpy.data.objects.new('c',c);col.objects.link(cam);sc.camera=cam
cam.location=(0,-19,3.1);cam.rotation_euler=(math.radians(88),0,0);c.shift_y=.155
r=sc.render;r.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=am;sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.cycles.max_bounces=5;sc.cycles.use_adaptive_sampling=True
r.resolution_x=larg;r.resolution_y=int(larg*420/390);r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure={'manha':.15,'tarde':-.05,'noite':.45}[modo]
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update();p=wc(sc,cam,Vector((HX,-1.2,0)));print('base',p.x*390,(1-p.y)*420)
r.filepath=saida;bpy.ops.render.render(write_still=True)
