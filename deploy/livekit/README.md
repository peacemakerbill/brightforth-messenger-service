<img src="../../docs/assets/banner.svg" width="100%" alt="Brightforth">

# <img src="../../docs/assets/icons/cloud.svg" width="28" height="28" alt="">&nbsp;LiveKit in production

![LiveKit server](https://img.shields.io/badge/LiveKit-server-4B4B57?labelColor=101014) ![Docker compose](https://img.shields.io/badge/Docker-compose-2563EB?labelColor=101014) ![TLS required](https://img.shields.io/badge/TLS-required-B3261E?labelColor=101014)

<img src="../../docs/assets/divider.svg" width="100%" alt="">

These files are a starting point. They have not been run against a real server yet.

1. Get a server with a public IP address. Point two DNS records at it, for example `calls.example.com` and `turn.example.com`.
2. Open these ports in the firewall: 443/tcp, 7881/tcp, 3478/udp, 5349/tcp and 50000-60000/udp.
3. Get a TLS certificate for the TURN domain and put `fullchain.pem` and `privkey.pem` in `certs/`.
4. Copy `livekit.yaml.example` to `livekit.yaml` and replace every `CHANGE_ME`. Do not commit that file.
5. Start it with `docker compose up -d`.
6. Put a reverse proxy with TLS (Caddy or nginx) in front of port 7880 as `calls.example.com`, with WebSocket support.
7. In the messenger service's environment set:

```
LIVEKIT_URL=wss://calls.example.com
LIVEKIT_API_URL=https://calls.example.com
LIVEKIT_API_KEY=the key from livekit.yaml
LIVEKIT_API_SECRET=the secret from livekit.yaml
```

Test with one phone on mobile data and one on Wi-Fi. If they can see and hear each other, TURN and the firewall are right.
