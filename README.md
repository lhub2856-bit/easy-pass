# Easy Pass × River Rail

**Live demo:** https://lhub2856-bit.github.io/easy-pass/

An entry for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/).

## The problem
Millions of older people and people with disabilities in Europe and the US struggle with ordinary websites: small text, low contrast, jargon, and no way to say "I need step-free boarding" once and have every site respect it. The European Accessibility Act (in force since June 2025) asks websites to do better.

## The idea
**Easy Pass** is a traveller's own small agent: they set their needs once (big text, high contrast, simple words, step-free only, budget). Any open agentic website can ask permission, read the pass and adapt itself, while private notes never leave the traveller's browser.

**River Rail** is a demo train-ticket site (made-up company and data) that shows it working:
- Click **Load my Easy Pass** and the whole page changes for "Ingrid, 78": bigger text, high contrast, plain-language times, and trains that don't fit her pass move down and fade.
- The **AI assistant** (two agents: `river_rail_assistant` and `journey_planner`) finds trains, fills the basket and buys demo tickets. Buying always asks the visitor to confirm first.

## How it follows the open agentic web spec
- `agent-manifest.json` and `river_rail.network.json` describe the agent network (Neuro SAN format).
- The browser runtime from the challenge's `agentify-website` skill runs the network in the visitor's browser.
- Visitors bring their own AI key (Groq, Google AI Studio, OpenRouter and others). The key stays in the visitor's browser and is never in this repository.
- Site actions: `get_rail_state`, `search_trains`, `add_to_basket`, `remove_from_basket`, `buy_tickets` (irreversible, confirmed by the visitor).

## Try it
1. Open the live demo and click **Load my Easy Pass**.
2. Under **Ask River Rail**, open **AI model settings**, paste a free Groq key (`gsk_...`) and select **Save and start**.
3. Ask: "Which trains from Berlin have step-free boarding?"

All trains, prices and purchases are made up. Nothing is charged.

Runtime: Apache-2.0 / see LICENSE.txt, from [cognizant-ai-labs/agentic-web](https://github.com/cognizant-ai-labs/agentic-web).
