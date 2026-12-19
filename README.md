<img src="docs/assets/banner.svg" width="100%" alt="Brightforth Messenger Service">

# Brightforth Messenger Service

[![CI](https://github.com/peacemakerbill/brightforth-messenger-service/actions/workflows/ci.yml/badge.svg)](https://github.com/peacemakerbill/brightforth-messenger-service/actions/workflows/ci.yml)

This service handles everything conversational: direct and group chats over WebSocket, voice notes and attachments, 24-hour statuses, blocking and reporting, and voice and video calls.

Media for calls is carried by [LiveKit](https://livekit.io). This service decides who may join a call and mints the token; LiveKit moves the audio and video.

Java 21, Spring Boot 4.2, MongoDB. Runs on port `9103`.

## Contents

- [What it does](#what-it-does)
- [How it works](#how-it-works)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [API](#api)
- [Project layout](#project-layout)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## What it does

<img src="docs/assets/flow.svg" width="100%" alt="How the Messenger Service works">

- Direct chats and groups with invite links and QR codes
- Live delivery over a STOMP WebSocket at `/ws-messenger`, with Redis fan-out when you run several instances
- Replies, reactions, pins, stars, search and disappearing messages
- File uploads and voice notes with expiring signed links
- Statuses, live location, notifications
- Voice and video calls, call links and optional recording
- Blocking, reporting and per-user data export

<img src="docs/assets/divider.svg" width="100%" alt="">

## How it works

Messages travel over one WebSocket that speaks STOMP. REST is used for everything that is not live: opening chats, uploading files and starting calls.

### Sending a message

<img src="docs/assets/seq-send.svg" width="100%" alt="Sequence: send a message with delivery and read receipts">

The token is checked once, when the socket connects. Every person then has their own queues:

| Queue | What arrives |
|---|---|
| `/user/queue/messages` | Messages for you |
| `/user/queue/delivery-status` | Delivered, for the messages you sent |
| `/user/queue/read-receipts` | Read, for the messages you sent |
| `/user/queue/reactions` | Reactions on a message |
| `/user/queue/typing` | Someone is typing |
| `/user/queue/groups` | Group changes |
| `/user/queue/notifications` | Alerts, such as an incoming call |
| `/user/queue/errors` | A message that could not be handled |

The application destinations are `/app/chat.sendMessage`, `/app/chat.typing`, `/app/chat.read` and `/app/call.ringing`. When several copies of the service run, Redis passes each event between them so the right connection hears it.

### Voice and video calls

<img src="docs/assets/seq-call.svg" width="100%" alt="Sequence: a call with LiveKit">

This service decides who may join a call and mints the LiveKit token, but the audio and video never pass through it. They go straight between each phone and LiveKit.

```mermaid
stateDiagram-v2
    [*] --> RINGING
    RINGING --> ACTIVE : answered
    RINGING --> DECLINED : callee declines
    RINGING --> CANCELLED : caller hangs up
    RINGING --> MISSED : nobody answers
    ACTIVE --> ENDED : the call is over
```

### What is stored

| Collection | Holds |
|---|---|
| `Chat`, `Message`, `MessageReaction` | Direct chats, their messages and reactions |
| `Group`, `GroupMember`, `GroupInvite` | Groups, who is in them and open invitations |
| `Attachment`, `StorageSettings` | Uploaded files and where they are kept |
| `Status`, `StatusActivity`, `StatusComment` | Statuses, who viewed them and replies |
| `Call`, `CallMessage`, `CallRecording`, `CallSettings` | Calls, chat during a call, recordings and per-person options |
| `UserPresence`, `UserNotification` | Who is online, and alerts waiting to be read |

## Getting started

To run the whole platform at once, start with the [root repository](https://github.com/peacemakerbill/brightforth). The steps below run this service by itself.

### 1. Install the requirements

- JDK 21 (`java -version` should say 21)
- MongoDB 7 or 8, as a replica set
- Git

Maven is not needed. The wrapper (`./mvnw`) downloads it.

### 2. Start MongoDB

Brightforth needs MongoDB running as a replica set (a single node is fine). If you do not have one, Docker is the quickest way:

```bash
docker run -d --name brightforth-mongo -p 27017:27017 -v brightforth-mongo:/data/db mongo:8 --replSet rs0
sleep 5
docker exec brightforth-mongo mongosh --quiet --eval 'rs.initiate()'
```

If you already run `mongod` yourself, add `replication: { replSetName: rs0 }` to `/etc/mongod.conf`, restart it and run `mongosh --eval 'rs.initiate()'` once.

### 3. Create the keys

```bash
git clone https://github.com/peacemakerbill/brightforth-messenger-service.git
cd brightforth-messenger-service
cp .env.example .env
```

Copy `JWT_PUBLIC_KEY` and `INTERNAL_API_KEY` from the auth service's `.env`. They must be identical. If you have not created them yet, the commands are in the [auth service setup](https://github.com/peacemakerbill/brightforth-auth-service#3-create-the-keys).

### 4. Point it at your database

In `.env`, set `JWT_PUBLIC_KEY` and `INTERNAL_API_KEY` as above. `MONGODB_URI` already points at the MongoDB from step 2:

```
MONGODB_URI=mongodb://localhost:27017/brightforth_messenger?replicaSet=rs0&directConnection=true
```

Chat works without LiveKit. For calls on your machine, start LiveKit from the [root repository](https://github.com/peacemakerbill/brightforth) and give both the same key and secret:

```bash
cd ../brightforth
cp .env.example .env        # set the LiveKit key and secret
docker compose up -d livekit
```

### 5. Run it

```bash
./mvnw spring-boot:run
```

On Windows use `mvnw.cmd spring-boot:run`. Check that it is up:

```bash
curl http://localhost:9103/health
```

Then open **http://localhost:9103/console** to try the API from the browser. The same page is also served on its own at **http://localhost:9203** by `./dev.sh start` (Python's `http.server` on the console folder).

## Configuration

Settings are read from environment variables, or from `.env` in the project root. `.env` is git-ignored.

| Variable | Required | Default | Description |
|---|---|---|---|
| `MONGODB_URI` | yes | `mongodb://localhost:27017/brightforth_messenger?replicaSet=rs0&directConnection=true` | MongoDB connection string. Must be a replica set |
| `JWT_PUBLIC_KEY` | yes |  | RSA public key that verifies tokens. Base64 DER. Same value in all six services |
| `INTERNAL_API_KEY` | yes |  | Key for service-to-service calls. At least 32 characters. Same value in all six services |
| `SERVER_PORT` | no | `9103` | HTTP port |
| `ALLOWED_ORIGINS` | production | `http://localhost:*,http://127.0.0.1:*` | Origins allowed by CORS, comma separated |
| `CONSOLE_ENABLED` | no | `true` | Serves the test console at `/console`. **Set to `false` in production** |
| `AUTH_SERVICE_URL` | production | `http://localhost:9101` | Base URL of the auth service |
| `LIVEKIT_URL` | for calls | `ws://localhost:9107` | WebSocket address clients connect to. `wss://` in production |
| `LIVEKIT_API_URL` | for calls | `http://localhost:9107` | HTTP address this service uses to reach LiveKit |
| `LIVEKIT_API_KEY` | for calls |  | Must match the LiveKit server |
| `LIVEKIT_API_SECRET` | for calls |  | At least 32 characters. Must match the LiveKit server |
| `REDIS_URL` | several instances |  | For example `redis://localhost:6379`. Leave empty for a single instance |
| `STORAGE_MODE` | no | `LOCAL` | `LOCAL` for a folder on this machine, `NETWORK` for a mounted share such as a NAS |
| `STORAGE_ROOT` | no | `~/MyProjects/file-storage/BrightForth` | The shared folder in `LOCAL` mode. This service writes to its own `messenger` folder inside it. **Use a persistent volume in production** |
| `STORAGE_NETWORK_MOUNT_PATH` | in `NETWORK` mode |  | Where the share is mounted, for example `/mnt/nas`. The service never mounts it |
| `STORAGE_NETWORK_DIRECTORY` | no | `BrightForth` | The folder inside the share. This service adds `messenger` |
| `STORAGE_NETWORK_REQUIRE_MOUNT` | no | `true` | Refuse to write unless the mount path really is a network share |
| `STORAGE_ALLOWED_ROOTS` | no | the two folders above | Folders an administrator may choose in the console, separated by commas |
| `STORAGE_PUBLIC_BASE_URL` | production | `http://localhost:9103` | Public address used to build file links |
| `STORAGE_SIGNING_SECRET` | production |  | Secret for signing file links |
| `STORAGE_MAX_FILE_SIZE` | no | `50MB` | Largest single upload |
| `STORAGE_URL_TTL` | no | `6h` | How long a file link stays valid |
| `GROUP_INVITE_BASE_URL` | production | `http://localhost:2000/#/join` | Frontend address used in group invite links |
| `CALLS_LINK_BASE_URL` | production | `http://localhost:2000/#/call` | Frontend address used in call links |
| `CALLS_RECORDING_ENABLED` | no | `false` | Allows call recording |
| `CALLS_RECORDINGS_DIR` | no | `~/.brightforth/recordings` | Where recordings are written |
| `MESSAGE_EDIT_WINDOW_HOURS` | no | `48` | How long a message can be edited |
| `STATUS_MAX_HOURS` | no | `24` | Longest a status can stay up |
| `STATUS_MAX_VIDEO_SECONDS` | no | `60` | Longest video that can be posted as a status, until an administrator changes it in Messenger settings |
| `NOTIFICATION_EMAILS_ENABLED` | no | `true` | Email notifications through the auth service |

## API

All `/api/v1` endpoints expect `Authorization: Bearer <access token>` unless they are part of signing in. `/internal` endpoints are for other Brightforth services and must not be exposed to the internet.

The endpoints you will use most:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/chats` | My chats |
| `POST` | `/api/v1/chats/private` | Open a direct chat |
| `POST` | `/api/v1/messages` | Send a message |
| `POST` | `/api/v1/groups` | Create a group |
| `POST` | `/api/v1/attachments` | Upload a file |
| `POST` | `/api/v1/calls` | Start a call |
| `GET` | `/api/v1/status/feed` | Statuses from people I follow |
| `WS` | `/ws-messenger` | Live messages and events (STOMP) |

Every route is listed in [docs/api.md](docs/api.md). A Postman collection is in [`postman/`](postman/).

## Project layout

```text
src/main/java/com/brightforth/messenger/
├── controllers/     HTTP endpoints
├── services/        business logic
├── models/          MongoDB documents, with enums in models/enums/
├── repositories/    database access
├── dto/             request and response types
├── clients/         calls to other services
├── config/          Spring configuration
├── security/        token checks and access rules
├── exceptions/      error types and handlers
├── events/          application events
└── utils/           stateless helpers
```

A package appears only when the service has something to put in it.

- Uploads and recordings are files on disk. In a container they disappear on redeploy unless `STORAGE_ROOT` and `CALLS_RECORDINGS_DIR` are on a volume.
- A production LiveKit setup, including TURN and firewall ports, is documented in [`deploy/livekit/README.md`](deploy/livekit/README.md).

## Testing

```bash
./mvnw verify
```

This is the same command CI runs on every push and pull request. This service has no automated tests yet, so the build verifies compilation and packaging.

## Deployment

### Docker

```bash
docker build -t brightforth-messenger-service .
cp deploy/env/production.env.example production.env   # fill this in, do not commit it
docker run -d --name brightforth-messenger-service --restart unless-stopped \
  --env-file production.env -p 127.0.0.1:9103:9103 brightforth-messenger-service
```

The port is bound to `127.0.0.1` on purpose. Put a reverse proxy with TLS in front of it. The [root repository](https://github.com/peacemakerbill/brightforth#deploying-to-a-server) has a complete walkthrough for running all services on one server.

### Hosting platforms

Starting configurations are included. They have not all been exercised against the live platforms, so read them before you rely on them.

| Platform | File | Command or step |
|---|---|---|
| Render | [`deploy/render.yaml`](deploy/render.yaml) | New Blueprint, with blueprint path `deploy/render.yaml` |
| Fly.io | [`deploy/fly.toml`](deploy/fly.toml) | `fly deploy -c deploy/fly.toml` |
| Railway | [`deploy/railway.json`](deploy/railway.json) | Set the config file path to `deploy/railway.json` |
| Coolify or a VPS | [`deploy/docker-compose.coolify.yml`](deploy/docker-compose.coolify.yml) | Fill in `deploy/env/production.env`, then `docker compose -f deploy/docker-compose.coolify.yml up -d --build` |

### Before going live

- [ ] New keys and secrets, none reused from development
- [ ] `ALLOWED_ORIGINS` set to your real frontend address
- [ ] `CONSOLE_ENABLED=false`
- [ ] `/internal/**` blocked at the proxy
- [ ] MongoDB has authentication enabled and is backed up

## Troubleshooting

| Problem | What to check |
|---|---|
| Messages only appear after a refresh | The WebSocket is not connecting. Behind a proxy, make sure upgrades are allowed on `/ws-messenger` |
| Calls connect but there is no video on mobile data | TURN or the UDP ports are not reachable. See `deploy/livekit/README.md` |
| Users on different instances cannot see each other's messages | Set `REDIS_URL` to the same Redis on every instance |
| `401` on every request | The token has expired, or `JWT_PUBLIC_KEY` does not match the key pair the auth service signs with |
| CORS error in the browser | Add the frontend origin to `ALLOWED_ORIGINS` and restart |
| Port 9103 already in use | Find the process with `lsof -i :9103`, or set `SERVER_PORT` |

## Other repositories

| Repository | Contents |
|---|---|
| [brightforth](https://github.com/peacemakerbill/brightforth) | Start here: architecture, local setup, production deployment |
| [brightforth-auth-service](https://github.com/peacemakerbill/brightforth-auth-service) | Accounts, sign-in, 2FA, passkeys, KYC, roles |
| [brightforth-social-service](https://github.com/peacemakerbill/brightforth-social-service) | Profiles, feed, follows, reviews, reports |
| **brightforth-messenger-service** (this repository) | Chats, groups, statuses, files, voice and video calls |
| [brightforth-funding-service](https://github.com/peacemakerbill/brightforth-funding-service) | Campaigns, contributions, milestone releases, refunds |
| [brightforth-wallet-service](https://github.com/peacemakerbill/brightforth-wallet-service) | Double-entry ledger, M-Pesa deposits, withdrawals |
| [brightforth-ai-service](https://github.com/peacemakerbill/brightforth-ai-service) | Campaign coach, translation, scam screening |
| [brightforth-flutter-frontend](https://github.com/peacemakerbill/brightforth-flutter-frontend) | The app, for web, Android, iOS and desktop |

---

Built in Nairobi by [Bill Graham Peacemaker](https://github.com/peacemakerbill).
