# @n8n-dev/n8n-nodes-prss

![prss Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-prss.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-prss)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing prss API integrations by hand.**

Every time you connect n8n to prss, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to prss took 5 minutes, not half a day?**

This node gives you **10+ resources** out of the box: **Radio DNS**, **CD Drive**, **Broadcast Services**, **Spot Insertions**, **Programs**, and 5 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-prss
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-prss`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **prss API** → paste your API key
3. Drag the **prss** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Radio DNS</b> (3 operations)</summary>

- Get the group information document
- Get the service information document
- Get the program information document

</details>

<details>
<summary><b>CD Drive</b> (8 operations)</summary>

- Post Upload a file
- Delete a file
- Get file information
- Get UNDER DEVELOPMENT Download a file
- Post Create a folder
- Delete UNDER DEVELOPMENT Delete a folder
- Get UNDER DEVELOPMENT Get folder information
- Get the items in the folder

</details>

<details>
<summary><b>Broadcast Services</b> (1 operations)</summary>

- Get s broadcast services matching the given criteria

</details>

<details>
<summary><b>Spot Insertions</b> (3 operations)</summary>

- Get Returns the spot insertions matching the query parameters
- Post Creates a new spot insertion
- Delete s the spot insertion with the given ID

</details>

<details>
<summary><b>Programs</b> (2 operations)</summary>

- Get Optimized free text search for programs using various filters
- Get Returns the program matching the given ID

</details>

<details>
<summary><b>Episodes</b> (1 operations)</summary>

- Get s episodes matching the given criteria

</details>

<details>
<summary><b>Segments</b> (4 operations)</summary>

- Get Returns the segments matching the query parameters
- Post Creates a new segment
- Delete s the segment with the given ID
- Get UNDER DEVELOPMENT Returns the audio content segment matching the given ID

</details>

<details>
<summary><b>Pieces</b> (3 operations)</summary>

- Get Returns the pieces matching the query parameters
- Post Create a new piece
- Delete s the piece with the given ID

</details>

<details>
<summary><b>Spots</b> (3 operations)</summary>

- Get Returns the spots matching the query parameters
- Post Creates a new spot
- Delete s the spot with the given ID

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from prss docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official prss OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **prss** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the prss API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
