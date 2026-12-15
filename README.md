# brightforth-messenger-service

Private and group chat over REST and WebSocket, plus LiveKit tokens for voice calls, video calls and scheduled meetings.

Part of [Brightforth](https://github.com/peacemakerbill/brightforth). Java 21, Spring Boot 4.2.0, MongoDB.

## Run

1. Start MongoDB from the `brightforth` repo: `docker compose up -d`
2. `cp .env.example .env` and fill it in (the install script already does this)
3. `./mvnw spring-boot:run`

Health check: `http://localhost:9103/health`

## Console, Postman and deployment

- **Console:** start the service and open http://localhost:9103/console
- **Postman:** import `postman/Brightforth-Messenger.postman_collection.json`
- **Deploy:** see [`deploy/README.md`](deploy/README.md)
