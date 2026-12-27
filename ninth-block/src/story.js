// The story of NINTH BLOCK: who says what, where they stand, and what has to happen before the next thing can.
import * as THREE from 'three';
import { CARS, MISSION as C } from './config.js';
import { heightAt } from './physics.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ================================================================ behind the title screen
export function* attract(m) {
  const { G } = m; G.player.frozen = true; G.sky.running = false; G.sky.free = false; G.sky.setHour(18.05, true); G.sky.set('clear', true); m.stand('mags'); m.stand('vin', 'vin', 'phone');
  const shots = [
    [V(6.5, 2.1, 38), V(0, 7, 0), 42, V(-0.35, 0.05, -0.5)], [V(-3.2, 1.3, 15.5), V(-17, 2.6, 8), 38, V(-0.25, 0, -0.1)],
    [V(47.5, 3.2, 20), V(20, 5, -10), 40, V(0, 0.05, -0.8)], [V(-3, 1.2, -30), V(-9, 5, -12), 44, V(0.2, 0.1, 0.45)], [V(18, 26, 44), V(-4, 2, 4), 44, V(-0.7, -0.1, 0)],
  ];
  for (let i = 0; ; i = (i + 1) % shots.length) { const [from, to, fov, drift] = shots[i]; G.camera.free(from, to, fov, drift); yield* m.fade(1); yield* m.wait(9); yield* m.fade(0); }
}

// ================================================================ chapter 1
const heroWatch = (m) => { const { G } = m, hero = G.cars.hero; m.watch(() => { if (hero.wreck) m.fail('The car was all that was left of him.'); }); };

const ch1 = {
  title: 'Welcome Home',
  stages: [
    {
      at: 'spawn', hour: 17.1, weather: 'clear', kit: { pistol: null, smg: null, shotgun: null },
      *run(m, again) {
        const { G } = m, P = G.player, mags = m.stand('mags'); m.stand('vin', 'vin', 'phone'); G.cars.hero.locked = true;
        if (!again) {
          P.frozen = true; G.fade = 0; m.fadeTo = 0; yield* m.wait(0.8); yield* m.words('Six years inside.', 2.3); yield* m.words('One day late for the funeral.', 2.6);
          G.audio.setMood('sad'); G.camera.free(V(5.2, 1.7, 41), V(-2, 5.5, 0), 40, V(-0.3, 0.06, -0.55)); m.fadeTo = 1; yield* m.wait(1); m.title('Thursday, 17:06'); yield* m.wait(4.6);
          G.camera.front(P.actor, 1, 2.1); yield* m.wait(0.5); yield* m.say('cal', 'Nothing moved. Six years, and nothing moved.'); yield* m.wait(0.3);
          G.camera.free(V(-14.6, 1.5, 12.6), V(-17, 2.5, 8), 44, V(-0.16, 0.03, -0.12)); yield* m.wait(0.9); yield* m.say('cal', 'Except you, Eli.', 1.1);
          G.camera.release(); G.camera.yaw = P.actor.yaw; P.frozen = false;
        }
        m.goal('Find Mags at the diner'); G.hud.toast('W A S D to walk, mouse to look, Shift to sprint');
        yield* m.use(mags, 'Talk to Mags', { r: 1.1 });
        m.goal(''); G.audio.setMood('sad');
        yield* m.talk(mags, [
          ['mags', 'Look what the bus dragged in.'], ['cal', 'Hey, Mags.'],
          ['mags', 'Six years I set out a plate for you. Yesterday I had to set one out for him.'], ['cal', 'I asked them for one day early. One day. They said no.'],
          ['mags', 'I know. I stood in your spot, baby. I stood there and I was you.', { front: 1.6 }], ['cal', 'They told me it was a robbery.'],
          ['mags', 'That boy never owned a thing worth stealing. Except your car.'], ['mags', "Washed it every Sunday. Six years of Sundays. 'Cal's going to want it clean.'", { front: 1.5 }],
          ['cal', '...Where is it?', { hold: 0.4 }], ['mags', 'Across the street, by the garage. Here. These were in his coat.'],
          ['mags', 'And go see Vin. He paid for the flowers. Paid for everything. Cried louder than I did.'], ['cal', "Vin doesn't cry."], ['mags', "No. He doesn't, does he.", { front: 1.5, hold: 0.8 }],
        ]);
        G.hud.toast("Eli's keys"); G.audio.play('pickup', null, { gain: 0.5 });
      },
    },
    {
      at: { x: -15.6, z: 17.4, yaw: Math.PI / 2 }, hour: 17.2, weather: 'clear',
      *run(m) {
        const { G } = m, P = G.player, hero = G.cars.hero; m.stand('mags'); m.stand('vin', 'vin', 'phone'); hero.locked = false; heroWatch(m); G.audio.setMood('calm');
        m.goal("Take Eli's keys to the coupe by the garage"); m.follow(hero); yield* m.until(() => P.car === hero); m.noMark();
        m.note('Full tank. Always.', 'E'); m.chat([1.2, ['cal', 'He left the seat where I had it.']]);
        G.hud.toast('W A S D to drive, Space for the handbrake, F to get out');
        const back = 'Get back in the coupe'; m.goal('Take the long way round to the Meridian Hotel');
        yield* m.reach({ x: 0, z: 38 }, { car: hero, r: 6.5, back }); m.chat([['cal', "Idle's perfect. You always said you couldn't fix things."]]);
        yield* m.reach({ x: -39.5, z: 26 }, { car: hero, r: 7, back }); m.chat([['cal', 'You were eleven. You sat right there and called out the turns.']]);
        yield* m.reach({ x: -26, z: -40 }, { car: hero, r: 7, back }); m.chat([['cal', 'You never did learn your left from your right.']]);
        m.goal('Stop outside the hotel'); yield* m.reach({ x: -1.6, z: -20.5 }, { car: hero, r: 5, stop: true, back });
      },
    },
    {
      at: { x: -2.6, z: -18.6, yaw: Math.PI }, hour: 17.4, weather: 'clear',
      *run(m) {
        const { G } = m, vin = m.stand('vin', 'vin', 'phone'), hero = G.cars.hero; m.stand('mags'); hero.locked = false; m.goal('Talk to Vin at the hotel door'); yield* m.use(vin, 'Talk to Vin', { r: 1.1 }); m.goal(''); G.audio.setMood('tense');
        yield* m.talk(vin, [
          ['vin', 'There he is. Stand in the light. God, you look like your father.'], ['cal', 'You never met my father.'],
          ['vin', "I met enough of him. I'm sorry about the kid, Cal. I've bought a lot of flowers. Those were the ones I meant.", { front: 1.7 }], ['cal', 'Who did it?', { hold: 0.3 }],
          ['vin', "The crew in the lot, by the warehouse. Eli owed them. Eli couldn't pay."], ['cal', "Eli didn't borrow."], ['vin', "You've been gone six years. People learn new tricks."],
          ['vin', "You did your time and you never said my name. So I'm giving you theirs. But I need to see your hands still work.", { front: 1.6 }],
          ['vin', "There's a wall behind the garage. Bottles, a toolbox, a nine in the toolbox. Go and remember who you are."], ['cal', 'I know who I am.', { front: 1.7 }], ['vin', "Good. Then it'll be quick.", { front: 1.5, hold: 0.6 }],
        ]);
      },
    },
  ],
};

