# ReguSim Roadmap

## Current State (v0.2.0)

The current development setup uses Neo4j and Ollama. Docker Compose defaults to CPU with an optional NVIDIA overlay. See the [setup instructions](README.md#quick-start) and [changelog](CHANGELOG.md). The milestones below are proposals.

---

## Near Term

### v0.3.0 — Stability & Python Compatibility
- [ ] Test CAMEL and OASIS on Python 3.12+ alongside the Python 3.11 baseline
- [ ] Test both CPU and NVIDIA Compose configurations on clean installations
- [ ] Connection resilience: auto-reconnect to Neo4j on transient failures
- [ ] Add `/api/status` endpoint showing Neo4j connection state, Ollama model availability, and disk usage
- [ ] Structured logging with JSON output option

### v0.4.0 — Search & Retrieval Improvements
- [ ] Tune hybrid search weights (currently 0.7 vector / 0.3 BM25) — make configurable per graph
- [ ] Add graph-aware reranking: boost results connected to the query entity
- [ ] Support multiple embedding models (e.g., mxbai-embed-large, bge-m3 for multilingual)
- [ ] Implement edge-weight decay for temporal relevance in simulations

---

## Mid Term

### v0.5.0 — Multi-Model Support
- [ ] Model router: assign different Ollama models to different tasks (fast model for NER, large model for reports)
- [ ] Support vLLM and llama.cpp as alternative backends alongside Ollama
- [ ] Add model benchmarking tool: compare NER/RE quality across models on the same seed text
- [ ] Quantization-aware config: auto-select context window based on available VRAM

### v0.6.0 — Enhanced Simulation
- [ ] Real-time simulation dashboard with WebSocket updates
- [ ] Agent memory persistence across simulation rounds (currently in-memory)
- [ ] Custom agent archetypes: define personality templates beyond OASIS defaults
- [ ] Multi-language simulation support (agents can interact in different languages)
- [ ] Export simulation transcripts as structured JSON for external analysis

### v0.7.0 — Graph Intelligence
- [ ] Community detection (Louvain/Leiden) to auto-identify entity clusters
- [ ] Graph visualization improvements: force-directed layout, filtering by entity type
- [ ] Temporal graph: track how entity relationships evolve across simulation rounds
- [ ] Graph diff: compare two simulation runs side-by-side

---

## Long Term

### v1.0.0 — Production Ready
- [ ] Authentication & multi-user support
- [ ] Graph versioning: snapshot and restore graph states
- [ ] Plugin system for custom NER extractors, search strategies, and report templates
- [ ] Comprehensive test suite (unit + integration + E2E)
- [ ] Performance benchmarks: document throughput (texts/min) and latency per hardware tier
- [ ] Helm chart for Kubernetes deployment

### Beyond v1.0
- [ ] Federation: connect multiple ReguSim instances to share entity knowledge
- [ ] Fine-tuned local models specifically trained for NER/RE on social simulation data
- [ ] Voice-driven interaction: talk to simulation agents via local Whisper + TTS
- [ ] Mobile companion app for monitoring running simulations

---

## Benchmark plan

Record model tag, quantization, RAM, GPU, input size, agent count and time per round before publishing hardware recommendations.

## Contributing

This project is AGPL-3.0 licensed. Contributions welcome — especially around:
- Python 3.12+ compatibility for CAMEL-AI / OASIS
- Additional embedding model support
- Simulation quality improvements
- Documentation and tutorials in English

See [GitHub Issues](https://github.com/hamizghani/ReguSim/issues) for current tasks.
