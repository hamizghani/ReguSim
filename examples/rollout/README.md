# Payment API rollout calculator

Open `index.html` from a local checkout. Select a deadline and press **Run**. Each cell shows the week a provider goes live. Move the slider to inspect a week, or switch scenarios to restart.

This example computes a baseline for the [fictional consultation draft](proposal.md). It is independent of the OASIS simulation and requires no model or database.

Three gateways open in weeks 2, 4 and 5. Each serves four providers. In a sequential rollout, providers wait for their gateway to open before testing. An early sandbox lets them test from week zero, though they still need a live gateway to launch.

| Scenario | Launch week for each provider | Live by week 6 | Last launch |
| --- | --- | ---: | ---: |
| Sequential | Gateway opening + testing time | 6 of 12 | Week 10 |
| Early sandbox | Later of gateway opening and testing completion | 12 of 12 | Week 5 |

The sandbox result assumes that all test work transfers to the live gateway. Real integrations may require retesting. These figures describe the example only.

Run the tests from the repository root with `npm test`. The [model](model.js) uses no external packages.
