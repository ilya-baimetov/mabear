import { createReplayWorkerCore, type WorkerInMessage } from './replayWorkerCore';

const core = createReplayWorkerCore((msg) => {
  (self as unknown as { postMessage(m: unknown): void }).postMessage(msg);
});

self.addEventListener('message', (e: MessageEvent<WorkerInMessage>) => {
  void core.handleMessage(e.data);
});
