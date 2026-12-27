I just built something I wish existed when I started building backend services.

It's **Side-Kick**, a zero-config API sidecar proxy written in Go.

## The Problem It Solves

Every backend service needs rate limiting, logging, metrics, health checks, and request tracing. Every team reinvents them. And every implementation is slightly broken in a different way.

But you shouldn't have to write that code. Ever. It's not your business logic, it's infrastructure.

## How It Works

Point Side-Kick at your service. Set 4 env vars. Done.

What used to take 1,000–3,000 lines per service now takes nothing:

- Token bucket rate limiting, per-IP, out of the box
- Structured logs + `X-Request-ID` tracing on every request
- Prometheus metrics, Grafana-ready at `/metrics`
- Real-time dashboard with live charts and route breakdowns, embedded, zero dependencies

## Try It

Phase 1 is live and open source: https://github.com/yalathiya/Side-Kick

Star it if it's useful. Try it and break it, even more useful.
