<a id="top"></a>
<p align="center">
  <img src="docs/assets/banner.svg" width="100%" alt="Brightforth Messenger Service"/>
</p>

<div align="center">

![Java 21](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white) ![Spring Boot 4.2](https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white) ![MongoDB 8](https://img.shields.io/badge/MongoDB-8-47A248?style=for-the-badge&logo=mongodb&logoColor=white) ![Docker ready](https://img.shields.io/badge/Docker-ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

![Port 9103](https://img.shields.io/badge/Port-9103-FF5A36?style=flat-square) ![Console built in](https://img.shields.io/badge/Console-built_in-101014?style=flat-square) ![Postman collection](https://img.shields.io/badge/Postman-collection-FF6C37?style=flat-square&logo=postman&logoColor=white) ![Auth JWT](https://img.shields.io/badge/Auth-JWT-2A2A33?style=flat-square&logo=jsonwebtokens&logoColor=white)

[Quick start](#quick-start)  ·  [Console](#console)  ·  [API reference](#api-reference)  ·  [Configuration](#configuration)  ·  [Deployment](#deployment)

</div>

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## Project structure

The code follows MVC, under `src/main/java/com/brightforth/messenger/`:

| Package | What goes in it |
|---|---|
| `controllers` | HTTP endpoints. They read the request, call a service or model and return the response |
| `services` | Business logic |
| `models` | Data stored in MongoDB |
| `models/enums` | Enums |
| `repositories` | Database access |
| `dto` | Request, response and socket payload shapes |
| `clients` | Calls to other services and providers |
| `config` | Spring configuration |
| `security` | Authentication, tokens and access checks |
| `exceptions` | Error types and error handling |
| `events` | Application and socket event listeners |
| `utils` | Small helpers with no state |

Code from the first version of the messenger sits in `legacy` subpackages, so it is easy to tell apart and to remove later.

## <img src="docs/assets/icons/target.svg" width="30" height="30" align="top" alt=""/> At a glance

Conversations for Brightforth. Messages are stored in MongoDB and pushed over a WebSocket, while audio, video and screen sharing run through a self-hosted LiveKit server.

|  |  |
|---|---|
| **Port** | `9103` |
| **Console** | `http://localhost:9103/console` |
| **Health** | `http://localhost:9103/health` |
| **Database** | MongoDB, database `brightforth_messenger` |
| **Stack** | Java 21, Spring Boot 4.2, Spring Security, jjwt 0.12.6 |


<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/bolt.svg" width="30" height="30" align="top" alt=""/> Features

| Feature | Details |
|---|---|
| **Private chats** | One chat per pair of people, with replies, edits, reactions and read state |
| **Files** | Photos, video, audio and documents, served through signed links that expire |
| **Groups** | Admins, member management and invite links with QR codes |
| **Statuses** | Text or media that disappears, visible to followers, with views, likes, reactions and comments |
| **Calls** | One to one and group voice or video on LiveKit: ringing, decline, screen share, in-call chat, host controls, call links |
| **Live events** | STOMP at `/ws-messenger`. The JWT travels in the CONNECT frame and each person can only subscribe to their own queues |
| **More** | Voice notes, search, pinned and starred messages, disappearing messages, live location, push notifications |
| **Safety** | Block, report and a moderator queue. Deleted accounts are removed from the messenger too |
| **Meetings** | Schedule, invite and join |

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/route.svg" width="30" height="30" align="top" alt=""/> How it works

<img src="docs/assets/flow.svg" width="100%" alt="How a video call starts"/>

```mermaid
sequenceDiagram
    participant A as Client
    participant M as Messenger service
    participant DB as MongoDB
    participant B as Other members
    A->>M: WebSocket connect, JWT as first frame
    A->>M: POST /api/v1/conversations/{id}/messages
    M->>DB: insert, unique on clientId
    M-->>B: push over WebSocket
    M-->>A: stored message
```

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/layers.svg" width="30" height="30" align="top" alt=""/> Architecture

This service is the highlighted node.

<img src="docs/assets/platform.svg" width="100%" alt="The Brightforth platform with the Messenger Service highlighted"/>

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/rocket.svg" width="30" height="30" align="top" alt=""/> Quick start

**You need:** Java 21, MongoDB on your machine running as a replica set on port 27017, and the [brightforth](https://github.com/peacemakerbill/brightforth) repository cloned next to this one. LiveKit for calls runs in Docker from that repository.

```bash
# 1. Clone
git clone git@github.com:peacemakerbill/brightforth-messenger-service.git
cd brightforth-messenger-service

# 2. Make sure MongoDB is running
sudo systemctl start mongod

# 3. Create your .env and fill it in
cp .env.example .env

# 4. Run
./mvnw spring-boot:run
```

To start all six services together instead:

```bash
cd ../brightforth && ./dev.sh start && ./dev.sh status
```

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/monitor.svg" width="30" height="30" align="top" alt=""/> Console

Every Brightforth service ships with its own browser console. Start the service and open **http://localhost:9103/console**. It does what the app does for this service, and shows each API request and response as it happens.

<img src="docs/assets/console.png" width="100%" alt="The Messenger Service console, shown with sample data"/>

<p align="center"><sub>The messenger console, shown with sample data.</sub></p>

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/sliders.svg" width="30" height="30" align="top" alt=""/> Configuration

Values are read from the environment or from a `.env` file in the project root. `.env` is git-ignored.

| Variable | Purpose |
|---|---|
| `SERVER_PORT` | HTTP port of the service |
| `MONGODB_URI` | MongoDB connection string. Must point at a replica set |
| `JWT_PUBLIC_KEY` | RSA public key that verifies tokens (Base64 DER). Identical in all six services |
| `INTERNAL_API_KEY` | Key for service to service calls, 32+ characters. Identical in all six services |
| `ALLOWED_ORIGINS` | Browser origins allowed by CORS, comma separated |
| `LIVEKIT_URL` | LiveKit signalling URL, `ws://localhost:9107` locally |
| `LIVEKIT_API_KEY` | LiveKit API key. Same as in `brightforth/.env` |
| `LIVEKIT_API_SECRET` | LiveKit API secret, 32+ characters. Same as in `brightforth/.env` |
| `REDIS_URL` | Optional. Set it when more than one instance runs, so live events and presence are shared |
| `CONSOLE_ENABLED` | Serves the browser console at `/console`. Defaults to `true`, set `false` in production |


<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/route.svg" width="30" height="30" align="top" alt=""/> API reference

The Postman collection has every request with an example body. The main ones:

| Method | Path | What it does |
|---|---|---|
| `GET` | `/health` | Health check (public) |
| `POST` | `/api/v1/chats/private` | Open a chat with someone |
| `GET` | `/api/v1/chats` | My chats with unread counts |
| `GET` `POST` | `/api/v1/messages/chat/{chatId}`, `/api/v1/messages` | Read and send messages |
| `POST` | `/api/v1/attachments` | Upload a file for a chat |
| `POST` | `/api/v1/groups` | Create a group |
| `POST` | `/api/v1/group-invites/{code}/join` | Join a group by invite |
| `GET` `POST` | `/api/v1/status/feed`, `/api/v1/status` | See and post statuses |
| `POST` | `/api/v1/calls` | Start a call, or join the one already running in that chat |
| `POST` | `/api/v1/calls/{id}/join`, `/decline`, `/leave`, `/end` | Control a call |
| `POST` | `/api/v1/calls/links` | Create a call link |
| `GET` | `/api/v1/conversations`, `/api/v1/meetings` | Older chats, and meetings |

Errors come back as JSON with a readable `message`.

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/flask.svg" width="30" height="30" align="top" alt=""/> Testing with Postman

1. Import `postman/Brightforth-Messenger.postman_collection.json`
2. Set the `email` and `password` collection variables
3. Run **Login (run this first)**. The token is stored for every other request
4. Admin requests need you to log in with an admin account

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/database.svg" width="30" height="30" align="top" alt=""/> Data model

| Collection | Contents |
|---|---|
| `hub_*` | Chats, messages, attachments, groups, invites, statuses, calls and notifications |
| `conversations`, `messages` | Chats from the first version of the messenger |
| `meetings` | Host, title, start time, invitees |

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/shield.svg" width="30" height="30" align="top" alt=""/> Security

- Only members of a chat or group can read it, post to it or call into it.
- Accounts that have not been activated cannot message.
- The socket refuses connections without a valid token, subscriptions to anything but the person's own queues, and direct writes to the broker.
- File links are signed and expire. A changed link does not open.
- Statuses are visible to followers only, and only the owner sees who viewed them.
- Call tokens are short-lived and scoped to one room. The LiveKit API secret never leaves the server.

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/cloud.svg" width="30" height="30" align="top" alt=""/> Deployment

A `Dockerfile` is in the root and platform configs are in [`deploy/`](deploy/README.md) for Render, Fly.io, Railway and Coolify. They are starting points and have not been run against those platforms yet.

```bash
docker build -t brightforth-messenger-service .
docker run --rm -p 9103:9103 --env-file .env --network host brightforth-messenger-service
```

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/folder.svg" width="30" height="30" align="top" alt=""/> Project structure

```text
brightforth-messenger-service
├── src/main/java/com/brightforth/messenger
│   ├── config/          security, JWT filter, errors, console endpoint
│   └── ...              controllers, documents and domain logic
├── src/main/resources
│   └── application.yml
├── console/             browser console (HTML, CSS, JS)
├── postman/             Postman collection
├── deploy/              Render, Fly.io, Railway, Coolify
├── docs/assets/         images used by this README
├── Dockerfile
├── .env.example
└── pom.xml
```

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/bug.svg" width="30" height="30" align="top" alt=""/> Troubleshooting

| Symptom | What to check |
|---|---|
| Service exits on startup | `.env` exists and `JWT_PUBLIC_KEY` and `INTERNAL_API_KEY` are filled in. Read the last lines of the log |
| Cannot connect to MongoDB | `systemctl status mongod` shows it running, and `mongosh --eval "rs.status().ok"` prints `1` |
| 401 on every request | The token expired (15 minutes, clients refresh it), or `JWT_PUBLIC_KEY` differs from the auth service |
| CORS error in the browser | Your frontend origin is listed in `ALLOWED_ORIGINS` |
| Port already in use | Find the process with `lsof -i :9103`, or set `SERVER_PORT` |


<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/map.svg" width="30" height="30" align="top" alt=""/> Roadmap

Brightforth is an early version. Not built yet in this service:

- [ ] End to end encryption
- [ ] Production LiveKit with TURN, tested on real networks (config is in `deploy/livekit/`)

<img src="docs/assets/divider.svg" width="100%" alt=""/>

## <img src="docs/assets/icons/link.svg" width="30" height="30" align="top" alt=""/> The Brightforth family

| Repository | What lives there |
|---|---|
| [brightforth](https://github.com/peacemakerbill/brightforth) | Docs, Docker Compose and the dev script |
| [brightforth-auth-service](https://github.com/peacemakerbill/brightforth-auth-service) | Accounts, profiles, KYC |
| [brightforth-social-service](https://github.com/peacemakerbill/brightforth-social-service) | Feed, follows, reviews |
| **brightforth-messenger-service** (you are here) | Chat, calls, meetings |
| [brightforth-funding-service](https://github.com/peacemakerbill/brightforth-funding-service) | Campaigns, escrow, milestones |
| [brightforth-wallet-service](https://github.com/peacemakerbill/brightforth-wallet-service) | Ledger, M-Pesa, withdrawals |
| [brightforth-ai-service](https://github.com/peacemakerbill/brightforth-ai-service) | Coach, translation, scam check |
| [brightforth-flutter-frontend](https://github.com/peacemakerbill/brightforth-flutter-frontend) | The Flutter app |


<img src="docs/assets/divider.svg" width="100%" alt=""/>

<div align="center">

**Brightforth**: your future doesn't have to look like your past.

Built in Nairobi by [Bill Graham Peacemaker](https://github.com/peacemakerbill)

[Back to top](#top)

</div>
