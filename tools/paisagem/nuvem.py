"""Gera a nuvem do Início. Uso: python nuvem.py 3 <saida.png>"""
import bpy,sys,random,math
from mathutils import Vector,noise
sem=int(sys.argv[1]);random.seed(sem)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
mb=bpy.data.metaballs.new('m');mb.resolution=.06;mb.render_resolution=.06;o=bpy.data.objects.new('m',mb);col.objects.link(o)
for i in range(46):
    x=max(-2.6,min(2.6,random.gauss(0,1.2)));h=max(.15,1.25*math.exp(-(x/1.5)**2));e=mb.elements.new();e.co=(x,random.gauss(0,.45),random.uniform(0,h));e.radius=random.uniform(.6,1.0)
dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o)
for v in me.vertices:
    n=v.co.normalized();k=0.07*noise.fractal(v.co*1.6,1,2.1,5)+.02*noise.fractal(v.co*6,1,2,3);v.co+=v.normal*k
    if v.co.z<-.15:v.co.z=-.15+(v.co.z+.15)*.3
for p in me.polygons:p.use_smooth=True
q=bpy.data.objects.new('n',me);col.objects.link(q)
m=bpy.data.materials.new('n');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.95,.95,.97,1);b.inputs['Roughness'].default_value=1;b.inputs['Subsurface Weight'].default_value=.6;b.inputs['Subsurface Radius'].default_value=(.5,.5,.5)
me.materials.append(m)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.7,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.9
l=bpy.data.lights.new('s','SUN');l.energy=3;l.color=(1,.93,.82);l.angle=.2;s=bpy.data.objects.new('s',l);s.rotation_euler=(.9,0,.9);col.objects.link(s)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=9;cam=bpy.data.objects.new('c',c);cam.location=(0,-10,.6);cam.rotation_euler=(math.pi/2,0,0);col.objects.link(cam);sc.camera=cam
r=sc.render;r.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=True;r.resolution_x=600;r.resolution_y=260;r.film_transparent=True;r.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';sc.view_settings.exposure=1.3
r.filepath=sys.argv[2];bpy.ops.render.render(write_still=True)
