# NABABI — Hikvision Local Bridge (API-free) foundation

## Goal

Prepare a safe, on-site test path for the existing Hikvision NVR without Hik-Connect OpenAPI credentials. The first test will run from an already available Windows laptop on the restaurant LAN. No permanent Mini PC is assumed.

## Known installation details (owner-provided)

- NVR: Hikvision DS-7604NXI-K1(D)
- NVR LAN address: 192.168.1.31
- RTSP port shown in NVR settings: 554
- NVR channels: four; camera IPs reported online in the NVR:
  - 192.168.1.5
  - 192.168.1.2
  - 192.168.1.4
  - 192.168.1.6
- Floor plan: Main Room T1–T6; Small Room T7–T9
- Physical view/room assignment for each camera has not yet been confirmed.

## Stage gates

1. **Repository foundation (this change):** record four generic camera channels, add explicit connection-state metadata, and show the NVR/bridge test status in Admin → AI Monitoring. No live stream is claimed.
2. **On-site LAN test:** when the Windows laptop is available at the restaurant, verify TCP reachability to the NVR RTSP service and confirm channel numbering. Do not change NVR IP allocation or router settings during this test.
3. **Local bridge implementation:** build and run a supervised local service that reads the NVR streams on the LAN and sends only authenticated, minimal status/event metadata to the website. A secure, outbound-only relay design must be selected and reviewed before remote access is enabled.
4. **Browser live view:** only after the relay and authorization design is tested, add a browser-compatible stream delivery path. RTSP itself is not directly playable by ordinary browsers.
5. **AI/table analytics:** only after each camera view is mapped to a room/table and detection quality is tested. Until then, table occupancy stays unreported rather than guessed.

## Security requirements

- Never place NVR usernames/passwords, RTSP URLs containing credentials, API secrets, or reusable tokens in frontend code, Git, Supabase rows, logs, screenshots, or chat.
- Do not enable router port forwarding, UPnP port mapping, DMZ, or expose the NVR to the public internet.
- Keep the bridge bound to the local machine/LAN during initial tests; require an authenticated outbound relay for any later remote dashboard access.
- Do not upload continuous video/audio to Supabase. Store only minimal event metadata if required.
- Do not implement face recognition. Staff-related monitoring must be transparent, proportionate, access-controlled, and reviewed for applicable Italian/EU privacy requirements before activation.
- The Admin UI must not show a camera as `ready` until an end-to-end stream test succeeds.

## Connection states

- `not_configured`: no bridge test completed.
- `bridge_unavailable`: the local bridge is not running/reachable.
- `nvr_unreachable`: bridge is running but cannot reach the NVR service.
- `stream_unavailable`: NVR is reachable but a requested channel cannot be opened.
- `ready`: authorized channel test and browser delivery both succeeded.
- `degraded`: a previously tested connection is currently unhealthy.

## Database

Apply `supabase/migrations/202612160001_hikvision_local_bridge_foundation.sql` in the Supabase SQL Editor. It adds channel number and connection-state metadata to `cctv_cameras`, while preserving existing camera keys and event references. It intentionally does not store video, audio, credentials, or snapshots.

## Current limitation

This change does not install or run the bridge, does not verify the NVR connection, and does not enable live video or automatic AI detection. The Windows laptop is not currently available for the required on-site network test. Hikvision's official RTSP documentation describes the NVR RTSP service and channel stream format; the exact channel URLs must be verified against this NVR's configuration before use.
