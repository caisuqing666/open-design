import { ClientApp } from '../client-app';

// The whole product is a client-driven SPA: project IDs and file paths are
// unbounded user input, so we route every non-root URL through this catch-all
// and let the existing client router (src/router.ts, which reads
// window.location at runtime) decide what to render.
export default function Page() {
  return <ClientApp />;
}
