import { afterEach, describe, expect, it } from 'vitest';
import { textStory } from '../../scripts/interactive-objects-fixtures';
import { beat, story, trialStories } from '../../scripts/rapier-trial-fixtures';
import { initialWorldState } from '../../src/compiler/worldState';
import { createAudioEngine, getAudioDebug } from '../../src/engine/audio';
import { evaluate } from '../../src/engine/player/evaluate';
import { ACTOR_BLOCKER_GROUP, ACTOR_CAPSULE, MASHA_RADIUS } from '../../src/engine/physics/propProfiles';
import { createRapierReplay, type RapierReplay } from '../../src/engine/physics/rapierReplay';
import { needsRapierPhysics, rootReason } from '../../src/engine/physics/replaySchedule';
import { createReplayWorkerCore, type WorkerOutMessage } from '../../src/engine/physics/replayWorkerCore';
import { houseWorld } from '../../src/shared/houseLayout';
import type { Timeline } from '../../src/shared/schema';

const stories = trialStories();
const active: RapierReplay[] = [];
afterEach(() => {
  active.splice(0).forEach((r) => r.dispose());
});

async function makeReplay(tl: Timeline, release: [number, number, number] = [2, 0.9, 3]) {
  const r = await createRapierReplay({ sampleBall: () => ({ pos: release, rotation: [0, 0, 0, 1] }) });
  r.setTimeline(tl);
  active.push(r);
  return r;
}