// ================================================================ pieces several chapters use
const TOOLBOX = { x: 8.6, z: 14.42 }, LOCKER = { x: 26.5, z: 15.4 }, STEP = { x: -11.5, z: 3.25 }, CRATE = { x: 10.4, z: 20.6 }, COUNTER = { x: -18.3, z: 17.75 };
const shot = (m, from, to, fov, drift) => m.G.camera.free(V(...from), V(...to), fov, drift ? V(...drift) : undefined);
const town = (m, vin = true) => { m.stand('mags'); if (vin) m.stand('vin', 'vin', 'phone'); else { m.G.npc.cast.vin.remove(); m.G.npc.refresh(); } m.G.cars.hero.locked = false; };
const draw = (m, kind) => { const A = m.G.player.arms; if (A.own[kind].has) A.select(kind); };
const far = (a, b) => Math.hypot(a.pos.x - (b.pos ? b.pos.x : b.x), a.pos.z - (b.pos ? b.pos.z : b.z));
// Bring gunmen in, facing the player. list: [gun, x, z, options]
const band = (m, list, all = {}) => { const { G } = m, P = G.player; return list.map(([gun, x0, z0, o]) => { const [x, z] = all.anywhere ? [x0, z0] : unseen(m, x0, z0); return G.npc.thug(gun, x, z, Math.atan2(P.pos.x - x, P.pos.z - z), { ...all, ...o }); }).filter(Boolean); };
// Nobody appears out of thin air: when the camera or Cal could see a spot, the nearest one round a corner is used instead.
const unseen = (m, x, z) => {
  const { G } = m, cam = G.camera.cam.position, P = G.player.pos, nav = G.npc.nav, view = (a, b) => { const y = heightAt(a, b); return [0.4, 1.6].some((h) => G.physics.clear(cam.x, cam.y, cam.z, a, y + h, b)) || G.physics.clear(P.x, P.y + 1.6, P.z, a, y + 1.5, b); };
  if (!view(x, z)) return [x, z]; let best = null, bd = 1e9;
  for (let r = 1.5; r <= 21; r += 1.5) { for (let k = 0; k < 16; k++) { const a = x + Math.sin(k * 0.3927) * r, b = z + Math.cos(k * 0.3927) * r; if (!nav.cost[nav.cell(a, b)] || Math.hypot(a - P.x, b - P.z) < 9 || view(a, b)) continue; const d = r + Math.hypot(a - P.x, b - P.z) * 0.05; if (d < bd) { bd = d; best = [a, b]; } } if (best) break; }
  return best || [x, z];
};
// the end of chapter 3: Dez sits against the container, Cal is on one knee next to him
const SIT = { x: 10.0, z: 23.64, yaw: Math.PI };
const onDez = (d, y = 0.98) => ({ free: [V(SIT.x + 0.13 * d, y, SIT.z - 0.99 * d), V(SIT.x + 0.04, 0.83, SIT.z - 0.04)], fov: 34, drift: V(0, 0, 0.03), key: 1 });
const onCal = (d = 1.5) => ({ free: [V(10.7 - d, 1.02, 23.3), V(10.7, 1.14, 23.0)], fov: 34, drift: V(0.02, 0, 0), key: -1 });
const CALL = { x: -4.72, z: 31.62, yaw: 1.25 };
const hold = (m, yaw, pose = 'idle') => { const P = m.G.player; m.G.npc.clearOut(P.pos.x, P.pos.z, C.sceneRoom); P.frozen = true; P.vel.set(0, 0, 0); if (yaw !== undefined) P.actor.yaw = yaw; P.actor.play(pose); };
const letGo = (m) => { const { G } = m, P = G.player; G.camera.release(); G.camera.yaw = P.actor.yaw; P.actor.play('idle'); P.actor.lookAt = null; P.frozen = false; G.npc.keep = null; };
// Hours go by in front of you, not behind a black screen: Cal waits where he is, the light moves and the block carries on around him.
function* lapse(m, { hour, weather, time, view, pose = 'wait', yaw }) {
  const { G } = m, P = G.player, S = G.sky; let gap = (hour - S.hour + 24) % 24; if (gap > 14) gap = 0; m.hush(); P.arms.select(null); P.aimPoint = null; hold(m, yaw, pose); S.running = S.free = false; S.set(weather); shot(m, ...view);
  if (gap > 0.1) { G.pace = C.lapsePace; S.rate = gap / (time * C.lapsePace); S.setHour(hour, false); let quick = false; while (S.wantHour !== null) { if (m.first && !quick && G.camera.shot.t > 4 && (G.input.hit('next') || G.input.mouseEdge[0])) { quick = true; S.rate *= 5; } yield; } }
  G.pace = 1; S.rate = 0;
}
// Somebody climbs out of a parked car, or into one, in plain view.
function* alight(m, name, car, side) {
  const { G } = m, d = car.doorPoint(side, V(0, 0, 0)), s = G.player.seat(car, side, V(0, 0, 0)), c = G.npc.bring(name, d.x, d.z, car.yaw, 'sit'); c.inCar = true; c.exitCar = car; c.actor.prevW = 0; G.audio.play('door', car.pos, { gain: 0.8 }); car.shut = false;
  for (let t = 0; t < 1; t = Math.min(1, t + m.dt / 0.7)) { const k = t * t * (3 - 2 * t); c.pos.set(s.x + (d.x - s.x) * k, s.y + (d.y - s.y) * k, s.z + (d.z - s.z) * k); c.vel.set(0, 0, 0); c.face = c.actor.yaw = car.yaw - side * 1.2 * -k; if (t > 0.35) c.actor.play('idle'); yield; }
  c.inCar = false; c.pos.copy(d); return c;
}
function* climbIn(m, c, car, side) {
  const { G } = m, d = car.doorPoint(side, V(0, 0, 0)); c.path = [{ x: d.x, z: d.z }]; c.pi = 0; c.pace = 2.1; c.actor.play('idle'); c.exitCar = car; c.inCar = true; for (let t = 5; t > 0 && c.path; t -= m.dt) yield;
  c.stop(); c.face = car.yaw; G.audio.play('door', car.pos, { gain: 0.8 }); const s = G.player.seat(car, side, V(0, 0, 0)), p = c.pos.clone(); c.actor.play('sit');
  for (let t = 0; t < 1; t += m.dt / 0.5) { const k = t * t * (3 - 2 * t); c.pos.lerpVectors(p, s, k); c.vel.set(0, 0, 0); yield; } c.inCar = false; c.exitCar = null; c.remove(); G.npc.refresh();
}
// A look at the coupe from whichever side has a clear view of it.
const atCoupe = (m, fov = 36) => { const { G } = m, h = G.cars.hero, to = h.pos.clone().setY(0.75); let from = null; for (const [x, z] of [[2.5, 3.9], [-2.5, 3.9], [2.7, -3.7], [-2.7, -3.7]]) { const p = h.local(x, 0.95, z, V(0, 0, 0)); if (!from || G.physics.clear(p.x, p.y, p.z, to.x, 1.2, to.z)) { from = p; if (G.physics.clear(p.x, p.y, p.z, to.x, 1.2, to.z)) break; } } G.camera.free(from, to, fov, V(0.02, 0.008, 0.02)); };

