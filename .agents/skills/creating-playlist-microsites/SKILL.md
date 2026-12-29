---
name: creating-playlist-microsites
description: Use when a curator wants a playlist mini-site, a new mix in an existing visual series, cover-art concepts or revisions, or an Apple Music and Spotify playlist page with a preview before publishing.
---

# Creating playlist microsites

Carry a mix from a share link and a visual idea to a reviewed page. Use the existing site and artwork as references. Treat the approved cover, page layout, and publication target as separate decisions.

## Where to start

| What the curator asks for | Where to resume |
| --- | --- |
| Shares a new playlist or asks to start from an existing mix | Confirm intake, then ask the first artwork question |
| Asks for concepts, selects a direction, or names artwork changes | Work on that artwork stage |
| Selects a numbered or lettered option | Match it to the most recent labeled options and change the named part |
| Approves a cover and asks to see the site | Build and show the draft |
| Explicitly asks to update the live site | Verify and release the requested revision |

When the curator asks to work one step at a time, finish one concrete step and ask one question whose answer will change the next step. Carry known choices forward. When they ask to try several variations, render the requested number and present them together. Pause at creative decisions. A clear choice or a narrow correction is enough to proceed with the associated work.

## 1. Intake

- Use the Apple Music share URL the curator supplies or the exact link already embedded on their site. Inspect playlist metadata through an authorized source and preserve the order. If the provider is unavailable, use checked-in or curator-supplied metadata for that same playlist and name the fallback. If there is no usable URL or matching metadata, ask for the playlist share link first.
- Record the title, track count, ordered title and artist pairs, Apple Music URL, optional Spotify URL, copy, reference artwork, and intended preview or production target. Resolve the site and references from the project before asking for information.
- For a new cover without a brief, ask what moment the mix belongs to. An anecdote, place, season, or feeling is enough. If the curator asks for ideas, suggest two or three concrete scenes with different visual stories and recommend one.

## 2. Cover art

1. Inspect the style reference and name what makes it recognizable. Describe stroke weight and pressure, density, paper or texture, colour placement, composition, and how figures are drawn. In the image brief, label the style reference and the composition reference separately. Carry over the visual technique and give the new mix its own scene.
2. Once a direction is picked, make a short brief with the focal action, composition, palette, and intended mood. For rendered variants, hold the accepted parts steady and make each option test a distinguishable choice. Give each result a stable label. Use ImageGen for the artwork and keep the source and approved drafts available for comparison.
3. When the curator corrects something, start from the last accepted image. Name the one or two parts to edit and preserve the rest in the brief. If an edit overshot, return to the previous accepted draft and revise from there. At review size, inspect the actual image for the requested change and for unintended changes. For reflections, check that each visible person and object aligns with its counterpart and that the weather reads in the right part of the scene.
4. Add lettering after the composition is chosen. Confirm or use the exact playlist title, reserve space for it, and match the reference lettering. Check the rendered spelling, apostrophe, and legibility at phone width. Keep a full-size approved cover separate from site backgrounds and placement.

Example edit brief

> Use the curator’s earlier cover for pen pressure and wash. Preserve the selected street composition. In the puddle, match the reflected bag and darken the rain. Review the reflection at phone width.

For the recurring ink-and-watercolor direction and layout used in *Fool’s Spring*, read [the visual reference](references/fools-spring.md).

## 3. Assemble the draft

- Work in an isolated preview or branch when the live site should stay untouched. Reuse the project’s existing app and typography. Use the approved cover, exact title and copy, ordered tracklist, and the official Apple Music and Spotify embeds when each URL is available. Include a direct service link alongside each embed.
- Keep the cover, decorative background illustrations, and footer art as independently replaceable layers. Anchor the cover layout before changing site decoration. Treat a requested footer option as a layout choice, even if the same turn also requests an artwork correction.
- Verify the rendered draft at phone and desktop widths. For an edge-to-edge cover, check the actual cover bounds and title legibility. Check that decorative artwork is whole at the edges, text remains readable, and removed content is absent. If the host cannot provide a private preview URL, return verified mobile and desktop screenshots of the real draft. Label an emulated phone viewport as such. Keep preview sharing within the curator’s intended audience.

## 4. Add Spotify when requested

- Use the curator’s chosen transfer method. For the free Soundiiz flow, prepare the import from the public Apple Music link using the documented [Soundiiz Playlist Import API](https://soundiiz.com/api). Compare the returned count to the source and surface warnings. If the source URL cannot be imported, use the verified playlist metadata as the ordered import list and tell the curator.
- The curator connects their Spotify account and confirms the transfer in Soundiiz. If they lack an account, make creating a free Spotify account the first action on their side. Soundiiz import links currently last 24 hours, so generate or refresh the link near the handoff. Verify current provider limits before promising them.
- After the curator returns the Spotify playlist URL, verify it and update the draft embed and link. Until then, playback can use Apple Music. If the curator explicitly requests release while Spotify is pending, verify and ship the approved Apple Music version. If they require both players for launch, keep the approved draft ready while Spotify is pending.

## 5. Publish the reviewed version

A choice of cover, crop, or footer authorizes that draft edit. A request to publish authorizes updating the named public site. Before release, verify the intended domain, project, and source revision. Compare the candidate revision with the live version and include only the approved changes for this release. Run the project’s checks and verify the staged or local page with the approved assets and copy. After release, follow the public URL and confirm it serves that revision. Return the live link and the relevant preview views, including any feature still pending.
