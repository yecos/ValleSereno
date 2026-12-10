import sim_economia as sim, copy, sys
def score(log, p):
    tot=log['total_fin_I3']; return min(40, tot // p.get('score_div',5000))
def show(p, label, strat='normal'):
    tots=[sim.run(p, seed=sd, strat=strat)['log'] for sd in range(1,6)]
    L=tots[0]; avg=lambda k: round(sum(t.get(k,0) for t in tots)/len(tots))
    print('==',label, strat)
    print(' total fin año1/2/3:', avg('total_fin_I1'), avg('total_fin_I2'), avg('total_fin_I3'), '| fin prim1', avg('total_fin_P1'), '| puntos dinero', score({'total_fin_I3':avg('total_fin_I3')},p))
    print(' ', ' '.join(f'{k}:{avg(k)}' for k in ['gallina1','vaca1','casa1','casa2','martillo2','martillo4','regadera3','regadera4','hacha4']))
    print('  tareas:', L['tareas_frac_por_estacion']); print('  ingresos k (cult,anim):', L['ingreso_cultivo_animal_k'][:8]); print('  mina', avg('mina_mas_profunda'))
base=copy.deepcopy(sim.P)
p=copy.deepcopy(base); p.update(sprite_water=60, sprite_harvest=36, crop_over={'batata':{'days':6,'regrow':4}})
if 'base' in sys.argv: show(base,'actual'); show(base,'actual','casual')
show(p,'v1'); show(p,'v1','casual')
p2=copy.deepcopy(p); p2.update(upg_n=[0,0,5,6,8], upg_g=[0,0,2000,5000,10000], house=[(0,0),(8000,150),(20000,350)], score_div=20000,
  ladder_rocks=9, elevator=True, sec_per_5min=1.2, wool_days=3, wool=[180,300],
  mine_ore=[{"from":1,"t":[["cobre",.3]]},{"from":5,"t":[["cobre",.25],["plata",.15]]},{"from":10,"t":[["cobre",.15],["plata",.2],["oro",.1]]}])
show(p2,'v2'); show(p2,'v2','casual')
p3=copy.deepcopy(p2); p3.update(upg_n=[0,0,5,6,8], mine_ore=[{"from":1,"t":[["cobre",.3]]},{"from":5,"t":[["cobre",.25],["plata",.12]]},{"from":10,"t":[["cobre",.15],["plata",.18],["oro",.05]]},{"from":20,"t":[["cobre",.1],["plata",.2],["oro",.09]]}], q_oro=.008)
show(p3,'v3'); show(p3,'v3','casual')
p4=copy.deepcopy(p3); p4.update(mine_hammer_cost=[0,4,3,2,1], sprite_water=70, sprite_harvest=40)
show(p4,'final'); show(p4,'final','casual')