// ================================================================ chapter 2
const ch2 = {
  title: 'Errand Money',
  stages: [
    {
      at: 'range', hour: 18.5, weather: 'cloudy', kit: { smg: null, shotgun: null },
      *run(m, again) {
        const { G } = m, P = G.player, A = P.arms; town(m); m.setBottles(); G.audio.setMood('calm'); if (!again) m.title('Thursday, 18:30');
        if (!A.own.pistol.has) {
          yield* m.wait(0.8); m.goal('Open the toolbox on the crate'); yield* m.use(TOOLBOX, 'Open the toolbox', { r: 0.9, range: 2.1 });
          A.give('pistol'); A.select('pistol'); G.audio.play('pickup', null, { gain: 0.6 }); G.hud.toast('Vesper 9. Press 1 to draw it, H to put it away'); yield* m.wait(0.9);
        } else draw(m, 'pistol');
        const before = G.stats.shots; m.goal('Hold the right mouse button to aim. Left fires, R reloads'); yield* m.until(() => G.stats.shots > before);
        for (;;) {
          let late = false, left = -1; m.countdown(C.rangeTime, () => { late = true; });
          while (!late && m.bottlesLeft) { if (m.bottlesLeft !== left) { left = m.bottlesLeft; m.goal('Break the bottles in the yard: ' + left + ' left'); } yield; }
          m.stopClock(); if (!late) break; m.hush(); m.chat([['vinp', 'Again. And breathe this time.']]); yield* m.wait(1.6); m.setBottles();
        }
        m.goal(''); yield* m.wait(0.8); G.audio.play('buzz', null, { gain: 0.6 }); yield* m.wait(1);
        m.chat([['vinp', "Five for five. There's my driver."], ['cal', "I'm not your driver."], ['vinp', "Then be my errand boy. The pawn shop across the road is holding a bag for me. Say my name, take the bag, bring it here."]]);
      },
    },
    {
      at: { x: -7.4, z: 5.4, yaw: -2.3 }, hour: 18.7, weather: 'cloudy', kit: { pistol: 45 },
      *run(m, again) {
        const { G } = m, P = G.player; town(m); const y = G.physics.floor(STEP.x, STEP.z, 0.3), bag = G.pickups.story('bag', STEP.x, y + 0.01, STEP.z, 1.2);
        if (!again) {
          m.goal('Cross to the pawn shop and knock'); yield* m.use('pawn', 'Knock', { r: 1 }); m.goal(''); m.hush(); P.arms.select(null); hold(m, -Math.PI / 2);
          for (const t of [0.1, 0.32, 0.54]) G.audio.play('hit_wood', { x: -12, y: 1.4, z: 2.4 }, { gain: 0.9, delay: t });
          shot(m, [-7.2, 1.7, -1.2], [-11.8, 1.3, 2.7], 38, [0.03, 0, 0.12]); yield* m.wait(1.7);
          yield* m.say('pawn', "Vin's bag? It's on the step. Take it and get away from my door."); G.camera.front(P.actor, -1, 1.8);
          yield* m.say('pawn', "And Reyne. I'm sorry about your brother. He used to sit with my dog."); yield* m.say('cal', '...Thanks.', 0.7); letGo(m);
        }
        m.goal("Take Vin's bag"); yield* m.use(STEP, 'Take the bag', { r: 0.8, range: 1.9 }); G.pickups.hide(bag); G.audio.play('pickup', null, { gain: 0.6 }); m.goal('');
        const men = band(m, [['pistol', -9.3, -9.4], ['pistol', -13.6, 9.8], ['smg', 8.8, -8.2], ['pistol', 9.2, 10.4]], { hp: 70, damage: 0.8, anywhere: !again }); G.audio.setMood('fight'); m.extras = { thug: men[0] };
        if (!again) { const a = men[0]; hold(m, Math.atan2(a.pos.x - P.pos.x, a.pos.z - P.pos.z)); P.shield = 4; a.modeT = a.weave = 3.2; a.rest = 2.6; G.camera.front(a.actor, 1, 2.2); yield* m.say('thug', 'The lot sends its love!'); letGo(m); } else m.chat([['thug', 'The lot sends its love!']]);
        draw(m, 'pistol'); yield* m.fight(men, { goal: (n) => (n === 1 ? 'One left' : n ? 'Fight them off: ' + n + ' left' : '') }); G.audio.setMood('tense'); yield* m.wait(1.5);
      },
    },
    {
      at: { x: -7.6, z: -3.5, yaw: Math.PI }, hour: 18.95, weather: 'cloudy', kit: { pistol: 45 },
      *run(m) {
        const { G } = m; town(m); const vin = G.npc.cast.vin; m.goal('Bring the bag to Vin at the hotel'); yield* m.use(vin, 'Give Vin the bag', { r: 1.1 }); m.goal(''); G.audio.setMood('tense');
        yield* m.talk(vin, [
          ['vin', "You're bleeding on my pavement."], ['cal', "It isn't mine. Four of them. They knew where I'd be."],
          ['vin', 'The lot. I told you. They put one brother in the ground and now they want the set.', { front: 1.7 }], ['cal', "What's in the bag?"], ['vin', 'Open it.'],
          ['cal', "...It's newspaper.", { front: 1.6, hold: 0.7 }], ['vin', "I had to know you'd carry it and not look. You always were the best I had.", { front: 1.5 }],
          ['vin', "There's a locker behind the garage, up against the warehouse. What's in it isn't newspaper."], ['vin', 'Tonight. When it rains.', { front: 1.5, hold: 0.7 }],
        ]);
      },
    },
    {
      at: { x: -2.9, z: -19.4, yaw: 0 }, hour: 19.05, weather: 'cloudy', kit: { pistol: 45 },
      *run(m, again) {
        const { G } = m, P = G.player, box = m.marks.payphone, bell = { x: -5.4, y: 1.4, z: 31.6 }; town(m); G.audio.setMood('calm'); let ringing = true, next = 0; m.goal(''); yield* m.wait(again ? 0.5 : 2.2);
        m.watch((dt) => { next -= dt; if (ringing && next <= 0) { next = 3.3; G.audio.play('ring', bell, { gain: 1.3 }); } });
        yield* m.wait(1.6); m.chat([['cal', 'Nobody rings a payphone.']]); m.goal('Answer the payphone past the diner'); m.countdown(C.callTime, () => m.fail('The phone stopped ringing.', 'Nobody there')); yield* m.use(box, 'Answer the phone', { r: 1 });
        m.stopClock(); m.goal(''); m.hush(); P.arms.select(null); hold(m); shot(m, [-1.9, 1.45, 34.4], [-4.9, 1.25, 31.6], 40, [-0.06, 0, -0.04]); yield* m.walkTo(CALL.x, CALL.z); yield* m.turnTo(CALL.yaw); ringing = false; G.audio.setMood('tense'); G.audio.play('pickup', bell, { gain: 0.9 }); P.actor.phoneKind = 'handset'; P.actor.play('phone'); yield* m.wait(1.1); G.camera.front(P.actor, 1, 1.7); yield* m.wait(0.7);
        const line = function* (who, text, h) { if (who === 'cal') G.camera.front(P.actor, 1, 1.55); else shot(m, [23, 9.5, 47.5], [-5, 1.35, 31.6], 11, [-0.12, 0, 0]); P.actor.play('phone'); yield* m.say(who, text, h); };
        yield* line('rourkep', "Calvin Reyne. Don't look round. You won't see me."); yield* line('cal', 'You sound like a cop.');
        yield* line('rourkep', 'Detective Rourke. Your brother rang me at eleven forty the night he died. He said he had something of Vin Sorrel\'s and he wanted out.'); yield* line('cal', "Eli didn't talk to cops.");
        yield* line('rourkep', 'He talked to one. Twenty minutes later he was dead, and his phone was gone.'); yield* line('cal', 'The lot crew...'); yield* line('rourkep', 'Who told you it was the lot crew?', 0.9);
        G.camera.front(P.actor, -1, 1.35); yield* m.wait(1.2); yield* line('rourkep', "Find the phone, Mr Reyne. Before you do something you can't hand back.", 0.6); G.audio.play('hangup', null, { gain: 0.6 }); G.camera.front(P.actor, 1, 1.45); yield* m.wait(1.5); letGo(m); G.camera.yaw = Math.PI; P.actor.phoneKind = 'mobile';
      },
    },
  ],
};

// ================================================================ chapter 3
const NOTE = [
  ["Hey. It's me. So if you're hearing this I was either very brave or very stupid.", (m) => m.G.camera.front(m.G.player.actor, 1, 1.6)],
  ['Vin writes it all down, Cal. Every job. Every cop. Every name. I drove the book to the hotel and I read it.', (m) => shot(m, [2.6, 1.4, -27.5], [-9, 6.4, -18.5], 40, [-0.06, 0.03, 0.12])],
  ['Page forty. The job you went away for. He made the call himself. He gave you to them.', (m) => m.G.camera.front(m.G.player.actor, -1, 1.15)],
  ['So I took the book. Dez and the guys are sitting on it till I can hand it to this detective.', (m) => shot(m, [6.2, 5.6, 13.6], [10.2, 0.2, 19.6], 46, [0.05, 0.05, 0.1])],
  ["They're good people. They're scared to death. Be nice to them when you get here.", (m) => shot(m, [9.36, 1.42, 19.3], [9.76, 1.1, 22], 34, [0.012, 0, 0.01])],
  ["Then I'm going to go home and wash your car.", (m) => atCoupe(m)],
  ["Full tank. Always. ...Okay. Love you. Don't make it weird.", (m) => m.G.camera.front(m.G.player.actor, 1, 1.25)],
];

