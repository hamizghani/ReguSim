# Changelog

## Unreleased

- Guarantee forward progress when a policy document contains a sentence boundary inside the chunk overlap.
- Correct the frontend logo path and project link, and align Node.js requirements with Vite 7.

## 0.2.0 — Payment API rollout example and local setup

- Compare two payment gateway rollout schedules in a standalone browser simulation with an adjustable deadline.
- Reproduce the example with a dependency-free JavaScript model and Node.js tests. Use the fictional consultation draft as input to the separate agent workflow.
- Use Node.js 22 in the development image for Vite 7. Docker Compose now resolves internal services by name, binds published ports to loopback and disables Flask debug mode.
- Enable NVIDIA acceleration with the optional `compose.gpu.yml` overlay. CPU is the default.

### Upgrading

Keep your existing Neo4j password in `.env`. An existing data volume retains its database credentials. New installations must set a password before startup. If you previously pointed Compose at external services, set the corresponding `DOCKER_LLM_BASE_URL`, `DOCKER_OPENAI_API_BASE_URL`, `DOCKER_EMBEDDING_BASE_URL` and `DOCKER_NEO4J_URI` entries as needed. Host development retains the unprefixed names.
