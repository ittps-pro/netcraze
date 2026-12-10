import { FetchTransport, RciManager, SessionManager } from '@rci-tools/core';

export {
  FetchTransport,
  RciManager,
  SessionManager,
  type RciQuery,
  type RciTask,
} from '@rci-tools/core';

export interface CreateRciClientOptions {
  /** Router origin, for example http://192.168.1.1 */
  host: string;
}

export function createRciClient({ host }: CreateRciClientOptions) {
  const transport = new FetchTransport();
  const session = new SessionManager(host, transport);
  const manager = new RciManager(host, transport);

  return {
    transport,
    session,
    manager,
    destroy(): void {
      manager.destroy();
    },
  };
}
