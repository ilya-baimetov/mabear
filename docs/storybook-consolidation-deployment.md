# Storybook sign-in consolidation

Deployed December 8, 2026 to [Mabear Storybook](https://mabear-storybook.ilya-baimetov.workers.dev/).

| Release | Value |
|---|---|
| Source commit | `4fa3eaf2c03563cadbbb779e6e8079b0a9daf235` |
| Cloudflare version | `96e8d6a8-f4a5-4a04-a87f-24500a58e6ce` |
| Traffic | 100% |
| Speech namespace | `dbca79678d4b42b5a7fcc8e022889ce9` |

- Type checking, 898 unit tests, the production build, and Wrangler's deploy dry run passed. Three local browser tests passed for sign-in and rendering, authoring a moment, and voice audition.
- Production sign-in and sign-out passed after deployment and again after removing the original Worker. Chrome reopened the same saved story. The live director returned six beats, and two cached MP3s matched their pre-deployment SHA-256 hashes without submitting new speech jobs.
- The production Worker now handles authentication directly. The demo password stayed the same. The new signing key expires sessions issued before the cutover.
- Cloudflare showed zero inbound references to the original Worker. Its base URL and all 33 known version URLs returned HTTP 404 after routing was disabled. The original Worker and its project tag were then deleted. The base URL and former active version URL still returned 404 afterward.
- Cloudflare now retains only the active Storybook deployment. The cleanup deleted 23 older versions and their deployment records and disabled Version URLs. All 24 version-specific URLs returned 404. Earlier source releases depend on the retired Worker and need the self-contained sign-in changes if used for a future deployment.
