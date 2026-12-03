# Distro images

Runtime images for the unkernel machine Cod boots in the browser. They are
not built here: they are unkernel's released distro images, vendored so Cod
can fetch them from origins that work when [unkernel.dev](https://unkernel.dev)
(and its release mirror, which only answers origins it knows) is unreachable.

## `alpine.erofs`

Alpine Linux 3.24.4 (aarch64, musl), unkernel's released image:

| | |
| --- | --- |
| Size | 4,046,848 bytes |
| SHA-256 | `2b4d5ce3a4eaec57d772bce26d15647b1fd9fd48d52eeb2563b3a1bd66735115` |
| Image id (`/usr/lib/kw-image`) | `alpine-3.24.4-93ad57964db113e1` |
| Distro name (`/usr/lib/kw-distro`) | `alpine` |

Provenance: the `alpine.erofs` asset of unkernel release
`v0.2.0-261127-3b71fa5`, byte for byte, as republished by the npm package
[`@ai-ecoverse/slicc-alpine`](https://www.npmjs.com/package/@ai-ecoverse/slicc-alpine)
(version `0.2.0-261127-3b71fa5-1`, whose recorded sha256 matches). The image
is unchanged in later unkernel releases: the `guest/distro/alpine` recipe is
identical between `v0.2.0-261127-3b71fa5` and `v0.3.0-261202-b033dc7` (the
release Cod's SDK is pinned to), and the release asset is the same size. It
was verified to boot on the pinned kernel (`Linux unkernel 7.3.4+`, aarch64)
by running the SDK's Node entry under a JSPI-capable runtime.

Cod verifies the sha256 of whatever it downloads (from any of its sources)
before booting, so a mismatched or truncated image is refused and the next
source is tried; if none works, Cod boots the kernel's built-in base shell
(busybox, no download) instead and says so.

Licences: the image contains Alpine Linux packages under their own licences
(GPL, MIT, BSD, …); see unkernel's
[THIRD-PARTY.md](https://github.com/pithings/unkernel/blob/main/THIRD-PARTY.md)
and the image's own package database. The image itself is a redistribution
of those packages, unmodified, as published by the unkernel project.

## Updating

To move to a newer unkernel release:

1. Bump `UNKERNEL_VERSION` in `src/cod/unkernel.ts` (npm + jsDelivr URLs).
2. Download the new release's `alpine.erofs` (GitHub release asset) and check
   its sha256 against the release's `distros.json`.
3. Replace this file and the hash above and in `src/cod/unkernel.ts`
   (`ALPINE_IMAGE_SHA256`), and update `DISTRO_PIN` there to the new commit
   if the file moved (the raw/jsDelivr fallbacks serve that pinned commit).