const ch3 = {
  title: 'The Men Who Did It', flow: 'on',
  stages: [
    {
      at: { x: 27.6, z: 13.4, yaw: -0.5 }, hour: 22.5, weather: 'rain', kit: { pistol: 45, shotgun: null },
      *run(m, again) {
        const { G } = m, A = G.player.arms; town(m); crew(m); G.audio.setMood('tense'); if (!again) m.title('Thursday, 22:30'); yield* m.wait(0.7);
        m.goal('Open the locker'); yield* m.use(LOCKER, 'Open the locker', { r: 0.9, range: 1.9 }); G.audio.play('locker', LOCKER, { gain: 0.8 }); A.give('smg'); A.select('smg'); G.hud.toast('Kite .45. Press 2 to draw it, hold the left button to keep firing');
        yield* m.wait(1.1); G.audio.play('buzz', null, { gain: 0.6 }); m.chat([0.8, ['vinp', "You've got it? Good. Five men, one lot. Don't make speeches."]]); yield* m.wait(1.4);
      },
    },
    {
      at: { x: 26.4, z: 13.2, yaw: -Math.PI / 2 }, hour: 22.55, weather: 'rain', kit: { pistol: 45, smg: 96, shotgun: null },
      *run(m, again) {
        const { G } = m, P = G.player, lot = m.lot && m.lot.some((t) => !t.gone && !t.dead) ? m.lot : crew(m), [dez, tolly] = lot, men = lot.slice(1); town(m); draw(m, 'smg'); G.audio.setMood('tense'); m.extras = { dez, tolly };
        m.goal('Go to the lot on the far side of the warehouse'); m.point({ x: 9.2, z: 18.4 }, 0); yield* m.until(() => men.some((t) => t.dead || t.state === 'fight') || (far(P, dez) < 15 && G.physics.clear(P.pos.x, P.pos.y + 1.6, P.pos.z, dez.pos.x, 1.6, dez.pos.z)) || (P.pos.x < 13 && P.pos.x > 6.6 && P.pos.z > 9 && P.pos.z < 24)); m.noMark(); m.goal('');
        if (!again && !men.some((t) => t.dead)) {
          hold(m, Math.atan2(dez.pos.x - P.pos.x, dez.pos.z - P.pos.z)); P.shield = 5; for (const t of lot) t.turnTo(P.pos.x, P.pos.z); G.camera.front(dez.actor, 1, 2.3); yield* m.wait(0.35); yield* m.say('dez', 'Cal? Cal, wait!', 0.25);
          G.camera.front(tolly.actor, -1, 1.9); yield* m.say('tolly', "He's Vin's now! Look what he's carrying!"); letGo(m);
        } else m.chat([['tolly', "He's Vin's now!"]]);
        G.audio.setMood('fight'); for (const t of men) { t.passive = false; if (!t.dead) t.alert(P.pos); } dez.path = [{ x: SIT.x, z: SIT.z - 0.35 }]; dez.pi = 0; dez.pace = 3; dez.onArrive = () => { dez.onArrive = null; dez.face = SIT.yaw; dez.actor.play('cower'); }; dez.fallT = 4.5; dez.down = false;
        m.watch((dt) => { if (dez.path || dez.gone) return; dez.fallT -= dt; if (dez.fallT > 0) return; if (!dez.down) { dez.down = true; hitDez(m, dez); } const k = Math.min(1, -dez.fallT / 0.5); dez.pos.x += (SIT.x - dez.pos.x) * k; dez.pos.z += (SIT.z - dez.pos.z) * k; });
        yield* m.fight(men, { goal: (n) => (n === 1 ? 'One left' : n ? 'The men who killed Eli: ' + n + ' left' : '') }); G.audio.setMood(null); yield* m.wait(2.4);
      },
    },
    {
      at: { x: 8.4, z: 17.4, yaw: 0.2 }, hour: 22.65, weather: 'rain', kit: { pistol: 45, smg: 96, shotgun: null },
      *run(m) {
        const { G } = m, P = G.player; town(m); let dez = m.lot && m.lot[0]; if (!dez || dez.gone || dez.dead) dez = crew(m, true)[0]; dez.stop(); if (!dez.down) { dez.down = true; dez.put(SIT.x, SIT.z, SIT.yaw); hitDez(m, dez); } const y = G.physics.floor(CRATE.x, CRATE.z, 2), phone = G.pickups.story('phone', CRATE.x, y + 0.01, CRATE.z, 0.5);
        m.goal('Find out what they were guarding'); G.audio.play('buzz', { x: CRATE.x, y: 1.2, z: CRATE.z }, { gain: 1 }); yield* m.use(CRATE, "Pick up Eli's phone", { r: 1, range: 2.1 }); m.goal(''); m.hush(); G.pickups.hide(phone); P.arms.select(null); hold(m, undefined, 'phone');
        G.audio.setMood('sad'); G.camera.front(P.actor, 1, 1.6); yield* m.wait(1.1); G.audio.play('beep', null, { gain: 0.6 }); yield* m.wait(0.7);
        for (const [text, look] of NOTE) { look(m); yield* m.say('eli', text, 0.35); } G.audio.play('beep', null, { gain: 0.5 }); P.actor.play('idle'); yield* m.wait(1.2);
        m.extras = { dez }; letGo(m); m.goal('Go to Dez'); yield* m.use({ x: 10.55, z: 23.05 }, 'Kneel down', { r: 0.8, range: 1.5 }); m.goal(''); hold(m); shot(m, [7.6, 1.5, 20.3], [10.2, 0.85, 23.3], 38, [0.05, -0.02, 0.05]); yield* m.walkTo(10.72, 23.0); yield* m.turnTo(Math.atan2(SIT.x - 10.72, SIT.z - 23.0)); P.actor.play('kneel'); yield* m.wait(1.1);
        yield* m.talk(dez, [
          ['dez', '...He said you\'d come.', onDez(2.0)], ['cal', "Dez. Dez, I didn't...", onCal()], ['dez', "He said, 'When my brother gets out, it's all going to be fine.' Kept saying it.", onDez(1.6)],
          ['cal', 'Four of you came at me by the pawn shop.', onCal()], ['dez', "We never left the lot, man. We're five guys and a thermos.", { ...onDez(1.45), hold: 0.8 }], ['cal', "...Where's the book?", onCal(1.25)],
          ['dez', 'Mags. We gave it to Mags. Tell her the thermos is hers.', { ...onDez(1.25, 0.92), hold: 0.8 }],
          function* () { shot(m, [9.4, 1.36, 19.5], [9.74, 1.02, 22], 27, [0.01, 0, 0.012]); yield* m.wait(0.9); dez.dead = true; dez.actor.lookAt = null; dez.actor.play('slump'); yield* m.wait(2.3); const c = onCal(1.2); G.camera.free(c.free[0], c.free[1], 32, c.drift, c.key); yield* m.wait(2.6); },
        ], { base: 'sit', me: 'kneel', end: 'slump', gap: 0.96, turn: 0.85, headY: 0.86, disarm: true });
        hold(m); shot(m, [6.3, 1.7, 18.9], [10.3, 0.9, 22.8], 40, [0.04, 0.02, 0.02]); yield* m.wait(1.4); yield* m.walkTo(10.67, 21.71, 1.2); yield* m.turnTo(0.61, 3); G.audio.play('buzz', null, { gain: 0.7 }); yield* m.wait(0.9); G.camera.front(P.actor, 1, 1.7); yield* m.wait(0.9); P.actor.play('phone');
        yield* m.say('vinp', 'Quiet down there. Is it done?'); G.camera.front(P.actor, -1, 1.3); yield* m.say('cal', "It's done."); yield* m.say('vinp', 'And the book?'); yield* m.say('cal', 'What book?', 1.4);
        G.camera.front(P.actor, 1, 1.05); yield* m.say('vinp', "...You never could lie, Cal. It's at the diner, isn't it?", 0.3); G.audio.play('hangup', null, { gain: 0.6 }); yield* m.wait(0.6); letGo(m);
      },
    },
  ],
};

// A stray round finds Dez where he took cover, and he slides down against the container.
function hitDez(m, dez) { const { G } = m; dez.stop(); dez.face = SIT.yaw; dez.actor.play('sit'); if (dez.actor.group.visible) { G.fx.blood(V(dez.pos.x, dez.pos.y + 1, dez.pos.z), V(0, 0.2, -1), 0.7); G.audio.play('body', dez.pos, { gain: 0.6, delay: 0.3 }); } G.fx.mark('blood', V(SIT.x + 0.1, G.physics.floor(SIT.x, SIT.z, 0.5), SIT.z - 0.35), 0, 1, 0, 0.75); }

// Eli's friends in the lot: Dez first, then Tolly and the other three.
function crew(m, late) {
  const { G } = m; for (const t of G.npc.thugs) t.remove(); const o = { calm: true, passive: true, hp: 80 };
  const lot = band(m, [['pistol', 9.5, 22.2, { ...o, name: 'dez', role: 'dez' }], ['smg', 11.2, 21.8, { ...o, name: 'tolly', base: 'hips' }], ['pistol', 12.1, 15.2, { ...o, base: 'wait' }], ['shotgun', 8.2, 16.6, o], ['pistol', 7.9, 20.8, { ...o, base: 'talk' }]].slice(0, late ? 1 : 5), { anywhere: true });
  const face = [2.6, -2.4, 1.6, -1.2, 1.9]; lot.forEach((t, i) => { t.face = t.actor.yaw = face[i]; t.silentDrop = i === 0; }); const dez = lot[0]; dez.actor.setGun(null); dez.immortal = true; dez.onHurt = () => {}; m.lot = lot; return lot;
}

// ================================================================ chapter 4
const WAVES = [
  [['pistol', -9.6, 0.5], ['pistol', 3.2, 6.5], ['smg', 6.2, 14.5]],
  [['pistol', -34.4, 11.5], ['smg', -34.4, 17, true], ['pistol', -9.2, 28, true], ['shotgun', 4.2, 3.5]],
  [['smg', -34.4, 11], ['smg', 5.6, 17.4], ['shotgun', -9.6, -2], ['pistol', 2.5, 31, true], ['pistol', -28.5, 27.5, true]],
];
const BREAKS = [
  [['mags', 'Calvin?'], ['cal', 'Still here.']],
  ['buzz', 1, ['vinp', "It's a book, Cal. It's paper. Put it on the step and go to bed."], ['cal', 'Come and get it yourself.']],
];