describe('Track 2: Collision foley, house colliders, actor avoidance & Rapier worker', () => {
  it('emits surface-aware, velocity-scaled, debounced collision foley cues', async () => {
    const highDrop = await makeReplay(stories.drop, [2, 1.35, 3]);
    highDrop.evaluate(stories.drop, stories.drop.duration);
    const highCues = highDrop.collisionCues();
    expect(highCues.length).toBeGreaterThan(0);
    expect(highCues.some((c) => c.id === 'prop_impact' && c.surface === 'wood')).toBe(true);
    for (const c of highCues) {
      expect(c.gain).toBeGreaterThanOrEqual(0.12);
      expect(c.gain).toBeLessThanOrEqual(1.0);
    }
    for (let i = 1; i < highCues.length; i++) {
      expect(highCues[i].start - highCues[i - 1].start).toBeGreaterThanOrEqual(0.074);
    }

    const lowDrop = await makeReplay(stories.drop, [2, 0.58, 3]);
    lowDrop.evaluate(stories.drop, stories.drop.duration);
    const lowCues = lowDrop.collisionCues();
    const maxHigh = Math.max(...highCues.map((c) => c.gain));
    const maxLow = lowCues.length ? Math.max(...lowCues.map((c) => c.gain)) : 0;
    expect(maxHigh).toBeGreaterThan(maxLow);

    const waterThrowTl = textStory(['Masha takes the ball.', 'Masha walks to the pond.', 'Masha throws the ball to the pond.']);
    const throwClip = waterThrowTl.segments.flatMap((s) => s.segment.actorClips.masha).find((c) => c.verb === 'throw')!;
    throwClip.params.lookAt = [-8, 0, 10];
    const wr = await createRapierReplay();
    wr.setTimeline(waterThrowTl);
    active.push(wr);
    wr.evaluate(waterThrowTl, waterThrowTl.duration);
    expect(wr.collisionCues().some((c) => c.id === 'splash_small' && c.surface === 'water')).toBe(true);
  });

  it('wires extra collision foley into AudioEngine without double-counting updates', async () => {
    const r = await makeReplay(stories.drop, [2, 1.25, 3]);
    r.evaluate(stories.drop, stories.drop.duration);
    const cues = r.collisionCues();
    expect(cues.length).toBeGreaterThan(0);

    const audio = createAudioEngine({ noContext: true, lookahead: 10, tickMs: 20 });
    audio.setExtraFoley?.(cues);
    audio.play(stories.drop, 0, 'en');
    await new Promise((res) => setTimeout(res, 60));
    const countAfterFirst = getAudioDebug()!.scheduled.foley;
    expect(countAfterFirst).toBeGreaterThanOrEqual(cues.length);

    audio.setExtraFoley?.(cues);
    await new Promise((res) => setTimeout(res, 40));
    expect(getAudioDebug()!.scheduled.foley).toBe(countAfterFirst);
    audio.dispose();
  });

  it('activates flat house interior root physics and collides with interior furniture/walls', async () => {
    const ws = initialWorldState();
    const startPos = houseWorld([1.5, 0.8]);
    ws.actors.masha.pos = [...startPos];
    ws.actors.masha.mark = 'house_living';

    const interiorWalk = story(
      [beat('walk_to', { target: 'house_kitchen' })],
      ws,
    );
    // Walk from the open house living floor into the bookcase/chair interior collider inside HOUSE_FOOTPRINT
    const wallWalk = structuredClone(interiorWalk);
    const dest = houseWorld([1.6, -2.65]);
    wallWalk.segments[0].segment.actorClips.masha = [
      {
        start: 0,
        dur: 3,
        verb: 'walk_to',
        emotion: 'neutral',
        params: {
          from: [...startPos],
          to: dest,
          path: [startPos, dest],
          facing: Math.PI,
          posture: 'stand',
        },
      },
    ];
    wallWalk.duration = 3;
    wallWalk.segments[0].segment.duration = 3;

    expect(rootReason(wallWalk)).toBeNull();
    expect(needsRapierPhysics(wallWalk)).toBe(true);
    const r = await makeReplay(wallWalk);
    const f = r.evaluate(wallWalk, 3);
    expect(f.actors.masha.physicsRoot).toBe(true);
    // Blocked by the five-bay bookcase / north wall before reaching local z = -2.65
    expect(f.actors.masha.pos[2]).toBeGreaterThan(dest[1] + 0.15);
  });

  it('deflects Masha around a standing actor while keeping ACTOR_BLOCKER_GROUP unchanged', async () => {
    expect(ACTOR_BLOCKER_GROUP).toBe((8 << 16) | 4);
    const ws = initialWorldState();
    ws.actors.masha.pos = [0, 0];
    ws.actors.masha.mark = 'clearing';
    ws.actors.bear.pos = [0, 2.0];
    ws.actors.bear.mark = 'clearing';

    const tl = story([beat('walk_to', { target: 'table' })], ws);
    tl.segments[0].segment.cast = ['masha', 'bear'];
    tl.segments[0].segment.actorClips.masha = [
      {
        start: 0,
        dur: 3,
        verb: 'walk_to',
        emotion: 'neutral',
        params: { from: [0, 0], to: [0, 4.0], path: [[0, 0], [0, 4.0]], facing: 0, posture: 'stand' },
      },
    ];
    tl.duration = 3;
    tl.segments[0].segment.duration = 3;

    const r = await makeReplay(tl);
    let minDist = Infinity;
    let lateralDeflection = 0;
    for (let t = 0; t <= 3; t += 0.05) {
      const f = r.evaluate(tl, t);
      const d = Math.hypot(f.actors.masha.pos[0] - f.actors.bear.pos[0], f.actors.masha.pos[2] - f.actors.bear.pos[2]);
      minDist = Math.min(minDist, d);
      lateralDeflection = Math.max(lateralDeflection, Math.abs(f.actors.masha.pos[0]));
    }
    expect(minDist).toBeGreaterThanOrEqual(MASHA_RADIUS + ACTOR_CAPSULE.bear.radius - 0.04);
    expect(lateralDeflection).toBeGreaterThan(0.15);
    expect(evaluate(tl, 3).actors.bear.pos).toEqual([0, 0, 2.0]);
  });

  it('handles worker jobId cancellation, active advance fast-forward, cues, and continuity handoff', async () => {
    const msgs: WorkerOutMessage[] = [];
    const core = createReplayWorkerCore((m) => msgs.push(m));

    // Job 1 canceled quickly before completion by Job 2
    void core.handleMessage({
      type: 'prepare',
      jobId: 1,
      timeline: stories.drop,
      preSampledReleases: [{ t: 2, actor: 'masha', prop: 'ball', transform: { pos: [2, 1.1, 3], rotation: [0, 0, 0, 1] } }],
      background: true,
    });
    await core.handleMessage({
      type: 'prepare',
      jobId: 2,
      timeline: stories.drop,
      preSampledReleases: [{ t: 2, actor: 'masha', prop: 'ball', transform: { pos: [2, 1.1, 3], rotation: [0, 0, 0, 1] } }],
      background: true,
    });

    // Advance active job frontier immediately to t = 2.8
    await core.handleMessage({ type: 'advance', jobId: 2, targetT: 2.8 });
    const job2Msgs = msgs.filter((m) => m.jobId === 2 && m.type === 'snapshot');
    expect(job2Msgs.length).toBeGreaterThan(0);
    const frontier = Math.max(...job2Msgs.flatMap((m) => (m.type === 'snapshot' ? m.samples.map((s) => s.t) : [0])));
    expect(frontier).toBeGreaterThanOrEqual(2.79);

    // Wait for completion & collision cues
    for (let i = 0; i < 60; i++) {
      const done = msgs.some((m) => m.jobId === 2 && m.type === 'snapshot' && m.complete);
      if (done) break;
      await new Promise((res) => setTimeout(res, 25));
    }
    const job1AfterCancel = msgs.some((m) => m.jobId === 1);
    expect(job1AfterCancel).toBe(false);
    const finalMsg = msgs.filter((m) => m.jobId === 2 && m.type === 'snapshot').at(-1);
    expect(finalMsg?.type).toBe('snapshot');
    if (finalMsg?.type === 'snapshot') {
      expect(finalMsg.complete).toBe(true);
      expect(finalMsg.collisionCues.length).toBeGreaterThan(0);
    }

    // Continuity job (ball drop/nudge chain) emits continuity + adjustedSegments atomically
    msgs.length = 0;
    const contTl = stories.regression.duration > 0 ? textStory(['Masha puts the ball on the bench.', 'Masha nudges the ball off the bench.', 'Masha takes the ball.']) : stories.drop;
    await core.handleMessage({
      type: 'prepare',
      jobId: 3,
      timeline: contTl,
      preSampledReleases: [],
      background: true,
    });
    const contMsg = msgs.find((m) => m.jobId === 3 && m.type === 'snapshot');
    expect(contMsg?.type).toBe('snapshot');
    if (contMsg?.type === 'snapshot') {
      expect(contMsg.complete).toBe(true);
    }
    await core.handleMessage({ type: 'dispose' });
    expect(core.isActiveJob(3)).toBe(false);
  });
});
