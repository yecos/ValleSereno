# Simulador económico de Valle Sereno: un jugador razonable juega 3 años.
# Lee los datos del juego y modela tiempo (segundos reales) y energía por día.
import json, random, sys, copy
import os
ROOT = os.path.join(os.path.dirname(__file__), '..', 'src', 'data') + os.sep
J = lambda f: json.load(open(ROOT + f))
CROPS, ITEMS, ORES = J('crops.json'), J('items.json'), J('ores.json')
UPG = J('toolUpgrades.json')['costs']; HOUSE = J('houseUpgrades.json')
MINE = J('mine.json')

P = dict(  # parámetros ajustables (por defecto = juego actual)
    sec_per_5min=1.0, day_end=22, cap=[0, 20, 40, 60, 90], area={1: 1, 2: 3, 3: 9, 4: 18},
    hen=1500, feed=10, egg=50, cow=4000, sheep=3000, fodder20=380, wool_days=4,
    milk=[100, 160, 240], wool=[150, 260], rocks_per_floor=50, ladder_rocks=None,
    mine_hammer_cost=[0, 4, 2, 1, 1], wood_branch_day=2, coop=(3000, 150), barn=(5000, 300),
    seed_mult=1.0, sell_mult=1.0, upg_g=[0, 0, 1500, 4000, 8000], house=[(0, 0), (5000, 100), (12000, 300)],
    elevator=False, quarry_rocks=8, q_oro=.015, q_plata=.075, q_cobre=.28, sprites=True, sprite_harvest=999, sprite_water=999)

def ore_table(floor, tab=None):
    tab = tab or MINE['ore']; t = tab[0]
    for x in tab:
        if floor >= x['from']: t = x
    return t['t']

