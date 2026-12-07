# Scoring a playable presentation

Use the installed **music** skill for ElevenLabs instrumental score and the **sound-effects** skill for physical events or looping ambience. Discover them by name in the active host. If a host exposes equivalent audio-generation tools, use their advertised input schema. Generate at authoring time and ship the resulting files with the deck. Credentials and generation calls belong in the authoring environment.

## Design cues around actions

Record the scene, trigger, sound source, playback behavior, exit behavior, and silent visual equivalent. Keep each physical effect on its own track. A presenter may hold a beat indefinitely, skip ahead immediately, or go backward.

| Cue in a lever study | Music or effect | Playback |
| --- | --- | --- |
| First wide view of the mechanism | Spare felt piano and bowed bass, no voice, room for the speaker | Start at the user's sound-on gesture. Let the phrase resolve and hold silence. |
| Weight tips past balance | A single short brass-on-steel clink, close and dry | Fire once on crossing the threshold. Re-arm after leaving it. Keep the change of angle visible. |
| Room tone, if the quiet needs texture | A low workshop room ambience with an unobtrusive seam | Loop only while the scene is active. Fade it on exit. |

Give **music** a duration, instrumentation, emotional movement and space for speech. If the piece needs timed internal sections, use a composition plan supported by the selected model. For an elastic talk, create separate entrances, beds and release cues. Use **sound-effects** for material, force, microphone distance, onset and decay. Choose one-shot or loop intentionally. Inspect the current skill and API for supported models, durations and formats. [ElevenLabs Music](https://elevenlabs.io/docs/api-reference/music/compose) · [ElevenLabs Sound Effects](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert)

If auditioning is requested, deliver short playable options and integrate the chosen take. Trim leading silence when it would detach the impact from its animation. Use a quiet bed under speech and leave major reveals enough headroom for their transient. Keep originals or generation metadata in the editable project.

Expose Sound on/off. Keep the first page silent until the user enables it. Cancel scheduled sounds, fade active loops and reset event latches on seek, rewind and replay. Derive audio conditions from the same state as the visible action. A seek straight to a settled frame should not replay every sound that precedes it. Test muted, enabled, replay, direct jumps and repeated input. Embed compact audio in a single-file edition or use relative assets in a site. When generated audio is unavailable, an authored Web Audio cue or silence can carry the same timing; label the actual source in the handoff.
