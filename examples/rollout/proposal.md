# Fictional consultation draft for a payment API transition

All institutions and schedules in this exercise are synthetic. The consultation starts at week zero.
A payment network proposes a shared API for transaction status updates. Twelve providers must complete
testing and switch to the new interface by the end of week six. Each connects to exactly one gateway.

| Gateway | Production opening | Individual provider test durations in weeks |
| --- | ---: | --- |
| A | 2 | 1, 2, 3, 5 |
| B | 4 | 1, 2, 3, 4 |
| C | 5 | 1, 2, 4, 5 |

The baseline requires each provider to begin testing after its gateway opens. A proposed amendment
allows testing from week zero in a shared sandbox. Launch still requires a live gateway.
The amendment assumes that sandbox tests count in full toward production approval.

Providers want predictable certification dates. Gateway operators are responsible for interface
compatibility. Consumer representatives want uninterrupted transaction status updates. The network
must decide whether to accept sandbox results, require a second production test or extend the deadline.

Which providers are most exposed to delay? What evidence would justify accepting sandbox tests?
How would the answer change if each provider needed one additional week of live testing?
