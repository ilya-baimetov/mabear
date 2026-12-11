import type { Quat, FrameState } from '../api';
import type { StageHandleEx } from '../stage';
import { liftActorFrame } from '../stage/stageContacts';
import { walkHeightAt } from '../../shared/yardLayout';
import type { ActorId, PropId, Vec3 } from '../../shared/schema';
import { createRapierReplay, type PropTransform, type RapierReplay } from './rapierReplay';
import { WorkerRapierReplay } from './workerReplay';

/**
 * Sample the exact rig/socket/prop transform used by the stage for any actor and prop.
 * Only one pose application per release; no GPU render, wall clock, or per-frame feedback.
 */
export async function createStageReplay(stage: StageHandleEx): Promise<RapierReplay | WorkerRapierReplay> {
  const sampleProp = (frame: FrameState, actor: ActorId, prop: PropId): PropTransform | undefined => {
    const a = frame.actors[actor];
    const rig = stage.rigs[actor];
    if (!a || !rig) return undefined;
    const lift = a.physicsRoot ? 0 : walkHeightAt(a.pos[0], a.pos[2]);
    rig.apply(liftActorFrame(a, lift));
    if (lift !== 0) rig.root.position.y += lift;
    rig.root.updateMatrixWorld(true);
    const cur = frame.props[prop];
    const props =
      cur?.attachedTo === actor && cur.visible
        ? frame.props
        : { ...frame.props, [prop]: { visible: true, attachedTo: actor, pos: a.pos } };
    stage.props.apply(props, { [actor]: rig.handSocket }, { [actor]: a.yaw }, frame.actors);
    const obj = stage.props.objects[prop];
    return { pos: obj.position.toArray() as Vec3, rotation: obj.quaternion.toArray() as Quat };
  };

  const options = {
    background: true,
    sampleProp,
    sampleBall: (frame: FrameState) => sampleProp(frame, 'masha', 'ball'),
  };
  if (typeof Worker !== 'undefined') {
    return new WorkerRapierReplay(options);
  }
  return createRapierReplay(options);
}
