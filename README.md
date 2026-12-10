# @ittps/netcraze

TypeScript SDK for NetCraze/Keenetic routers. Combines SSH-based CLI access with the RCI HTTP API.

## Install

```bash
pnpm add @ittps/netcraze
```

The package uses `@rci-tools/core` as a regular pnpm dependency. No Git submodule or local source checkout is required.

## SSH CLI

```ts
import { createClient } from '@ittps/netcraze';

const client = createClient({
  host: '192.168.1.1',
  username: 'admin',
  password: process.env.ROUTER_PASSWORD!,
});

const version = await client.show.version();
console.log(version);

await client.disconnect();
```

## RCI API

The RCI layer exports the upstream `@rci-tools/core` primitives and a small factory that shares one HTTP transport between authentication and RCI requests.

```ts
import { firstValueFrom } from 'rxjs';
import { createRciClient } from '@ittps/netcraze';

const rci = createRciClient({ host: 'http://192.168.1.1' });

const authenticated = await firstValueFrom(
  rci.session.login('admin', process.env.ROUTER_PASSWORD!)
);

if (!authenticated) {
  throw new Error('Router authentication failed');
}

const version = await firstValueFrom(
  rci.manager.queue({ path: 'show.version' })
);

console.log(version);
rci.destroy();
```

You can also import the upstream API types/classes directly:

```ts
import {
  FetchTransport,
  RciManager,
  SessionManager,
  type RciQuery,
  type RciTask,
} from '@ittps/netcraze';
```

## API

- `createClient(options, execOptions?)` — SSH CLI client.
- `createRciClient({ host })` — creates a shared `FetchTransport`, `SessionManager`, and `RciManager`.
- `FetchTransport`, `SessionManager`, `RciManager`, `RciQuery`, `RciTask` — re-exported from `@rci-tools/core`.

The RCI API returns RxJS Observables. Use `firstValueFrom` from `rxjs` when Promise-based control flow is preferred.

## Development

```bash
pnpm install
pnpm build
pnpm test:run
```

Node.js 22 or newer is required.