def run(p, seed=1, verbose=False, strat='normal'):
    global CROPS
    CROPS = copy.deepcopy(J('crops.json'))
    for k, v in p.get('crop_over', {}).items(): CROPS[k].update(v)
    R = random.Random(seed)
    g = dict(money=500, total=0, energy_max=100, house=0, wood=44, ores={'cobre': 0, 'plata': 0, 'oro': 0},
             lvl={'azada': 1, 'regadera': 1, 'martillo': 1, 'hoz': 1, 'hacha': 1}, hens=0, cows=[], sheep=[],
             coop=6, barn=6, field=[], deepest=0, berries=0, log={}, daily=[])
    secday = (p['day_end'] - 6) * 12 * p['sec_per_5min']  # segundos de juego útiles
    def mark(k, d):
        if k not in g['log']: g['log'][k] = d
    for day in range(1, 361):
        season = ((day - 1) // 30) % 4; dom = (day - 1) % 30 + 1; year = (day - 1) // 120 + 1
        E = g['energy_max'] + [0, 30, 60][g['house']] + 10 * g['berries']; t = secday
        income = 0
        # --- animales (tiempo fijo + costos) ---
        n_an = len(g['cows']) + len(g['sheep'])
        t -= 4 + 1.2 * (n_an + g['hens'])
        fodder_cost = n_an * p['fodder20'] / 20; feed_cost = g['hens'] * p['feed']
        income += g['hens'] * p['egg']; inc_an0 = income
        for c in g['cows']:
            c['aff'] = min(100, c['aff'] + 1.5); q = 2 if c['aff'] >= 70 else 1 if c['aff'] >= 35 else 0; income += p['milk'][q]
        for s in g['sheep']:
            s['aff'] = min(100, s['aff'] + 1.5); s['w'] += 1
            if s['w'] >= p['wool_days']: s['w'] = 0; income += p['wool'][1 if s['aff'] >= 60 else 0]
        g['money'] -= fodder_cost + feed_cost
        # --- campo ---
        if season == 3: g['field'] = []
        inc_an = None
        # cosecha
        harvested = 0
        for b in g['field']:
            b['age'] += 1
            c = CROPS[b['c']]
            if b['age'] >= c['days']:
                income += 9 * c['sell'] * p['sell_mult']; harvested += 9
                if c['regrow']: b['age'] = c['days'] - c['regrow']
                else: b['dead'] = True
        g['field'] = [b for b in g['field'] if not b.get('dead')]
        anim_part = sum(p['milk'][2 if c['aff']>=70 else 1 if c['aff']>=35 else 0] for c in g['cows']) + g['hens'] * p['egg']
        bag = [8, 16, 32][g.get('bagLv', 0)] + 1
        h_time = harvested * 0.6 + (harvested / bag) * 7
        if p.get('sprites') and year >= 1 and day > 60:
            auto = min(harvested, p['sprite_harvest']); h_time = (harvested - auto) * 0.6 + ((harvested - auto) / bag) * 7
        t -= h_time; g.setdefault('util', []).append(h_time)
        # riego
        L = g['lvl']['regadera']; area = p['area'][L]; cap = p['cap'][L]
        tiles = 9 * len(g['field'])
        acts = tiles / area; e_water = acts * L; t_water = acts * (0.3 + 0.45 * (L - 1) + 0.5) + (tiles / cap) * 5
        if p.get('sprites') and day > 60:
            auto = min(tiles, p['sprite_water']); frac = (tiles - auto) / tiles if tiles else 0; e_water *= frac; t_water *= frac
        E -= e_water; t -= t_water
        # plantar: elegir cultivo más rentable por día que alcance a madurar
        avail = [k for k, c in CROPS.items() if c['s'] == season and c['kind'] != 'grass']
        def score(k):
            c = CROPS[k]; left = 30 - dom
            if c['days'] > left: return -1
            n = 1 + (max(0, (left - c['days'])) // c['regrow'] if c['regrow'] else 0)
            return (9 * c['sell'] * p['sell_mult'] * n - c['seed'] * p['seed_mult']) / (left)
        avail.sort(key=score, reverse=True)
        # capacidad: energía/tiempo para regar al día
        per_bag_e = 9 / area * L; per_bag_t = 9 / area * (0.3 + 0.45 * (L - 1) + 0.5) + 9 / cap * 5
        AL = g['lvl']['azada']
        till_e = 9 / p['area'][AL] * (1 + AL); till_t = 9 / p['area'][AL] * (0.3 + 0.45 * (AL - 1) + 0.5)
        budget_frac = {'normal': 0.55, 'casual': 0.3}.get(strat, 0.8)
        # tiempo de cosecha futura por bolsa (cada ~3 días 9 frutos)
        hb = 9 * 0.6 / 3 + 9 / bag * 7 / 3
        while avail and score(avail[0]) > 0:
            k = avail[0]; cost = CROPS[k]['seed'] * p['seed_mult']
            if g['money'] < cost + 200: break
            if (len(g['field']) + 1) * per_bag_e > (E + e_water) * budget_frac or (len(g['field']) + 1) * (per_bag_t + hb) > secday * (0.6 if strat == 'normal' else 0.3): break
            if len(g['field']) >= (22 if strat == 'normal' else 10): break  # el campo tiene ~204 casillas
            if E - till_e - 1 < 0 or t - till_t - 1 < 0: break
            g['money'] -= cost; E -= till_e + 1; t -= till_t + 1; g['field'].append({'c': k, 'age': 0})
        g.setdefault('chore', []).append((secday - t) / secday); g.setdefault('eleft', []).append(E)
        # --- madera ---
        if season < 3: g['wood'] += p['wood_branch_day']
        # --- mina / cantera con lo que queda de tiempo y energía ---
        need = None
        for tool in p.get('upg_order', ['martillo', 'regadera', 'azada', 'hoz', 'hacha']):
            nl = g['lvl'][tool] + 1
            if nl <= 4:
                u = UPG[nl]; need = (tool, nl, u['ore'], p.get('upg_n', [0, 0, 3, 3, 3])[nl]); break
        walk_mine = 2 * 30 if True else 0
        if t > 60 and E > 15 and (strat != 'casual' or day % 3 == 0):
            hc = p['mine_hammer_cost'][g['lvl']['martillo']]
            rocks_e = E / max(1, hc); rocks_t = (t - walk_mine) / 1.5
            rocks = int(max(0, min(rocks_e, rocks_t)))
            # recorre pisos desde 1 (o ascensor)
            floor = (g['deepest'] // 5 * 5) if p['elevator'] else 1
            floor = max(1, floor); ladder_every = p['ladder_rocks'] or p['rocks_per_floor'] / 2
            done = 0
            while done < rocks:
                take = min(rocks - done, max(1, int(R.expovariate(1 / ladder_every))))
                for _ in range(take):
                    r = R.random(); acc = 0
                    for ore, pr in ore_table(floor, p.get('mine_ore')):
                        acc += pr * (1.5 if g['lvl']['martillo'] >= 3 else 1)
                        if r < acc: g['ores'][ore] += 1; break
                done += take
                if done < rocks: floor += 1; g['deepest'] = max(g['deepest'], floor)
            E -= rocks * hc; t -= rocks
        for _ in range(p['quarry_rocks']):
            if E < 5: break
            E -= p['mine_hammer_cost'][g['lvl']['martillo']]; t -= 1.5
            k = 1.5 if g['lvl']['martillo'] >= 3 else 1; r = R.random()
            if r < p['q_oro'] * k: g['ores']['oro'] += 1
            elif r < p['q_plata'] * k: g['ores']['plata'] += 1
            elif r < p['q_cobre'] * k: g['ores']['cobre'] += 1
        # --- cobrar y comprar ---
        g.setdefault('src', {}).setdefault(season + 4 * (year - 1), [0, 0])
        income = round(income); g['money'] += income; g['total'] += income
        g['daily'].append(income); k = season + 4 * (year - 1); g['src'][k][1] += anim_part; g['src'][k][0] += income - anim_part
        # compras por prioridad
        def buy(c):
            if g['money'] >= c: g['money'] -= c; return True
            return False
        if need:
            tool, nl, ore, n = need
            if g['ores'][ore] >= n and g['money'] >= p['upg_g'][nl] + 1000:
                g['money'] -= p['upg_g'][nl]; g['ores'][ore] -= n; g['lvl'][tool] = nl; mark(f'{tool}{nl}', day)
        nb = g.get('bagLv', 0)
        if nb < 2 and g['money'] > [3000, 8000][nb] + 3000: g['money'] -= [3000, 8000][nb]; g['bagLv'] = nb + 1; mark(f'mochila{nb+1}', day)
        if g['hens'] < 4 and g['money'] > p['hen'] + 1500: g['money'] -= p['hen']; g['hens'] += 1; mark('gallina1', day)
        if not g['cows'] and g['money'] > p['cow'] + 3000: g['money'] -= p['cow']; g['cows'].append({'aff': 20}); mark('vaca1', day)
        nh = g['house'] + 1
        if nh <= 2:
            hg, hw = p['house'][nh]
            if g['money'] > hg + 2000:
                lack = max(0, hw - g['wood']); woodc = lack * 50
                if g['money'] > hg + woodc + 2000: g['money'] -= hg + woodc; g['wood'] = max(0, g['wood'] - hw); g['house'] = nh; mark(f'casa{nh}', day)
        if g['cows'] and len(g['cows']) + len(g['sheep']) < (g['barn'] if strat == 'normal' else 3) and g['money'] > p['cow'] + 6000: g['money'] -= p['cow']; g['cows'].append({'aff': 20}); mark(f'vaca{len(g["cows"])}', day)
        if len(g['sheep']) < 1 and g['cows'] and g['money'] > p['sheep'] + 8000: g['money'] -= p['sheep']; g['sheep'].append({'aff': 20, 'w': 0}); mark('oveja1', day)
        if g['hens'] < g['coop'] and g['hens'] >= 4 and g['money'] > p['hen'] + 8000: g['money'] -= p['hen']; g['hens'] += 1
        if day % 30 == 0: mark(f'dinero_fin_{["P","V","O","I"][season]}{year}', int(g['money'])); mark(f'total_fin_{["P","V","O","I"][season]}{year}', int(g['total']))
    ch = g['chore']; g['log']['tareas_frac_por_estacion'] = [round(sum(ch[i:i+30]) / 30, 2) for i in range(0, 360, 30)]
    g['log']['ingreso_cultivo_animal_k'] = [(round(v[0]/1000), round(v[1]/1000)) for k, v in sorted(g['src'].items())]
    g['log']['mina_mas_profunda'] = g['deepest']
    u = g.get('util', [0]); g['log']['seg_cosecha_prom_año2'] = round(sum(u[120:240]) / 120, 1); g['log']['seg_dia'] = round(secday)
    g['log']['herramientas'] = dict(g['lvl'])
    return g

if __name__ == '__main__':
    g = run(P, seed=int(sys.argv[1]) if len(sys.argv) > 1 else 1)
    for k, v in g['log'].items(): print(k, v)
