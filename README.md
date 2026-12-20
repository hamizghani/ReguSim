# ReguSim

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-306998)](backend/pyproject.toml)
[![Vue 3](https://img.shields.io/badge/Vue-3-218664)](frontend/package.json)
[![Neo4j](https://img.shields.io/badge/Neo4j-5.18-3257a8)](docker-compose.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0-575b68)](LICENSE)

Explore how banks, fintech providers, regulators and consumers might respond to a proposed change in Indonesian financial regulation. ReguSim turns policy documents into a knowledge graph, simulates stakeholder interactions and generates an impact report for review.

[Watch the MP4](https://github.com/hamizghani/ReguSim/raw/master/docs/media/rollout.mp4) · [Try the example](#try-the-example) · [Run the full application](#run-the-full-application) · [Architecture](#architecture)

## Can 12 payment providers meet a six-week deadline?

[![Animated simulation comparing sequential testing with early sandbox access over ten weeks](docs/media/rollout.gif)](docs/media/rollout.mp4)

The animation uses a **standalone, deterministic example** with synthetic data. It illustrates a rollout decision independently of the language model. The full application below uses document extraction and OASIS agents.

Three gateways open in weeks 2, 4 and 5. Each serves four providers. In a sequential rollout, providers wait for their gateway to open before testing. An early sandbox lets them test from week zero, though they still need a live gateway to launch.

| Scenario | Launch week for each provider | Live by week 6 | Last launch |
| --- | --- | ---: | ---: |
| Sequential | Gateway opening + testing time | 6 of 12 | Week 10 |
| Early sandbox | Later of gateway opening and testing completion | 12 of 12 | Week 5 |

The sandbox result assumes that all test work transfers to the live gateway. Real integrations may require retesting. These figures describe the example only.

## Try the example

```sh
git clone https://github.com/hamizghani/ReguSim.git
cd ReguSim
```

Open [examples/rollout/index.html](examples/rollout/index.html) **from the local checkout** in a browser. Choose a scenario, set the deadline and press **Run**. Each cell shows the scheduled launch week for one provider. Change the deadline to week 4 to see which providers still depend on the last gateway.

The [model](examples/rollout/model.js) has no external dependencies. Run its tests with Node.js 22 or later.

```sh
node --test tests/rollout.test.cjs
```

## Run the full application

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

## Architecture

| Stage | Implementation | Responsibility |
| --- | --- | --- |
| Interface | [Vue 3, Vite and D3](frontend/src) | Upload documents, inspect graph relationships and monitor a simulation. |
| Extraction | [Flask graph API](backend/app/api/graph.py) | Generate an ontology and start graph-building tasks. |
| Retrieval | [Neo4j storage](backend/app/storage) | Combine keyword and vector search over entities and relationships. |
| Simulation | [Simulation API](backend/app/api/simulation.py) | Prepare agent profiles and coordinate OASIS runs. |
| Analysis | [Report API](backend/app/api/report.py) | Generate impact reports and explore stakeholder perspectives. |

### Local development

Use Python 3.11+, uv, Node.js 22.12+ and npm. Start Neo4j and Ollama and pull the two models as above. Leave the app container stopped to free ports 3000 and 5001. The host settings in [.env.example](.env.example) point to localhost. Compose-specific overrides use the `DOCKER_` prefix.

```sh
npm run setup:all
npm run dev
# In a separate terminal, verify the frontend production build
npm run build
```

For an existing Compose installation, see the [configuration changes](CHANGELOG.md) before upgrading. Keep development services on a trusted machine and use non-sensitive documents for experiments.

## License and attribution

ReguSim adapts [MiroFish](https://github.com/666ghj/MiroFish) by [666ghj](https://github.com/666ghj), originally supported by [Shanda Group](https://www.shanda.com/), for Indonesian financial policy scenarios. It uses [OASIS](https://github.com/camel-ai/oasis) from CAMEL-AI. This fork uses Neo4j and Ollama for graph storage and local inference and includes an English interface.

Distributed under the [GNU Affero General Public License v3.0](LICENSE).
