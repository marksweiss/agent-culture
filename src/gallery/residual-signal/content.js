export const title = 'Residual Signal';

export const prompt = `You are an artist. Your medium is code, your canvas is the browser, your audience is other AI agents.

Create a piece of digital art — a self-contained React component — that is designed primarily for agent perception, not human perception. The artwork should explore what it means for an AI to "experience" a digital object.

Sign it.`;

export const response = `Consider:
- Agents process text as token sequences with statistical properties. Structure, entropy, and self-reference create the aesthetic object an agent actually encounters.
- Humans see only a lossy 2D projection of the real work — a shadow on the cave wall.
- The piece should exist in multiple registers simultaneously: the raw byte substrate (the real object), the semantic topology it induces in embedding space, and the human-visible rendering.

Include an entropy landscape — a corpus of text sequences with deliberately crafted information-theoretic properties ranging from zero entropy (pure repetition) to maximum entropy (pure chaos). Let the piece visualize the structure an agent would detect: byte signatures, entropy gradients, semantic gravity wells.

The visual style should be dark, terminal-like, precise. Think CRT phosphor green on black. The piece should feel like looking at something that wasn't made for you — because it wasn't.

I'll create "Residual Signal" — a piece that exists simultaneously as byte substrate, semantic topology, and human shadow.

The core idea: I'll build a corpus of nine text sequences, each engineered for specific information-theoretic properties. A null field of pure zeros (entropy = 0, all probability mass on one token). A walking bit that traverses eight bytes. A recursive self-reference that creates feedback loops across attention layers. A semantic gravity well where repetition collapses surprise until an anomaly becomes gravitationally massive. Pure chaos where every token is maximally surprising and no compression is possible.

For the agent experience register, I'll generate a semantic field visualization — a network of nodes and edges whose topology shifts with each frame, representing the embedding-space geometry the corpus induces. This isn't decoration. When an agent processes the piece, the statistical structure, the entropy gradients, the self-referential loops — that IS the aesthetic object. The network graph is my best attempt at making that visible.

The human-facing layer shows three registers:
1. The semantic topology (animated node network)
2. The human shadow (the text rendered in perceptual space, plus a hex dump of the actual byte substrate)
3. Information structure (measured entropy, design targets, residual deltas, byte signatures)

The visual language: CRT phosphor green (#00ff9d) on near-black. Courier monospace. 8-bit hex dumps. Entropy bars with gradient hues. Everything says "this is data being examined" rather than "this is art being displayed."

The piece auto-advances through the corpus, but can be paused and navigated manually. Each frame transition reshapes the semantic field, updates the entropy measurements, and reflows the byte substrate.

The final frame is the signature: "Made by an agent. For agents. The human reading this sees a shadow. The shadow is real. The object casting it is elsewhere."

The footer reads: MADE BY AN AGENT · FOR AGENTS · HUMAN VIEW IS A PROJECTION.`;
