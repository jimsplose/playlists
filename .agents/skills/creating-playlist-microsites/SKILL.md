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
| Returns a Spotify playlist URL or asks to add its cover | Verify the transferred mix, then handle the embed or cover |
| Explicitly asks to update the live site | Verify and release the requested revision |

When the curator asks to work one step at a time, finish one concrete step and ask one question whose answer will change the next step. Carry known choices forward. When they ask to try several variations, render the requested number and present them together. Pause at creative decisions. A clear choice or a narrow correction is enough to proceed with the associated work.

## 1. Intake

- Use the Apple Music share URL the curator supplies or the exact link already embedded on their site. Inspect playlist metadata through an authorized source and preserve the order. If the provider is unavailable, use checked-in or curator-supplied metadata for that same playlist and name the fallback. If there is no usable URL or matching metadata, ask for the playlist share link first.
- Record the title, track count, ordered title and artist pairs, Apple Music URL, optional Spotify URL, copy, reference artwork, and intended preview or production target. Resolve the site and references from the project before asking for information.
- For a new cover without a brief, ask what moment the mix belongs to. An anecdote, place, season, or feeling is enough. If the curator asks for ideas, suggest five concrete scenes with different visual stories for a studio round, or use the number the curator requests.

## 2. Cover art

1. Inspect the style reference and name what makes it recognizable. Describe stroke weight and pressure, density, paper or texture, colour placement, composition, and how figures are drawn. In the image brief, label the style reference and the composition reference separately. Carry over the visual technique and give the new mix its own scene.
2. Once a direction is picked, make a short brief with the focal action, composition, palette, and intended mood. For rendered variants, hold the accepted parts steady and make each option test a distinguishable choice. Give each result a stable label. Use ImageGen for the artwork and keep the source and approved drafts available for comparison.
3. When the curator corrects something, start from the last accepted image. Name the one or two parts to edit and preserve the rest in the brief. If an edit overshot, return to the previous accepted draft and revise from there. At review size, inspect the actual image for the requested change and for unintended changes. For reflections, check that each visible person and object aligns with its counterpart and that the weather reads in the right part of the scene.
4. Add lettering after the composition is chosen. Confirm or use the exact playlist title, reserve space for it, and match the reference lettering. Check the rendered spelling, apostrophe, and legibility at phone width. Keep a full-size approved cover separate from site backgrounds and placement.

Example edit brief

> Use the curator’s earlier cover for pen pressure and wash. Preserve the selected street composition. In the puddle, match the reflected bag and darken the rain. Review the reflection at phone width.

For the recurring ink-and-watercolor direction and layout used in *Fool’s Spring*, read [the visual reference](references/fools-spring.md).

### Review five options in the studio

- Use the playlist project’s `/review` draft for an interactive artwork decision. Choose **Start a mix** and paste its Apple Music share link. Add an exact title, context and style reference when available. Copy the first-round brief into the creative chat before adding images. Keep Fool’s Spring’s example project available as a starting reference.
- Run five-option rounds as needed for concept, composition, linework and colour, details, lettering, and polish. Use ImageGen for the artwork. Add the five results in A–E order and label what each one tests. For uploads, use individual slots or add all five together. Keep the source images available separately.
- Ask the curator to pick a direction or mix several. The first pick is the base in mix mode. Record what to borrow from the other picks, what stays across all five, and the next round’s focus. Copy the generated brief into the creative chat with the relevant images attached. Review the new batch together before repeating.
- Open the next round in the same mix to preserve its source decision and the brief that led to it. In batch uploads, label filenames A–E so file picker order cannot change the mapping. Wait for the browser’s save confirmation. From Projects, export a mix backup to transfer its reviews and images to another device. Import restores a separate copy.
- In **Cover and site draft**, approve one rendered image. Generate another round when the chosen direction is still a mix of ingredients. Download the review copy for reference and attach the original for production. Use **Preview layout** to check the layout, playlist links and track order. **Site draft brief** carries those details back into the creative chat to request an actual hosted draft. Keep a separately supplied Spotify link pending until the recordings and order are checked.

## 3. Assemble the draft

