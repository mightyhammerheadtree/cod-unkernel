// The local harness entry (test.html + serve.mjs): mount Cod into this page
// the way the CodeHS tab mounts it — minus CodeHS. No spinup, no session:
// Cod's app reads neither (its shells spawn through the SDK, its gex machine
// through the gex runtime), so a null session stands in.

import { mount } from '../cod/app';
import type { SpawnSession } from '../cod/spawn';

mount('local', window, null as unknown as SpawnSession);