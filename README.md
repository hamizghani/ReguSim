# ReguSim

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-306998)](backend/pyproject.toml)
[![Vue 3](https://img.shields.io/badge/Vue-3-218664)](frontend/package.json)
[![Neo4j](https://img.shields.io/badge/Neo4j-5.18-3257a8)](docker-compose.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0-575b68)](LICENSE.txt)

ReguSim is a local research application for exploring proposed financial regulations in Indonesia. It builds a knowledge graph from a policy draft, creates stakeholder profiles and runs a multi-agent simulation using OASIS. You can inspect the simulated actions, read an impact report and question individual agents.

[Quick start](#quick-start) · [Example policy](examples/rollout/proposal.md) · [Architecture](#architecture) · [Roadmap](ROADMAP.md)

## Quick start

```sh
git clone https://github.com/hamizghani/ReguSim.git
cd ReguSim
```

Use Docker Compose v2. The default configuration runs on CPU. Local inference can be slow and the default 32B model needs substantial memory and disk space. For a smaller model, set `LLM_MODEL_NAME=qwen2.5:7b` in `.env` and use the same tag in the pull command.

From the repository root, copy the example configuration on first setup.

```sh
cp .env.example .env
```

Set `NEO4J_PASSWORD` in `.env` to a unique password of at least 12 characters before starting. Keep the file private. Compose uses service names for connections between containers and publishes the development ports on the local machine only.

```sh
docker compose up -d neo4j ollama
docker compose exec ollama ollama pull qwen2.5:32b
docker compose exec ollama ollama pull nomic-embed-text
docker compose up -d --build
docker compose ps
```

Open [localhost:3000](http://localhost:3000). Check [Flask health](http://localhost:5001/health) for API availability and use `docker compose logs -f regusim` to inspect startup. The health endpoint alone does not verify inference or database access.

For NVIDIA acceleration, add `-f docker-compose.yml -f compose.gpu.yml` immediately after `docker compose` in each command. The host must have an NVIDIA-compatible container runtime. To stop the services while keeping volumes, run `docker compose down`.

### First experiment

1. Upload the [fictional payment API proposal](examples/rollout/proposal.md) or a PDF, Markdown or plain-text policy document.
2. Ask which providers might miss the deadline and what assumptions would change their assessment.
3. Review the extracted relationships and stakeholder profiles. Start a simulation and inspect the actions before generating a report.
4. Compare the report with the source document and interview a simulated stakeholder about any disagreement.

Agent responses are generated hypotheses. They can vary between runs and do not represent official positions, measured behavior or regulatory advice.

For a small numerical baseline, see the [rollout calculator](examples/rollout/README.md). It runs separately from the agent simulation.

## Architecture

| Stage | Implementation | Responsibility |
| --- | --- | --- |
| Interface | [Vue 3, Vite and D3](frontend/src) | Upload documents, inspect graph relationships and monitor a simulation. |
| Extraction | [Flask graph API](backend/app/api/graph.py) | Generate an ontology and start graph-building tasks. |
| Retrieval | [Neo4j storage](backend/app/storage) | Combine keyword and vector search over entities and relationships. |
| Simulation | [Simulation API](backend/app/api/simulation.py) | Prepare agent profiles and coordinate OASIS runs. |
| Analysis | [Report API](backend/app/api/report.py) | Generate impact reports and explore stakeholder perspectives. |

### Local development

Use Python 3.11, uv, Node.js 22.12+ and npm. Start Neo4j and Ollama and pull the two models as above. Leave the app container stopped to free ports 3000 and 5001. The host settings in [.env.example](.env.example) point to localhost. Compose-specific overrides use the `DOCKER_` prefix.

```sh
npm run setup:all
npm run dev
# In a separate terminal, verify the frontend production build
npm run build
```

### Tests

Run the document chunking and rollout tests from the repository root. These checks do not require model downloads, Neo4j or npm dependencies.

```sh
python -m unittest discover -s backend/tests -v
npm test
```

For an existing Compose installation, see the [configuration changes](CHANGELOG.md) before upgrading. Keep development services on a trusted machine and use non-sensitive documents for experiments.

## License and attribution

ReguSim adapts [MiroFish](https://github.com/666ghj/MiroFish) by [666ghj](https://github.com/666ghj), originally supported by [Shanda Group](https://www.shanda.com/), for Indonesian financial policy scenarios. It uses [OASIS](https://github.com/camel-ai/oasis) from CAMEL-AI. This fork uses Neo4j and Ollama for graph storage and local inference and includes an English interface.

Distributed under the [GNU Affero General Public License v3.0](LICENSE.txt).