const ch4 = {
  title: 'Static', flow: 'on',
  stages: [
    {
      at: 'stash', hour: 23.2, weather: 'storm', kit: { pistol: 45, smg: 96, shotgun: null },
      *run(m) {
        const { G } = m; town(m, false); G.sky.set('storm'); const mags = m.stand('mags', 'mags', 'wait'); m.title('Thursday, 23:12'); draw(m, 'smg'); G.audio.setMood('chase');
        const men = band(m, [['smg', 0.4, 13], ['pistol', -9, 14.6]], { hp: 80 }); m.countdown(C.raceTime, () => m.fail('Vin got to the diner first.', 'Too late'));
        yield* m.fight(men, { goal: (n) => (n === 2 ? 'Get to the diner before Vin does' : n ? 'One more. Keep moving' : '') }); m.goal('Get to Mags'); yield* m.use(mags, 'Talk to Mags', { r: 1.1 }); m.stopClock(); m.goal('');
      },
    },
    {
      at: { x: -15.5, z: 18.3, yaw: -Math.PI / 2 }, hour: 23.35, weather: 'storm', kit: { pistol: 60, smg: 128, shotgun: null },
      *run(m, again) {
        const { G } = m, P = G.player, A = P.arms; town(m, false); const mags = m.stand('mags', 'mags', 'wait');
        if (!again) {
          G.audio.setMood('tense');
          yield* m.talk(mags, [
            ['mags', "Where's Eli's friends?"], ['cal', '...', { front: 1.5, hold: 0.8 }], ['mags', 'Oh, Cal.', { front: 1.4, hold: 0.6 }], ['cal', "He's coming here, Mags. For the book."],
            ['mags', "It's in the flour bin. Been making pancakes round it for a week."], ['mags', "My Tunde's shotgun is under the counter. It kicks.", { front: 1.6 }], ['cal', "Get down behind the counter. Don't get up till I say your name.", { front: 1.5 }],
          ], { disarm: true });
        }
        m.goal("Take Tunde's shotgun from under the counter"); yield* m.use(COUNTER, 'Take the shotgun', { r: 0.8, range: 1.7 }); A.give('shotgun', 6, 18); A.select('shotgun'); G.audio.play('pump', null, { gain: 0.8 }); G.hud.toast('Halden 12. Press 3 to draw it'); m.goal(''); yield* m.wait(1);
        G.world.wantPower = 0; G.boost = C.darkBoost; G.audio.play('off', null, { gain: 1 }); G.audio.setMood(null); m.chat([1.5, ['mags', '...Calvin.'], ['cal', 'I know. Get down.']]); yield* m.wait(3.2);
        mags.path = [{ x: -18.9, z: 17.75 }]; mags.pi = 0; mags.pace = 1.5; mags.onArrive = () => { mags.actor.play('cower'); mags.face = Math.PI; mags.low = true; mags.onArrive = null; }; for (let t = 5; t > 0 && !mags.low; t -= m.dt) yield; if (!mags.low) { mags.stop(); mags.put(-18.9, 17.75, Math.PI); mags.onArrive && mags.onArrive(); }
        mags.immortal = false; mags.hp = mags.maxHp = C.magsHp; mags.onDeath = () => m.fail('You told her to stay down. She did.', 'Mags is gone'); mags.onHurt = () => { mags.actor.play('cower'); }; m.bossOf = () => ['Mags', mags.hp / C.magsHp]; G.audio.setMood('fight');
        for (let w = 0; w < WAVES.length; w++) {
          const men = band(m, WAVES[w].map(([gun, x, z, her]) => [gun, x, z, her ? { target: mags } : {}]), { hp: 78 });
          yield* m.fight(men, { goal: (n) => (n ? 'Keep them off Mags: ' + n + (n === 1 ? ' man' : ' men') + ' left' : 'Reload') });
          if (w === WAVES.length - 1) break; mags.hp = Math.min(C.magsHp, mags.hp + C.magsRest); G.pickups.drop('medkit', -20.8, 18.3, { heal: 45 }); G.pickups.drop('ammo', -16.2, 18.2, { gun: 'shotgun', n: 8 }); yield* m.wait(1.2); m.chat(BREAKS[w]); yield* m.wait(C.waveGap);
        }
        m.bossOf = null; G.hud.boss(null); mags.immortal = true; G.audio.setMood(null); m.goal(''); yield* m.wait(2.4); G.world.wantPower = 1; G.boost = 1; G.audio.play('on', null, { gain: 1 }); G.sky.set('rain'); yield* m.wait(1.2);
        m.goal('Say her name'); mags.onHurt = null; yield* m.use(mags, 'Say her name', { r: 1 }); m.goal('');
        yield* m.talk(mags, [['cal', 'Mags.', { front: 1.4, hold: 0.7 }], ['mags', 'Say it again.', { front: 1.5, hold: 0.5 }], ['cal', "Mags. It's me. They're gone."], () => { mags.low = false; }], { base: 'cower', headY: 0.95, still: true });
        mags.low = false; mags.actor.play('idle');
      },
    },
    {
      at: { x: -15.6, z: 17.9, yaw: 0.6 }, hour: 23.7, weather: 'rain', kit: { pistol: 45, smg: 96, shotgun: 12 },
      *run(m) {
        const { G } = m, P = G.player; town(m, false); const mags = m.stand('mags', { x: -17.0, z: 18.2, yaw: 1.4 }), cop = G.npc.bring('rourke', COP.x, COP.z, -1.8); G.audio.setMood('sad'); let book = null; draw(m, 'shotgun');
        // he comes to the front of the diner, and she walks out of the rain towards the gun
        hold(m); shot(m, [-9.7, 1.75, 14.6], [-14.6, 1.35, 17.6], 40, [-0.05, 0, 0.04]); if (!m.fresh) yield* m.walkTo(-15.6, 17.9, 1.7); m.send(cop, { x: -11.2, z: 16.2, yaw: -1.6 }, 1.5); yield* m.turnTo(Math.atan2(cop.pos.x - P.pos.x, cop.pos.z - P.pos.z)); P.aimPoint = V(cop.pos.x, 1.45, cop.pos.z);
        m.watch(() => { if (P.aimPoint) P.aimPoint.set(cop.pos.x, 1.45, cop.pos.z); }); yield* m.wait(1.5);
        yield* m.say('rourke', "Put it down, Mr Reyne. I counted twelve. I've only got the one notebook."); for (let t = 4; t > 0 && cop.path; t -= m.dt) yield; P.aimPoint = null; P.arms.hold = 0; P.arms.select(null); yield* m.wait(0.7); P.frozen = false;
        yield* m.talk(cop, [
          ['cal', 'You took your time.'], ['rourke', 'I took my orders. Then I stopped. I was on the line with him.', { front: 1.7 }], ['cal', 'What?', { front: 1.5 }],
          ['rourke', "Eli. The call didn't drop. I heard it. You want to know the last thing he said?"], ['cal', '...', { front: 1.3, hold: 0.9 }], ['rourke', "He said, 'Not on the car. It's my brother's car.'", { front: 1.5 }],
          function* () { G.camera.front(P.actor, -1, 1.15); yield* m.wait(2.6); book = G.pickups.story('ledger', -16.9, 1.23, 16.95, 0.4); shot(m, [-15.9, 1.72, 17.9], [-16.95, 1.2, 16.95], 30, [0.01, 0, 0.01]); G.audio.play('thud', mags.pos, { gain: 0.35 }); yield* m.wait(0.7); },
          ['mags', "Here. It's got flour on it.", { front: 1.6 }], ['rourke', 'This puts Sorrel away. Slowly. Lawyers. Two years, maybe three.'], ['rourke', "He's leaving at dawn. Black sedan. The tunnel opens at six."],
          ['rourke', "I have to be at a judge's door with this. I can't be in two places. I'm not asking you anything, Mr Reyne.", { front: 1.6 }], ['cal', "I know what you're not asking.", { front: 1.4, hold: 0.9 }],
        ], { cast: { mags, rourke: cop }, gap: 2.2 });
        if (book) G.pickups.hide(book);
      },
    },
  ],
};