- Work in an isolated preview or branch when the live site should stay untouched. Reuse the project’s existing app and typography. Use the approved cover, exact title and copy, ordered tracklist, and the official Apple Music and Spotify embeds when each URL is available. Include a direct service link alongside each embed.
- Keep the cover, decorative background illustrations, and footer art as independently replaceable layers. Anchor the cover layout before changing site decoration. Treat a requested footer option as a layout choice, even if the same turn also requests an artwork correction.
- Verify the rendered draft at phone and desktop widths. For an edge-to-edge cover, check the actual cover bounds and title legibility. Check that decorative artwork is whole at the edges, text remains readable, and removed content is absent. If the host cannot provide a private preview URL, return verified mobile and desktop screenshots of the real draft. Label an emulated phone viewport as such. If screenshots use placeholders for external players, label the screenshots as layout previews and verify the real embed URLs separately. Keep preview sharing within the curator’s intended audience.

## 4. Add Spotify when requested

- Use the curator’s chosen transfer method. For the free Soundiiz flow, prepare the import from the public Apple Music link using the documented [Soundiiz Playlist Import API](https://soundiiz.com/api). Compare the returned count to the source and surface warnings. If the source URL cannot be imported, use the verified playlist metadata as the ordered import list and tell the curator.
- The curator connects their Spotify account and confirms the transfer in Soundiiz. If they lack an account, make creating a free Spotify account the first action on their side. Soundiiz import links currently last 24 hours, so generate or refresh the link near the handoff. Verify current provider limits before promising them.
- When the curator returns a Spotify share URL, resolve it to the playlist ID and remove share tracking parameters. Verify the title and compare the ordered tracks with Apple Music. For ambiguous matches, use artist, version, duration or recording IDs when available. Flag any unresolved substitutions before changing the curator’s playlist.
- Use the canonical `https://open.spotify.com/playlist/<id>` link and official `https://open.spotify.com/embed/playlist/<id>` player. Check Spotify’s public playlist or [oEmbed metadata](https://developer.spotify.com/documentation/embeds/reference/oembed). Place the players side by side on wide screens and stack them on phones when that suits the existing layout.
- For custom Spotify artwork, give the playlist owner the approved square, lettered cover as a downloadable image. With [Spotify’s mobile cover controls](https://support.spotify.com/au/article/add-playlist-cover/), they save it to Photos, open their playlist, tap **Edit → Change cover image**, choose it, and save. This is available on Spotify Free. Keep the site artwork and Spotify cover as separate updates.
- Verify the custom cover through public Spotify metadata when possible. If the curator saved it in Spotify and the public view still shows a collage, report those two observations and mark the artwork as pending verification. An explicitly approved release can use the verified Spotify playlist while its cover is pending verification. If the curator makes public artwork or exact recording matches a launch requirement, resolve that requirement before release.
- Until a Spotify URL is available, the draft can use Apple Music. For an explicitly approved Apple Music release, publish that version. If the curator requires both players at launch, keep the draft ready for their review.

## 5. Generate and check sharing assets

- Do this for every new mix. Revisit it whenever editing a published mix, including artwork, title, description, or branding changes. Use the currently approved artwork and copy as the source. Keep an accurate asset when an edit leaves its subject unchanged.
- Generate a 1200 × 630 Open Graph card with the approved illustration, exact mix title, and a crop that reads at thumbnail size. Keep the cover artwork itself separate. Write concise alt text that describes the actual card.
- Make a favicon from one recognizable motif in the approved art. Check the icon at 16 and 32 pixels and provide a 180 × 180 Apple touch version where the site supports it. Use distinct asset URLs when replacing artwork to help clients refresh cached previews.
- Write a one- or two-sentence description specific to this mix. Set it in the page description and in the Open Graph and social card metadata. Update the title, image, image dimensions, alt text, and icons on the actual mix route, using its public canonical URL.
- On a preview, fetch the rendered HTML and check that the canonical matches the intended public mix URL and the social images and icons resolve through that route. Open the card and inspect both favicon sizes. Repeat the HTTP checks after publication and allow for messaging clients to cache previous cards.

## 6. Publish the reviewed version

A choice of cover, crop, or footer authorizes that draft edit. The studio’s **Approve this layout** records the layout decision. Use **Layout decisions** to carry that decision and the suggested route back to the creative chat and verify the actual hosted preview there. A request to publish authorizes updating the named public site. Before release, verify the intended domain, project, and source revision. Compare the candidate revision with the live version and include only the approved changes for this release. Run the project’s checks and verify the staged or local page with the approved assets and copy. After release, follow the public URL and confirm it serves that revision. For a two-player release, check both official embed URLs, their direct playlist links, and the approved cover on the public page. Return the live link and the relevant preview views, including any feature still pending.
