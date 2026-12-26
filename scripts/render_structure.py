import bpy, json, math
from mathutils import Vector
from pathlib import Path
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
d=json.loads(Path('public/assets/hero-structure.json').read_text())
def material(name,c,metal=.1,rough=.32,emission=0):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    s=m.node_tree.nodes.get('Principled BSDF');s.inputs['Base Color'].default_value=(*c,1);s.inputs['Metallic'].default_value=metal;s.inputs['Roughness'].default_value=rough
    if emission:s.inputs['Emission Color'].default_value=(*c,1);s.inputs['Emission Strength'].default_value=emission
    return m
mesh=bpy.data.meshes.new('6ESM actual C-alpha backbone');mesh.from_pydata(d['vertices'],[],d['triangles']);mesh.update()
o=bpy.data.objects.new('Ribbon representation',mesh);bpy.context.collection.objects.link(o)
attr=mesh.color_attributes.new(name='RibbonColor',type='FLOAT_COLOR',domain='POINT')
for v,c in zip(attr.data,d['colors']):v.color=(*c,1)
m=material('secondary structure',(.1,.7,.9),.12,.34)
nodes=m.node_tree.nodes
vc=nodes.new('ShaderNodeVertexColor');vc.layer_name='RibbonColor';m.node_tree.links.new(vc.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color']);mesh.materials.append(m)
for f in mesh.polygons:f.use_smooth=True
colors={'C':(.96,.68,.28),'O':(1,.24,.33),'S':(1,.85,.24),'N':(.20,.6,1)}
mats={e:material(e,c,.15,.24,.16) for e,c in colors.items()}
bondmat=material('Ligand bonds',(.94,.61,.25),.15,.35,.12)
for a in d['atoms']:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.46,location=a['p']);ob=bpy.context.object;ob.data.materials.append(mats.get(a['e'],mats['C']))
    for f in ob.data.polygons:f.use_smooth=True
for ia,ib in d['bonds']:
    a,b=Vector(d['atoms'][ia]['p']),Vector(d['atoms'][ib]['p']);v=b-a
    bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=.18,depth=v.length,location=(a+b)/2);ob=bpy.context.object;ob.rotation_euler=v.to_track_quat('Z','Y').to_euler();ob.data.materials.append(bondmat)
    for f in ob.data.polygons:f.use_smooth=True
def light(name,loc,col,energy,size):
    bpy.ops.object.light_add(type='AREA',location=loc);ob=bpy.context.object;ob.name=name;ob.data.energy=energy;ob.data.color=col;ob.data.shape='DISK';ob.data.size=size;ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
light('Key',(5,18,35),(.71,.92,1),2200,20);light('Fill',(-20,-8,18),(.26,.66,1),1600,18);light('Violet rim',(14,10,-16),(.65,.31,1),2600,15)
bpy.ops.object.camera_add(location=(0,0,72));cam=bpy.context.object;cam.rotation_euler=(0,0,0);cam.data.type='ORTHO';cam.data.ortho_scale=53
scene=bpy.context.scene;scene.camera=cam;scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=False
scene.render.resolution_x=850;scene.render.resolution_y=850;scene.render.resolution_percentage=100;scene.render.film_transparent=True
scene.world.color=(.13,.13,.13);scene.view_settings.view_transform='AgX';scene.view_settings.exposure=.7
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.filepath=str(Path('public/assets/protein-render.png').resolve());bpy.ops.render.render(write_still=True)