// ================================================================ chapter 5
// the night between Thursday and Friday, seen from across the street
const NIGHT = { hour: 5.6, weather: 'cloudy', time: C.nightTime, view: [[-5.6, 1.4, 14.4], [-14.4, 2.3, 17.6], 46, [-0.03, 0.015, 0.01]], yaw: 1.94 };
// where Rourke comes from, where Vin's engine gives out, where the car ends up, and where the two of them stand
const COP = { x: -5, z: 17.6 }, LIMP = { x: -41.2, z: -19 }, CORNER = { x: -37.3, z: -31.2, yaw: 2.36 }, OUT = { x: -34.5, z: -29.9 }, STAND = { x: -33.5, z: -27.0 }, WALL = { x: -17.1, z: 10.5 };
// The way a dying engine goes: on round the block to the last corner, then over the kerb and into the hydrant.
const limp = (path, from) => {
  const out = [], n = path.length, dx = Math.sin(CORNER.yaw), dz = Math.cos(CORNER.yaw), add = (x, z, bend) => out.push({ x, z, bend });
  for (let c = 0, k = from; c < n; c++, k = (k + 1) % n) { const p = path[k]; add(p.x, p.z, p.bend); if (c > 6 && Math.hypot(p.x - LIMP.x, p.z - LIMP.z) < 0.8) break; }
  const turn = out.length, a = out[turn - 1], b = { x: a.x, z: a.z - 6 }, c = { x: CORNER.x - dx * 5, z: CORNER.z - dz * 5 }; for (let i = 1; i <= 14; i++) { const t = i / 14, u = 1 - t; add(u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * CORNER.x, u * u * u * a.z + 3 * u * u * t * b.z + 3 * u * t * t * c.z + t * t * t * CORNER.z, true); }
  for (let i = 1; i <= 16; i++) add(CORNER.x + dx * i, CORNER.z + dz * i, true); return { path: out, turn };
};
const seat = (m, car) => { const { G } = m, P = G.player; P.pos.copy(car.pos); P.entering = null; P.car = car; P.actor.group.visible = false; P.actor.setGun(null); G.cars.board(car, P); };
// Clear the road: a few oncoming cars stay, everything in Vin's lane goes, and nothing comes back during the chase. A car that can be seen drives on until it is out of sight.
const eyeOn = (m, p) => { const { G } = m, c = G.camera.cam, q = V(p.x, 0.9, p.z); if (q.distanceTo(c.position) > 130) return false; q.project(c); return q.z < 1 && Math.abs(q.x) < 1.2 && Math.abs(q.y) < 1.3 && G.physics.clear(c.position.x, c.position.y, c.position.z, p.x, 1.2, p.z); };
const thin = (m, most = 3) => {
  const sweep = () => { let kept = 0; for (const c of m.G.cars.list) if (c.role === 'traffic' && c.pos.x < 250) { c.keep = true; if (c.driver && c.driver.isPlayer) continue; if (c.ai && c.ai.lane === 'outer' && kept < most) { kept++; continue; } if (!m.fresh && eyeOn(m, c.pos)) continue; c.ai = null; c.driver = null; c.throttle = c.turn = 0; c.hand = false; c.vel.set(0, 0, 0); c.pos.set(300 + 9 * c.ids.paint, 0, 0); } };
  sweep(); let t = 0; m.watch((dt) => { t -= dt; if (t <= 0) { t = 0.35; sweep(); } });
};
// Steam from under a bonnet.
const steam = (m, v, every = 0.1) => { const { G } = m; let t = 0; m.watch((dt) => { t -= dt; if (t > 0) return; t = every; const r = G.rng, p = v.local(r.spread() * 0.45, 0.92, 1.35 + r.spread() * 0.25, V(0, 0, 0)); G.fx.smoke(p.x, p.y, p.z, v.vel.x * 0.3 + r.spread() * 0.15, 0.7 + r.next() * 0.4, v.vel.z * 0.3 + r.spread() * 0.15, 2.2, 0.28, 1.5, 0.62, 0.22); }); };
// The last metres run on rails, so the car leaves the road at the same place whatever happened before, and meets the hydrant.
function* runOff(m, v, road, eye) {
  const { G } = m, dx = Math.sin(CORNER.yaw), dz = Math.cos(CORNER.yaw), pts = road.path.slice(road.turn - 1, road.turn + 14); pts.push({ x: CORNER.x + dx * 0.35, z: CORNER.z + dz * 0.35 }); const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].z - pts[k - 1].z)); const total = len[len.length - 1];
  const spot = (s0) => { const s = Math.max(0, Math.min(total, s0)); let k = 1; while (k < pts.length - 1 && len[k] < s) k++; const u = (s - len[k - 1]) / (len[k] - len[k - 1] || 1); return [pts[k - 1].x + (pts[k].x - pts[k - 1].x) * u, pts[k - 1].z + (pts[k].z - pts[k - 1].z) * u]; }, way = (s) => { const a = spot(s - 0.8), b = spot(s + 0.8); return Math.atan2(b[0] - a[0], b[1] - a[1]); }, turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const a0 = way(0.8), from = Math.max(0, Math.min(total / 2, (v.pos.x - pts[0].x) * Math.sin(a0) + (v.pos.z - pts[0].z) * Math.cos(a0))), p0 = spot(from), ox = v.pos.x - p0[0], oz = v.pos.z - p0[1], oy = turn(v.yaw - way(from)), v0 = Math.max(7.6, Math.min(v.speed, C.limpCorner + 2)); let s = from, t = 0; v.ai = null; v.hand = false;
  while (s < total) { t += m.dt; const u = Math.min(1, t / 1.5), k = 1 - u * u * (3 - 2 * u), p = spot(s), a = way(s), sp = v0 + (7.4 - v0) * (s / total); v.pos.x = p[0] + ox * k; v.pos.z = p[1] + oz * k; v.yaw = turn(a + oy * k); v.yawRate = 0; v.vel.set(Math.sin(v.yaw) * sp, v.vel.y, Math.cos(v.yaw) * sp); v.throttle = 0.12; v.turn = Math.max(-1, Math.min(1, turn(way(s + 2.5) - a) * 2.2)); s += sp * m.dt; eye.set(v.pos.x, 0.8, v.pos.z); yield; }
  v.turn = v.throttle = 0; const h = G.world.loose.find((o) => o.kind === 'hydrant' && Math.hypot(o.pos.x - CORNER.x, o.pos.z - CORNER.z) < 5); if (h && !h.broken) G.world.knock(h, dx * 5 - dz * 1.5, 2.4, dz * 5 + dx * 1.5);
}

const wreckage = (m) => {
  const { G } = m, P = G.player, cars = G.cars, v = cars.vin, h = cars.hero; if (P.car) { const c = P.car; P.car = null; c.driver = null; P.actor.group.visible = true; } v.ai = null; v.driver = null; v.keep = true; v.god = true; v.isTarget = false; v.burn = 0; v.hp = v.maxHp * 0.3; cars.park(v, CORNER); if (!h.wreck) cars.park(h, { x: -40.6, z: -21.5, yaw: Math.PI });
  P.teleport({ ...STAND, yaw: -2.8 }); G.camera.reset(); G.camera.yaw = -2.8; const vin = m.stand('vin', { ...OUT, yaw: 0.4 }, 'cower'); vin.actor.lookAt = null; return vin;
};

// The way home after it is over. The sun comes up on the way, and Mags walks out to meet him.
function* home(m, warm) {
  const { G } = m, P = G.player, hero = G.cars.hero; let mags = G.npc.cast.mags; if (mags.gone || mags.dead) mags = m.stand('mags'); G.sky.set('clear'); G.sky.setHour(6.9, false); G.sky.rate = 0.9 / C.dawnTime; for (const c of G.cars.list) if (c.role === 'traffic') c.keep = false;
  G.audio.setMood(warm ? 'end' : 'sad'); m.goal(hero.wreck ? 'Go back to Mags' : 'Take the car home'); let told = !warm, met = false;
  m.watch(() => {
    if (!told && P.car && Math.abs(P.car.speed) > 6) { told = true; m.chat([0.8, ['cal', 'Right at the hotel.'], 0.5, ['cal', '...I know, kid. Your other right.']]); }
    if (!met && !P.car && far(P, WALL) < 18) { met = true; m.send(mags, { x: -15.6, z: 11.3, yaw: -2.7 }, 1.4); }
  });
  yield* m.reach(WALL, { r: 1.3, onFoot: true }); m.goal('');
}

// The last scene, in front of the mural.
function* coda(m, lines, words, epilogue) {
  const { G } = m, P = G.player, mags = G.npc.cast.mags; hold(m); P.aimPoint = null; P.arms.hold = 0; P.arms.select(null); G.audio.setMood('end'); shot(m, [-13.2, 1.35, 15.4], [-17.2, 1.9, 8.2], 42, [-0.05, 0.015, -0.06]);
  yield* m.walkTo(WALL.x, WALL.z); P.actor.lookAt = V(-17, 2.4, 8); yield* m.turnTo(Math.PI, 3); for (let t = 7; t > 0 && mags.path; t -= m.dt) yield; if (mags.path) { mags.stop(); mags.put(-15.6, 11.3, -2.7); mags.face = -2.7; } yield* m.wait(1.8);
  for (const [who, text, h2] of lines) { if (who === 'eli') { G.camera.free(V(-16.1, 1.5, 11.6), V(-17.05, 2.5, 8), 34, V(-0.01, 0.01, -0.05)); yield* m.say('cal', text, h2 || 0.6); continue; } const a = who === 'cal' ? P.actor : mags.actor, o = who === 'cal' ? mags.actor : P.actor; P.actor.lookAt = mags.pos.clone().setY(1.7); mags.actor.lookAt = P.pos.clone().setY(1.75); G.camera.over(a, o, who === 'cal'); a.play(text.length > 14 ? 'talk' : 'idle'); yield* m.say(who, text, h2); a.play('idle'); }
  P.actor.lookAt = V(-17, 2.4, 8); shot(m, [-14.4, 1.5, 14.2], [-17, 2.2, 8], 38, [0.05, 0.03, 0.12]); yield* m.wait(2.6); yield* m.fade(0); for (const w of words) yield* m.words(w, 2.2 + w.length * 0.035); m.epilogue = epilogue;
  shot(m, [6.5, 2.3, 41], [-3, 5.5, 4], 42, [-0.12, 0.02, -0.18]); m.fadeTo = 1; yield* m.wait(1.6);
}

