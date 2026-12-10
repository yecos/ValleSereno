import sim_economia as sim, copy
from sim_tune import show
p=copy.deepcopy(sim.P)
p.update(sprite_water=70, sprite_harvest=40, upg_n=[0,0,5,6,8], upg_g=[0,0,2000,5000,10000], house=[(0,0),(8000,150),(20000,350)], score_div=20000,
  ladder_rocks=8, elevator=True, sec_per_5min=1.2, wool_days=3, wool=[180,300], mine_hammer_cost=[0,4,3,2,1], q_oro=.008,
  mine_ore=sim.J('mine.json')['ore'])
show(p,'NUEVO'); show(p,'NUEVO','casual')
