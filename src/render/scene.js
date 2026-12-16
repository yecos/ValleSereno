// Dibujo principal de la escena (NPC, cultivos, árboles, cercas).
// Extraído de game.js; los nombres internos siguen minificados.
import { V } from './sprites.js';
import { STATE } from '../core/store.js';
import { $a, Ao, Bo, Ea, Gn, Ia, La, Ro, Ve, Vn, Vt, co, ee, io, ir, q, u, zo } from '../core/state.js';
import { Ga, Ks, Mt, Ys, jo, oe, xn } from './atmosphere.js';
import { Js, Qs, St, Xs } from './entities.js';
import { Ct, Mn, Rs, ar, or } from './lighting.js';
import { Us, wt } from './terrain.js';
import { ut } from '../systems/farm.js';
import { So, ds } from '../systems/livestock.js';
import { no, so } from '../ui/building-menus.js';
import { I, Z } from '../ui/dialogs.js';
import { Cs, pt } from '../world/scenes.js';

export const Zs = function (a) {
      pt();
      const o = STATE.e.scene === "in",
        n = o ? no(STATE.e.inside) : null,
        t = Ia.width / STATE.ca,
        s = Ia.height / STATE.ca,
        r = zo() || o,
        m = (o ? n.w : r ? Ao : STATE.de) * u,
        $ = (o ? n.h : r ? co : STATE.re) * u,
        j = performance.now(),
        H = j / 1e3,
        L = STATE.e.scene === "mine",
        N = r || L ? 0 : 14,
        ea = r || L ? 0 : 30;
      STATE.Oa
        ? (($a.x = (m - t) / 2 + Math.sin(H * 0.08) * Math.max(0, (m - t) / 2)),
          ($a.y = Math.max(-ea, Math.min($ - s, 50 + Math.sin(H * 0.05) * 40))))
        : (($a.x = m + 2 * N < t ? (m - t) / 2 : Math.max(-N, Math.min(m - t + N, STATE.C.x - t / 2))),
          ($a.y = $ + ea + N < s ? ($ - s) / 2 : Math.max(-ea, Math.min($ - s + N, STATE.C.y - s / 2))));
      let ua = 0,
        X = 0;
      STATE.mo > 0 && ((ua = (Math.random() - 0.5) * 2), (X = (Math.random() - 0.5) * 2));
      const wa = Math.round(($a.x + ua) * STATE.ca),
        Ta = Math.round(($a.y + X) * STATE.ca);
      (q.setTransform(1, 0, 0, 1, 0, 0),
        (q.fillStyle = r || L ? "#120c0a" : Vt[STATE.e.season][0]),
        q.fillRect(0, 0, Ia.width, Ia.height),
        q.setTransform(STATE.ca, 0, 0, STATE.ca, -wa, -Ta));
      const ba = [],
        Na = xn(H);
      if (o) {
        (q.drawImage(n.c, 0, 0), !STATE.Oa && !STATE.Wa && !STATE.Ha && Ct(so()));
        const qa = n.ownerId && V.npcs[n.ownerId] && V.npcs[n.ownerId].down[0],
          za = n.owner[0] * u + 8,
          ja = n.owner[1] * u + 8;
        (STATE.se.is(STATE.e.inside) && STATE.se.draw(ba, Ga, oe, j),
          qa &&
            ba.push({
              y: ja + 5,
              f: () => {
                (oe(za, ja + 6, 10),
                  Ga(qa, za - 9, ja + 8 - qa.height + (Math.floor(j / 800) % 2)));
              },
            }),
          St(ba),
          ba.sort((Ja, ie) => Ja.y - ie.y));
        for (const Ja of ba) Ja.f();
      } else if (r) {
        q.drawImage(Gn, 0, 0);
        const qa = Mn();
        for (const za of [1, 6])
          ((q.fillStyle = qa),
            q.fillRect(za * u + 3, 6, 4, 4),
            q.fillRect(za * u + 9, 6, 4, 4),
            q.fillRect(za * u + 3, 12, 4, 4),
            q.fillRect(za * u + 9, 12, 4, 4),
            (q.fillStyle = "rgba(255,255,255,.35)"),
            q.fillRect(za * u + 3, 6, 2, 1),
            q.fillRect(za * u + 9, 6, 2, 1));
        ((q.fillStyle = `hsl(${(j / 20) % 360},40%,${45 + Math.sin(j / 90) * 8}%)`),
          q.fillRect(7 * u + 2, 2 * u + 3, 9, 8),
          (q.fillStyle = "rgba(255,255,255,.25)"),
          q.fillRect(7 * u + 2, 2 * u + 3 + (Math.floor(j / 40) % 8), 9, 1),
          !STATE.Oa && !STATE.Wa && !STATE.Ha && Ct(so()));
        for (const za of STATE.Be) {
          if (!za.vis || za.scene !== "house") continue;
          const ja = V.npcs[za.d.id][za.dir][za.walk ? Math.floor(za.walk) % 4 : 0];
          ba.push({
            y: za.y + 5,
            f: () => {
              (oe(za.x, za.y + 6, 10), Ga(ja, za.x - 9, za.y + 8 - ja.height));
            },
          });
        }
        (STATE.Qa.drawHouse(ba, Ga, oe, j, STATE.Wa ? 0 : a),
          STATE.Ba.drawHouse(ba, Ga, j),
          St(ba),
          ba.sort((za, ja) => za.y - ja.y));
        for (const za of ba) za.f();
      } else {
        if (STATE.qo !== STATE.e.season) Us();
        else if (STATE.Lt && STATE.e.scene === "farm") {
          for (const Y of [...STATE.vo]) +Y.split(",")[0] * 8 < 26 && STATE.vo.delete(Y);
          (wt(), (STATE.Lt = !1));
        }
        const qa = Math.max(-1, Math.floor($a.x / u) - 2),
          za = Math.max(-1, Math.floor($a.y / u) - 1),
          ja = Math.min(STATE.de + 1, Math.ceil(($a.x + t) / u) + 2),
          Ja = Math.min(STATE.re + 1, Math.ceil(($a.y + s) / u) + 4);
        if ((Cs(qa, za, ja, Ja), q.drawImage(STATE.Ko, 0, 0), Xs(j), !L && STATE.e.weather === "lluvia"))
          for (const Y of STATE.Ho)
            Y.x < qa * u ||
              Y.x > ja * u ||
              Y.y < za * u ||
              Y.y > Ja * u ||
              ((q.fillStyle = "rgba(60,92,138,.5)"),
              q.fillRect(Y.x + 1, Y.y, Y.w - 2, 1),
              q.fillRect(Y.x, Y.y + 1, Y.w, 2),
              q.fillRect(Y.x + 1, Y.y + 3, Y.w - 2, 1),
              (q.fillStyle = "rgba(200,226,255,.55)"),
              q.fillRect(Y.x + 2, Y.y + 1, 2, 1),
              Math.random() < 0.05 &&
                STATE.Io.push({ x: Y.x + Math.random() * Y.w, y: Y.y + 2, t: 0, ring: 1 }));
        (Js(j, qa, za, ja, Ja),
          !L &&
            (qa < 0 || za < 0 || ja > STATE.de || Ja > STATE.re) &&
            ((q.fillStyle = Vt[STATE.e.season][1]),
            q.fillRect(-u * 2, -u * 2, (STATE.de + 4) * u, u * 2),
            q.fillRect(-u * 2, 0, u * 2, STATE.re * u),
            q.fillRect(STATE.de * u, 0, u * 2, STATE.re * u),
            q.fillRect(-u * 2, STATE.re * u, (STATE.de + 4) * u, u * 2)));
        for (let Y = za; Y < Ja; Y++)
          for (let ga = qa; ga < ja; ga++) {
            if (Y >= STATE.re && !L) continue;
            const J =
                ga < 0 || Y < 0 || ga >= STATE.de || Y >= STATE.re ? { k: L ? "cwall" : "tree" } : STATE.Ya[Y][ga],
              ma = ga * u,
              da = Y * u,
              _a = da + u;
            switch (J.k) {
              case "tree": {
                const Pa = V.trees2[STATE.e.season][(Ea(ga, Y, 90) * 3) | 0],
                  Re = Math.round((Ea(ga, Y, 91) - 0.5) * 6),
                  xo = Math.round((Ea(ga, Y, 92) - 0.5) * 4) + (Y === STATE.re - 1 ? 18 : 0),
                  wo = ma + 8 - (Pa.trunk.width >> 1) + Re,
                  Ne = da + 17 - Pa.trunk.height + xo,
                  ao = Ne + Pa.trunk.height - 3,
                  tt = Math.round(Math.sin(H * 1.25 + ga * 0.9 + Y * 1.7) * Na * 1.1);
                ba.push({
                  y: _a + xo,
                  sh: [Pa.full, wo, Ne, ao],
                  f: () => {
                    (oe(ma + 8 + Re, ao, 14),
                      Ga(Pa.trunk, wo, Ne),
                      Ys(wo - 2, Ne, Pa.canopy.width + 4, ao - Ne - 2, ao) &&
                        (q.globalAlpha = 0.42),
                      Ga(Pa.canopy, wo + tt, Ne),
                      (q.globalAlpha = 1));
                  },
                });
                break;
              }
              case "rock": {
                const Pa = (Ea(ga, Y, 93) * 3) | 0,
                  Re = J.gem
                    ? V.crystal[(ga + Y) % 2]
                    : (STATE.e.season < 2 && !L && Ea(ga, Y, 94) > 0.6 ? V.moss : V.rocks2)[Pa];
                ba.push({
                  y: _a - 2,
                  sh: [Re, ma - 1, da + 2, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 13), Ga(Re, ma - 1, da + 2));
                  },
                });
                break;
              }
              case "weed": {
                const Pa = V.weeds2[STATE.e.season][(Ea(ga, Y, 95) * 3) | 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 2, da + 15],
                  f: () =>
                    jo(
                      Pa,
                      ma,
                      da + 2,
                      da + 15,
                      Math.sin(H * 2.4 + ga + Y) * 0.12 * Na + Mt(ma + 8, da + 10),
                    ),
                });
                break;
              }
              case "bush": {
                const Pa = V.bush[STATE.e.season];
                ba.push({
                  y: _a - 1,
                  sh: [Pa, ma - 1, da + 2, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 14, 14),
                      jo(Pa, ma - 1, da + 2, da + 15, Math.sin(H * 1.6 + ga) * 0.05 * Na));
                  },
                });
                break;
              }
              case "flower":
                if (STATE.e.season < 3) {
                  const Pa = V.flowers[J.v || 0];
                  ba.push({
                    y: _a - 4,
                    f: () =>
                      jo(
                        Pa,
                        ma + 2,
                        da + 4,
                        da + 14,
                        Math.sin(H * 2.6 + ga * 2) * 0.14 * Na + Mt(ma + 8, da + 10),
                      ),
                  });
                }
                break;
              case "fence": {
                (Z(ga, Y - 1).k === "fence" || Z(ga, Y + 1).k === "fence") &&
                Z(ga - 1, Y).k !== "fence" &&
                Z(ga + 1, Y).k !== "fence"
                  ? ba.push({
                      y: _a - 2,
                      sh: [V.fenceV, ma + 3, da - 2, da + 15],
                      f: () => Ga(V.fenceV, ma + 3, da - 2),
                    })
                  : ba.push({
                      y: _a - 3,
                      sh: [V.fence, ma - 1, da + 1, da + 13],
                      f: () => Ga(V.fence, ma - 1, da + 1),
                    });
                break;
              }
              case "trough": {
                const Pa = V.trough[STATE.e.trough === ee() ? 1 : 0];
                ba.push({
                  y: _a - 3,
                  sh: [Pa, ma - 1, da + 4, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 14), Ga(Pa, ma - 1, da + 4));
                  },
                });
                break;
              }
              case "bridge":
                ba.push({ y: da - 20, f: () => Ga(V.bridge, ma, da) });
                break;
              case "palm":
                ba.push({
                  y: _a - 2,
                  sh: [V.palm, ma - 6, da - 26, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 10),
                      jo(V.palm, ma - 6, da - 26, da + 14, Math.sin(H * 1.4 + ga) * 0.04 * Na));
                  },
                });
                break;
              case "forage": {
                const Pa = ut(J.id);
                ba.push({
                  y: _a - 4,
                  f: () => {
                    (Ga(
                      Pa,
                      ma + 8 - (Pa.width >> 1),
                      da + 13 - Pa.height + Math.round(Math.sin(H * 2 + ga) * 0.6),
                    ),
                      Math.floor(j / 500 + ga * 7) % 6 === 0 &&
                        ((q.fillStyle = "#fff6a8"),
                        q.fillRect(ma + 12, da + 2, 1, 3),
                        q.fillRect(ma + 11, da + 3, 3, 1)));
                  },
                });
                break;
              }
              case "ladder":
                ba.push({ y: da - 20, f: () => Ga(V.ladder, ma, da) });
                break;
              case "up":
                ba.push({ y: da - 20, f: () => Ga(V.stairsUp, ma, da) });
                break;
              case "branch":
                ba.push({ y: _a - 4, f: () => Ga(V.branch, ma, da + 5) });
                break;
              case "stump":
                ba.push({
                  y: _a - 2,
                  sh: [V.stump, ma - 1, da + 2, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 14), Ga(V.stump, ma - 1, da + 2));
                  },
                });
                break;
              case "incub": {
                const Pa = V.incub[STATE.e.incub ? 1 : 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 1, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 15, 12), Ga(Pa, ma, da + 1));
                  },
                });
                break;
              }
              case "water":
                J.hot &&
                  Math.floor(j / 260 + ga * 3) % 3 === 0 &&
                  ba.push({
                    y: _a + 20,
                    f: () => {
                      ((q.globalAlpha = 0.7),
                        Ga(V.steam, ma + 4 + (ga % 2) * 4, da - 6 - Math.floor((j / 200) % 6)),
                        (q.globalAlpha = 1));
                    },
                  });
                break;
              case "bench":
                ba.push({
                  y: _a - 3,
                  sh: [V.bench, ma - 2, da + 4, da + 14],
                  f: () => Ga(V.bench, ma - 2, da + 4),
                });
                break;
              case "lamp":
                ba.push({
                  y: _a - 2,
                  sh: [V.lamp, ma + 3, da - 12, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 14, 8), Ga(V.lamp, ma + 3, da - 12));
                  },
                });
                break;
              case "soil":
                if (J.crop) {
                  const Pa = I(J.crop),
                    Re = La[J.crop.type],
                    xo = V.crop(J.crop.type, Pa, Re, J.crop.dead),
                    wo = xo.height > 20,
                    Ne = ma + (Pa ? -1 : 0),
                    ao = da + (Pa ? -1 : 0) - (wo ? 8 : 0),
                    tt = da + 14;
                  ba.push({
                    y: _a - 4,
                    sh: Pa >= 2 ? [xo, Ne, ao, tt] : null,
                    f: () => {
                      (jo(
                        xo,
                        Ne,
                        ao,
                        tt,
                        Pa
                          ? Math.sin(H * 2.2 + ga * 0.7 + Y * 0.4) * 0.07 * Na + Mt(ma + 8, da + 10)
                          : 0,
                      ),
                        Pa === 4 &&
                          !J.crop.dead &&
                          Math.floor(j / 400 + ga * 7 + Y * 3) % 7 === 0 &&
                          ((q.fillStyle = "#fff6a8"),
                          q.fillRect(ma + 12, da + 1, 1, 3),
                          q.fillRect(ma + 11, da + 2, 3, 1)));
                    },
                  });
                }
                break;
            }
          }
        if (STATE.e.scene === "farm") {
          const Y = Rs();
          (ba.push({ y: 4 * u, sh: [Y, 2 * u - 5, -3, 4 * u - 1], f: () => Ga(Y, 2 * u - 5, -3) }),
            ba.push({
              y: 4 * u - 2,
              sh: [V.bin, 8 * u - 1, 3 * u, 4 * u - 1],
              f: () => {
                (oe(8 * u + 8, 4 * u - 1, 16), Ga(V.bin, 8 * u - 1, 3 * u));
              },
            }));
          const ga = ar();
          (ba.push({
            y: 3 * u - 6,
            sh: [ga.back, 11 * u - 4, u - 13, 3 * u + 1],
            f: () => {
              (Ga(ga.back, 11 * u - 4, u - 13),
                (STATE.e.min < 1020 || STATE.Oa) &&
                  Ga(ir.down[0], 12 * u - 1, u - 3 + (Math.floor(j / 700) % 2)));
            },
          }),
            ba.push({ y: 3 * u, f: () => Ga(ga.front, 11 * u - 4, 2 * u + 1) }));
          for (const J of io)
            if (J.spr && !J.d && J.x * u < $a.x + t + 64 && (J.x + J.w) * u > $a.x - 64) {
              const ma =
                  J.spr === "gallinero" ? STATE.se.coopSprite(STATE.e.season) : V.building(J.spr, STATE.e.season),
                da = J.x * u + Math.round((J.w * u - ma.width) / 2),
                _a = (J.y + J.h) * u - ma.height + 2;
              ba.push({
                y: (J.y + J.h) * u,
                sh: [ma, da, _a, (J.y + J.h) * u - 1],
                f: () => Ga(ma, da, _a),
              });
            }
          {
            const J = V.siloS(STATE.e.season);
            ba.push({
              y: 10 * u,
              sh: [J, 24 * u - 3, 10 * u - J.height + 1, 10 * u - 1],
              f: () => Ga(J, 24 * u - 3, 10 * u - J.height + 1),
            });
          }
          for (const J of STATE.e.ground) {
            const ma = ut(J.id);
            ba.push({
              y: J.y * u + 12,
              f: () => {
                (oe(J.x * u + 8, J.y * u + 13, 8),
                  Ga(ma, J.x * u + 8 - (ma.width >> 1), J.y * u + 12 - ma.height));
              },
            });
          }
          if (STATE.e.dog && !STATE.Oa) {
            const J = STATE.e.dog,
              ma = J.run
                ? V.dog[J.face || "right"][Math.floor(J.walk) % 2]
                : (J.idle || 0) < 0.8
                  ? V.dog[J.face || "right"][0]
                  : J.face === "left"
                    ? V.dog.sitL
                    : V.dog.sit;
            ba.push({
              y: J.y + 4,
              sh: [ma, J.x - 7, J.y - ma.height + 5, J.y + 5],
              f: () => {
                (oe(J.x, J.y + 5, 10), Ga(ma, J.x - 7, J.y - ma.height + 5));
              },
            });
          }
          if (STATE.e.horse && !STATE.C.ride && !STATE.Oa) {
            const J = STATE.e.horse,
              ma = V.horse[J.face || "right"][0];
            ba.push({
              y: J.y + 5,
              sh: [ma, J.x - 13, J.y - 17, J.y + 6],
              f: () => {
                (oe(J.x, J.y + 6, 20), Ga(ma, J.x - 13, J.y - 17));
              },
            });
          }
          if (
            ($a.x + t > 40 * u &&
              $a.x < 48 * u &&
              ba.push({
                y: 10 * u,
                sh: [V.statue, 44 * u - 8, 9 * u - 14, 10 * u],
                f: () => Ga(V.statue, 44 * u - 8, 9 * u - 14),
              }),
            STATE.se.out())
          )
            for (const J of STATE.e.animals) {
              const ma =
                  V.animals[J.type === "oveja" && J.wool < 2 ? "ovejaP" : J.type][
                    J.face || "right"
                  ],
                da = ma[Math.floor(J.walk || 0) % 2];
              ba.push({
                y: J.y + 5,
                sh: [da, J.x - (da.width >> 1), J.y - da.height + 6, J.y + 6],
                f: () => {
                  (oe(J.x, J.y + 6, da.width - 4),
                    Ga(da, J.x - (da.width >> 1), J.y - da.height + 6),
                    ((J.type === "vaca" && J.milk) || (J.type === "oveja" && J.wool >= 3)) &&
                      Math.floor(j / 500) % 2 &&
                      ((q.fillStyle = "#fff6a8"),
                      q.fillRect(Math.round(J.x) + 4, Math.round(J.y) - da.height + 2, 1, 3),
                      q.fillRect(Math.round(J.x) + 3, Math.round(J.y) - da.height + 3, 3, 1)));
                },
              });
            }
        }
        for (const Y of io)
          if (
            Y.d &&
            (Y.scene || "farm") === STATE.e.scene &&
            Y.x * u < $a.x + t + 64 &&
            (Y.x + Y.w) * u > $a.x - 64
          ) {
            const ga = V.district(Y.spr, STATE.e.season),
              J = Y.x * u + Math.round((Y.w * u - ga.width) / 2),
              ma = (Y.y + Y.h) * u - ga.height + 2;
            ba.push({
              y: (Y.y + Y.h) * u,
              sh: [ga, J, ma, (Y.y + Y.h) * u - 1],
              f: () => Ga(ga, J, ma),
            });
          }
        for (const Y of STATE.Be) {
          if (!Y.vis || Y.scene !== STATE.e.scene || Y.x < $a.x - 20 || Y.x > $a.x + t + 20) continue;
          const ga = V.npcs[Y.d.id][Y.dir][Y.walk ? Math.floor(Y.walk) % 4 : 0];
          ba.push({
            y: Y.y + 5,
            sh: [ga, Y.x - 9, Y.y + 8 - ga.height, Y.y + 7],
            f: () => {
              (oe(Y.x, Y.y + 6, 10), Ga(ga, Y.x - 9, Y.y + 8 - ga.height));
            },
          });
        }
        (!STATE.Oa && !STATE.Wa && !STATE.Ha && Ct(so()),
          STATE.Oa || St(ba),
          STATE.Ba.drawScene(STATE.e.scene, ba, Ga, oe, j, STATE.Wa ? 0 : a),
          Qs(ba, wa, Ta, j));
        const ie = Ks();
        if (ie) {
          ((Ve.width !== Ia.width || Ve.height !== Ia.height) &&
            ((Ve.width = Ia.width), (Ve.height = Ia.height)),
            Bo.setTransform(1, 0, 0, 1, 0, 0),
            Bo.clearRect(0, 0, Ve.width, Ve.height),
            (Bo.imageSmoothingEnabled = !1));
          for (const Y of ba)
            if (Y.sh) {
              const [ga, J, ma, da] = Y.sh;
              (Bo.setTransform(
                STATE.ca,
                0,
                STATE.ca * ie.kx,
                STATE.ca * ie.sy,
                Math.round(J) * STATE.ca - wa,
                Math.round(da) * STATE.ca - Ta,
              ),
                Bo.drawImage(V.sil(ga), 0, Math.round(ma) - Math.round(da)));
            }
          (q.setTransform(1, 0, 0, 1, 0, 0),
            (q.globalAlpha = ie.a),
            q.drawImage(Ve, 0, 0),
            (q.globalAlpha = 1),
            q.setTransform(STATE.ca, 0, 0, STATE.ca, -wa, -Ta));
        }
        ba.sort((Y, ga) => Y.y - ga.y);
        for (const Y of ba) Y.f();
        if (STATE.Xa) {
          const Y = STATE.Xa.x * u + 8,
            ga = STATE.Xa.y * u + 8 + (STATE.Xa.state === "bite" ? 2 : Math.round(Math.sin(j / 300)));
          ((q.strokeStyle = "rgba(255,255,255,.7)"),
            (q.lineWidth = 0.5),
            q.beginPath(),
            q.moveTo(STATE.C.x + Ro[STATE.C.dir][0] * 10, STATE.C.y - 14),
            q.quadraticCurveTo((STATE.C.x + Y) / 2, Math.min(STATE.C.y, ga) - 14, Y, ga),
            q.stroke(),
            Ga(V.bobber, Y - 2, ga - 3),
            STATE.Xa.state === "bite" &&
              ((q.fillStyle = "#fff4d8"),
              q.fillRect(Math.round(STATE.C.x) - 3, Math.round(STATE.C.y) - 34, 7, 10),
              (q.fillStyle = "#e8414a"),
              q.fillRect(Math.round(STATE.C.x), Math.round(STATE.C.y) - 32, 1, 4),
              q.fillRect(Math.round(STATE.C.x), Math.round(STATE.C.y) - 27, 1, 1)));
        }
        if (STATE.e.scene === "farm" && So() && $a.x + t > 37 * u) {
          const Y = ["#e8414a", "#ffd25a", "#4f93d6", "#4caf3c", "#ff8ab8"];
          for (const ga of [5 * u + 2, 12 * u + 2]) {
            ((q.strokeStyle = "#5a3418"),
              (q.lineWidth = 0.6),
              q.beginPath(),
              q.moveTo(38 * u + 8, ga - 10),
              q.quadraticCurveTo(44 * u, ga - 2, 49 * u + 8, ga - 10),
              q.stroke());
            for (let J = 1; J < 18; J++) {
              const ma = J / 18,
                da = 38 * u + 8 + ma * (11 * u),
                _a = ga - 10 + Math.sin(ma * Math.PI) * 6;
              ((q.fillStyle = Y[J % 5]),
                q.beginPath(),
                q.moveTo(da - 2, _a),
                q.lineTo(da + 2, _a),
                q.lineTo(da, _a + 4),
                q.fill());
            }
          }
        }
        if (STATE.e.scene === "farm") {
          if (((STATE._t -= a), STATE._t <= 0)) {
            STATE._t = 0.45;
            for (const [Y, ga] of [
              [94, -3],
              [499, 3],
            ])
              STATE.et.push({ x: Y + Math.random() * 3, y: ga, t: 0 });
          }
          for (const Y of STATE.et) {
            ((Y.t += a), (Y.y -= 9 * a), (Y.x += (4 + Na * 6) * a));
            const ga = Math.max(0, 0.45 - Y.t * 0.12),
              J = 1 + Math.floor(Y.t * 1.4);
            ((q.fillStyle = `rgba(220,220,225,${ga})`),
              q.fillRect(Math.round(Y.x - J), Math.round(Y.y - J), J * 2, J * 2));
          }
          STATE.et = STATE.et.filter((Y) => Y.t < 3.6);
        }
        if (!L && STATE.e.weather === "sol" && STATE.e.min < 1080)
          for (const Y of STATE.Go) {
            const ga = q.createRadialGradient(Y.x, Y.y, 0, Y.x, Y.y, Y.r);
            (ga.addColorStop(0, "rgba(20,24,48,.13)"),
              ga.addColorStop(1, "rgba(20,24,48,0)"),
              (q.fillStyle = ga),
              q.fillRect(Y.x - Y.r, Y.y - Y.r, Y.r * 2, Y.r * 2));
          }
        if (!L && STATE.e.season < 2 && STATE.e.weather === "sol" && STATE.e.min < 1080)
          for (const Y of STATE.po.slice(0, 6)) {
            const ga = Math.floor(j / 120 + Y.p) % 2,
              J = Math.round(Y.x),
              ma = Math.round(Y.y);
            ((q.fillStyle = "rgba(26,20,48,.2)"),
              q.fillRect(J - 1, ma + 8, 3, 1),
              (q.fillStyle = Y.c),
              q.fillRect(J - (ga ? 2 : 1), ma, ga ? 2 : 1, 2),
              q.fillRect(J + 1, ma, ga ? 2 : 1, 2),
              (q.fillStyle = Vn),
              q.fillRect(J, ma, 1, 2));
          }
        if (!L && STATE.e.weather === "lluvia")
          for (let Y = 0; Y < 4; Y++)
            STATE.Io.push({ x: $a.x + Math.random() * t, y: $a.y + Math.random() * s, t: 0 });
        for (const Y of STATE.Io) {
          Y.t += a;
          const ga = Math.round(Y.x),
            J = Math.round(Y.y);
          if (((q.fillStyle = "rgba(214,234,255,.85)"), Y.ring)) {
            const ma = Math.round(Y.t * 14);
            (q.fillRect(ga - ma, J, 1, 1),
              q.fillRect(ga + ma, J, 1, 1),
              q.fillRect(ga, J - (ma >> 1), 1, 1));
          } else
            Y.t < 0.06
              ? q.fillRect(ga, J, 1, 1)
              : Y.t < 0.12
                ? (q.fillRect(ga - 1, J - 1, 1, 1),
                  q.fillRect(ga + 1, J - 1, 1, 1),
                  q.fillRect(ga, J, 1, 1))
                : (q.fillRect(ga - 2, J - 1, 1, 1), q.fillRect(ga + 2, J - 1, 1, 1));
        }
        STATE.Io = STATE.Io.filter((Y) => Y.t < (Y.ring ? 0.3 : 0.18));
      }
      for (const qa of STATE.Eo)
        ((q.globalAlpha = Math.min(1, (qa.max - qa.life) * 4)),
          (q.fillStyle = qa.col),
          q.fillRect(Math.round(qa.x), Math.round(qa.y), qa.sz, qa.sz));
      ((q.globalAlpha = 1),
        or(r, j),
        r || ds(),
        q.setTransform(1, 0, 0, 1, 0, 0),
        (q.textAlign = "center"),
        (q.font = `600 ${Math.round(STATE.ca * 6.5)}px "Pixelify Sans",system-ui,sans-serif`),
        (q.lineJoin = "round"));
      for (const qa of STATE.To) {
        const za = Math.min(1, (1.4 - qa.t) * 3),
          ja = (qa.x - $a.x) * STATE.ca,
          Ja = (qa.y - $a.y - qa.t * 14) * STATE.ca;
        ((q.globalAlpha = za),
          (q.lineWidth = STATE.ca * 1.6),
          (q.strokeStyle = Vn),
          q.strokeText(qa.text, ja, Ja),
          (q.fillStyle = qa.col),
          q.fillText(qa.text, ja, Ja));
      }
      q.globalAlpha = 1;
    };