const ch5 = {
  title: 'Ninth Block',
  stages: [
    {
      at: { x: -13.25, z: 17.0, yaw: 1.94 }, hour: 5.6, weather: 'cloudy', kit: { pistol: 60, smg: 160 },
      setup(m) { m.G.sky.wet = 1; thin(m); },
      *run(m, again) {
        const { G } = m, P = G.player, hero = G.cars.hero, seat5 = { x: -14.9, z: 17.4, yaw: 1.9 };
        if (!m.fresh) {
          const cop = G.npc.cast.rourke; if (!cop.gone) m.send(cop, { x: 4, z: 33 }, 1.6); if (hero.wreck || hero.burn > 0) G.cars.renew(hero, m.marks.car); thin(m); yield* lapse(m, NIGHT); cop.remove(); G.npc.refresh(); letGo(m);
        }
        town(m, false); hero.hp = hero.maxHp; G.audio.setMood('calm'); const mags = m.stand('mags', seat5);
        if (!again) {
          hold(m); m.title('Friday, 05:36'); P.arms.select(null); shot(m, [-9.7, 1.4, 17.3], [-14.4, 1.85, 14.6], 40, [-0.05, 0.01, 0.03]); for (let t = 4; t > 0 && mags.path; t -= m.dt) yield; yield* m.wait(1.2);
          yield* m.talk(mags, [['mags', "You didn't sleep."], ['cal', 'I slept for six years.', { hold: 0.5 }], ['mags', "Bring it back, Calvin. It's due a wash on Sunday.", { front: 1.6, hold: 0.6 }]]);
        }
        m.goal("Take Eli's car"); m.follow(hero); yield* m.until(() => P.car === hero); m.noMark(); m.goal('');
      },
    },
    {
      at: { x: 0, z: -4, yaw: Math.PI }, hour: 5.65, weather: 'cloudy', kit: { pistol: 60, smg: 160 },
      setup(m) { m.G.sky.wet = 1; m.G.cars.park(m.G.cars.hero, { x: -1.9, z: 0, yaw: Math.PI }); thin(m); },
      *run(m, again) {
        const { G } = m, P = G.player, hero = G.cars.hero, v = G.cars.vin, path = G.cars.paths.chase; hero.locked = false; if (P.car !== hero) seat(m, hero); G.audio.setMood('tense'); draw(m, 'smg');
        if (!again) {
          P.frozen = true; atCoupe(m, 38); G.npc.clearOut(-5, -24, 8); yield* m.wait(1.1); yield* m.say('cal', 'Come on, Eli. Call out the turns.', 0.6);
          shot(m, [-6.3, 1.2, -31.5], [-2.9, 0.95, -25], 40, [0.02, 0.02, -0.05]); yield* climbIn(m, G.npc.bring('vin', -5.4, -21.6, 0.3), v, 1); yield* m.wait(0.3);
        } else { G.npc.cast.vin.remove(); G.npc.refresh(); }
        thin(m); let i = 0; path.forEach((p, k) => { if (Math.hypot(p.x - 1, p.z + 41) < Math.hypot(path[i].x - 1, path[i].z + 41)) i = k; });
        v.keep = true; v.isTarget = true; v.bulletScale = C.vinBullets; v.crashScale = C.vinCrash; hero.bulletScale = C.heroBullets; v.driver = 'ai'; v.ai = { path, i, cruise: CARS.chaseSpeed, corner: C.vinCorner, wait: 0, chase: true }; G.audio.play('start', v.pos, { gain: 1 }); if (!again) { yield* m.wait(1.7); G.camera.release(); G.camera.yaw = hero.yaw; P.frozen = false; G.npc.keep = null; }
        const guard = { pos: v.pos, vel: v.vel, car: v, team: 'gang', isPlayer: false, name: 'guard' }, gun = V(0, 0, 0), dir = V(0, 0, 0), stop = v.maxHp * C.vinStop; let done = false, next = 5, left = 0, gap = 0, half = false; G.audio.setMood('chase');
        m.bossOf = () => (done ? null : ["Vin's sedan", Math.max(0, (v.hp - stop) / (v.maxHp - stop))]); m.follow(v); m.countdown(C.chaseTime, () => m.fail('Six o\'clock. The tunnel opened, and he was first in line.', 'He got away'));
        m.chat([3.2, 'buzz', 0.9, ['vinp', "That's the kid's car behind me. He kept it nice."], ['cal', 'Page forty, Vin.'], ['vinp', "You'd have done the same."], ['cal', 'I did six years not doing the same.']]);
        m.watch((dt) => {
          if (done) return; const d = far(P, v); if (v.hp <= stop) { done = true; v.god = true; v.burn = 0; v.hp = stop; return; }
          if (v.ai) v.ai.cruise = d > C.vinFar ? C.vinSlow : d < 13 ? CARS.chaseSpeed * 1.08 : CARS.chaseSpeed; if (!half && v.hp < v.maxHp * 0.58) { half = true; m.hush(); m.chat([['vinp', 'I paid for the flowers!'], ['cal', 'Flowers are in the book too. Tuesday. He died Wednesday.']]); }
          if (left > 0) { gap -= dt; if (gap <= 0) { gap = C.guardGap; left--; v.local(left % 2 ? 0.98 : -0.98, 1.12, -0.5, gun); dir.set(P.pos.x - gun.x, P.pos.y + 0.7 - gun.y, P.pos.z - gun.z).normalize(); G.shots.fire(guard, 'smg', gun.clone(), dir.clone(), gun.clone(), C.guardSpread, { scale: C.guardDamage }); G.fx.muzzle(gun.clone(), dir.clone(), false); G.audio.play('smg', gun, { gain: 0.75 }); } }
          else { next -= dt; if (next <= 0) { next = G.rng.span(C.guardEvery); if (d < C.guardRange && G.physics.clear(v.pos.x, 1.2, v.pos.z, P.pos.x, 1.2, P.pos.z)) left = C.guardShots; } }
        });
        const chase = 'Stop Vin: ram him or shoot his engine out'; m.goal(chase); let on = true; while (!done) { if (!!P.car !== on) { on = !!P.car; m.goal(on ? chase : 'Get back in a car, or stop him on foot'); } yield; }
        // the engine is finished but the car is still rolling: it limps on to the last corner
        m.stopClock(); m.bossOf = null; G.hud.boss(null); m.hush(); G.audio.play('bump', v.pos, { gain: 1.2 }); G.fx.sparks({ x: v.pos.x, y: 0.6, z: v.pos.z }, 0, 1, 0, 16, 7); G.audio.setMood('tense');
        const road = limp(path, v.ai ? v.ai.i : 0); v.driver = 'ai'; v.ai = { path: road.path, i: 0, cruise: C.limpSpeed, corner: C.limpCorner, wait: 0, chase: true }; m.follow(v); thin(m, 0); steam(m, v, 0.07); m.goal('His engine is going. Stay with him'); m.chat([0.7, ['vinp', 'No. No, no, no. Come on!']]);
        for (let t = C.limpTime; t > 0 && v.ai.i < road.turn; t -= m.dt) { v.ai.cruise = far(P, v) > 36 ? C.limpSpeed * 0.65 : C.limpSpeed; yield; }
        P.frozen = true; P.shield = 14; m.noMark(); m.goal(''); G.npc.clearOut(OUT.x, OUT.z, 8); shot(m, [-32.6, 1.0, -36.9], [v.pos.x, 0.8, v.pos.z], 44); const eye = G.camera.shot.to, dx = Math.sin(CORNER.yaw), dz = Math.cos(CORNER.yaw);
        if (v.ai.i < road.turn) { G.cars.park(v, { ...LIMP, yaw: Math.PI }); v.ai.i = road.turn; v.vel.set(0, 0, -C.limpCorner); }      // too far behind to have seen it
        yield* runOff(m, v, road, eye);
        v.ai = null; v.driver = null; v.vel.multiplyScalar(0.12); v.pitchV += 1.8; G.audio.play('crash', v.pos, { gain: 1.3 }); G.camera.shake(0.7); G.fx.sparks({ x: v.pos.x + dx * 2.3, y: 0.6, z: v.pos.z + dz * 2.3 }, -dx, 0.5, -dz, 18, 7); G.audio.setMood(null); yield* m.wait(1.7);
        const vin = yield* alight(m, 'vin', v, -1); m.send(vin, { ...OUT, yaw: 0.35 }, 1.05, 'cower'); for (let t = 5; t > 0 && vin.path; t -= m.dt) yield; yield* m.wait(0.7);
        letGo(m); m.goal('Go to him'); yield* m.reach(STAND, { r: 1.2, onFoot: true }); m.goal('');
      },
    },
    {
      at: { ...STAND, yaw: -2.8 }, hour: 5.95, weather: 'cloudy', kit: { pistol: 45 },
      *run(m) {
        const { G } = m, P = G.player, vin = m.fresh ? wreckage(m) : G.npc.cast.vin; thin(m, 0); steam(m, G.cars.vin); G.audio.setMood('sad'); const gun = P.arms.own.pistol.has ? 'pistol' : P.arms.own.smg.has ? 'smg' : 'shotgun'; hold(m, Math.atan2(vin.pos.x - P.pos.x, vin.pos.z - P.pos.z)); draw(m, gun); P.aimPoint = V(vin.pos.x, 1.4, vin.pos.z);
        shot(m, [-31.1, 0.75, -25.3], [-34.7, 1.15, -29.6], 42, [-0.05, 0.02, -0.03]); yield* m.wait(3); vin.actor.play('idle'); vin.face = Math.atan2(P.pos.x - vin.pos.x, P.pos.z - vin.pos.z); yield* m.wait(1.4); P.frozen = false;
        yield* m.talk(vin, [
          ['vin', '...Well. You always could drive.', { front: 1.9 }], ['vin', "Go on, then. I'd want it to be you."], ['cal', 'He was twenty-three.', { front: 1.7, hold: 0.5 }],
          ['vin', 'I told him to give me the book. I counted to three, Cal. Nobody ever makes me get to three.', { front: 1.7 }], ['vin', 'So count.', { front: 1.35, hold: 0.9 }],
        ], { armed: true, gap: 3.1 });
        P.aimPoint = V(vin.pos.x, 1.4, vin.pos.z); hold(m, Math.atan2(vin.pos.x - P.pos.x, vin.pos.z - P.pos.z)); vin.actor.lookAt = P.pos.clone().setY(1.7); G.camera.over(vin.actor, P.actor, false); const k = yield* m.choose('Count to three', 'Call Rourke');
        if (k === 0) {
          G.audio.setMood(null); G.camera.front(P.actor, 1, 1.35); yield* m.say('cal', 'One.', 0.9); G.camera.front(vin.actor, -1, 1.35); yield* m.say('cal', 'Two.', 1.1); G.fade = 0; m.fadeTo = 0; G.audio.play(gun, null, { gain: 1 }); vin.die(V(vin.pos.x - P.pos.x, 0, vin.pos.z - P.pos.z).normalize(), null); yield* m.wait(3);
          P.aimPoint = null; P.arms.hold = 0; G.camera.front(P.actor, -1, 1.7); m.fadeTo = 1; yield* m.wait(2.4); P.arms.select(null); yield* m.wait(1.2); letGo(m); yield* home(m, false);
          yield* coda(m, [['mags', 'Is it done?'], ['cal', "It's done."], ['mags', 'You hungry?'], ['cal', 'No.', 0.5], ['mags', 'No. Vin used to say that too. After.', 1], ['eli', 'Full tank. Always.', 1.4]], ['Detective Rourke filed the ledger.', 'The man it named never stood trial.', 'Cal Reyne left before the plates were cold.'], 'The man it named never stood trial. Cal Reyne left before the plates were cold.'); m.ending = 'A';
        } else {
          P.aimPoint = null; P.arms.hold = 0; P.arms.select(null); yield* m.wait(0.6); P.actor.play('phone'); G.camera.front(P.actor, 1, 1.6); yield* m.wait(0.8); yield* m.say('cal', "He's at the corner. He's not going anywhere."); P.actor.play('phone'); G.camera.front(vin.actor, -1, 1.7); yield* m.say('rourkec', 'You could have.', 0.5);
          G.camera.front(P.actor, -1, 1.3); yield* m.say('cal', 'He washed that car every Sunday.', 0.3); P.actor.play('phone'); yield* m.say('rourkec', "I don't follow.", 0.3); G.camera.front(P.actor, 1, 1.2); yield* m.say('cal', "You don't do that for somebody you think isn't coming back.", 1.2); P.actor.play('idle'); vin.actor.play('kneel'); G.audio.play('siren', { x: -70, y: 2, z: -60 }, { gain: 0.8 }); shot(m, [-30.6, 1.5, -24.6], [-34.6, 0.9, -29.4], 40, [-0.04, 0.01, -0.02]); yield* m.wait(2.6); letGo(m); yield* home(m, true);
          yield* coda(m, [['mags', "I set two plates. You're late."], ['cal', 'One day.', 0.5], ['mags', "One day's nothing. Sit.", 0.9], ['eli', 'Full tank. Always.', 1.4]], ['Vincent Sorrel was convicted on forty-one counts.', 'It took two years and seven months. Cal was there every day.', 'On Sundays he washed the car.'], 'It took two years and seven months. Cal was there every day. On Sundays he washed the car.'); m.ending = 'B';
        }
      },
    },
  ],
};

export const CHAPTERS = [ch1, ch2, ch3, ch4, ch5];

// ================================================================ between chapters
const START = [null,
  { at: 'range', goal: 'When you are ready: the yard behind the garage', lapse: { hour: 18.5, weather: 'cloudy', time: 11, view: [[13.7, 1.0, 13.6], [8.6, 2.0, 13.0], 44, [-0.02, 0.012, -0.03]], yaw: Math.PI / 2, first: (m) => m.setBottles() } },
  { at: { x: 26.4, z: 13.6 }, goal: 'When it rains: the locker behind the garage', lapse: { hour: 22.5, weather: 'rain', time: 14, view: [[30.3, 1.2, 14.9], [25.0, 1.75, 13.9], 46, [-0.02, 0.012, -0.02]], yaw: -2.2 } },
  { at: 'stash', goal: 'The lot' }, { at: 'spawn', goal: 'The coupe' }];
const CHATTER = {
  mags: { 1: [[['mags', 'You eaten? You look like a coat with nobody in it.']], [['mags', 'He talked about you like you were coming back Tuesday. Every single week.']], [['mags', 'Vin was in here the night it happened. Paid cash. Never looked at me once.']]],
    2: [[['mags', "There's rain coming. My knee says so, and my knee doesn't lie."], ['cal', 'Everybody else does.']], [['mags', 'That phone rang twice yesterday. Nobody has rung that phone in ten years.']], [['mags', 'He borrowed my big thermos. Eli. If you see it, I want it back.']]],
    5: [[['mags', "Plate's on the counter. Don't you dare wash it."]], [['mags', 'The thermos is on the shelf. With the good cups.']], [['mags', 'Go on. Drive it round the block. He would want to hear it run.']]] },
  vin: { 1: [[['vin', 'Toolbox. Bottles. Go on, before the light goes.']], [['vin', 'If you want to stand about, stand about somewhere cheaper.'], ['cal', 'You used to be funnier.']]], 2: [[['vin', 'When it rains, Cal. Not before.']], [['vin', 'Sleep in the car if you have to. You always liked that car.']]] },
  mural: [[['cal', 'They got your nose wrong, kid.']], [['cal', "You'd have hated the colours."]], [['cal', 'Full tank. I checked.']]],
};

export const ROAM = {
  *run(m, next) {
    const { G } = m, P = G.player, n = m.nextUp, go = next && START[n]; town(m, n < 3); G.audio.setMood(null); const turn = {}, spots = [], line = (key, list) => { const k = turn[key] || 0; turn[key] = k + 1; m.chat(list[k % list.length]); };
    if (go) { spots.push({ at: m.at(go.at), text: 'Start "' + next.title + '"', go: true }); m.goal(go.goal); }
    if (CHATTER.mags[n]) spots.push({ at: G.npc.cast.mags, text: 'Talk to Mags', say: () => line('mags', CHATTER.mags[n]) }); if (n < 3 && CHATTER.vin[n]) spots.push({ at: G.npc.cast.vin, text: 'Talk to Vin', say: () => line('vin', CHATTER.vin[n]) });
    spots.push({ at: { x: -17, z: 9.4 }, text: 'Look at the mural', say: () => line('mural', CHATTER.mural) });
    const due = go ? next.stages[0].hour : null;
    for (;;) {
      if (due !== null && G.sky.running) { const left = (due - G.sky.hour + 24) % 24; if (left < 0.05 || left > 14) G.sky.running = false; }      // the evening waits for you
      if (go && !m.mark) m.point(go.at); let best = null, bd = 2.2; for (const s of spots) { const d = far(P, s.at); if (d < bd) { bd = d; best = s; } } m.useAt = best && !m.talking ? { at: best.at.pos || best.at, text: best.text, r: 2.2 } : null;
      if (m.useAt && m.used()) { if (best.go) { m.useAt = null; m.noMark(); m.goal(''); if (go.lapse) { if (go.lapse.first) go.lapse.first(m); yield* lapse(m, go.lapse); letGo(m); } m.begin(n, P.arms.snapshot(), true); return; } best.say(); }
      yield;
    }
  },
};

