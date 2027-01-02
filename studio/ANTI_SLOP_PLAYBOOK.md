# ShotToReel Anti-Slop Video Playbook

> Internal studio production spec for cutting fun, human, scroll-stopping 9:16 Meta Reels for boats, golf carts, powersports/UTVs, RVs/camper vans, and tractors.  
> **Never expose internal tooling or automation jargon on public pages.**

---

## 1. Why the Current `flow-*.mp4` Reels Feel Template-Stamped

Audit of the 5 live screening room posters (`flow-boat`, `flow-golf-cart`, `flow-utv`, `flow-rv`, `flow-tractor`):

1. **Identical visual skeleton on every reel** — same top-left yellow-dot dealer pill, same 4-segment bar, same yellow tag pill, same stacked condensed white + yellow headline in the bottom-left.
2. **Staccato AI-slop copy rhythm (`X. Y. Z.`)**:
   - `LAKE DAYS START HERE.`
   - `LIFTED. LOUD. READY NOW.`
   - `SEND IT. SAVE BIG.`
   - `PACK UP. DISAPPEAR.`
   - `ONE TRACTOR. ONE PAYMENT.`
3. **Price/offer arrives with generic brochure energy** instead of being the punchline after a human hook.
4. **Sterile audio bed** — missing real ambient room tone, handling sounds, and tactile cut foley (shutter click, paper slap, engine thump, wake splash).

---

## 2. Hard Rules (Every Future Render Must Pass)

- **No two reels in the same pack share the same format.** Rotate through the 5 formats in `studio/reel-formats.json`.
- **Ban staccato slogan filler.** Banned patterns:
  - `X. Y. Z.` three-word slogans
  - `START HERE.`, `READY NOW.`, `ELEVATE YOUR...`, `GAME CHANGER`, `UNLEASH`, `BUILT DIFFERENT`, `EPIC`, `NEXT LEVEL`
  - Fake urgency (`ONLY 1 LEFT` when the lot has 20)
- **Hook in 0.0–1.5s with human tension, humor, or blunt honesty.** Never open on a logo card or a slow fade-in.
- **Delay the price until Beat 3 (6.0–9.0s).** Show the unit and earn the laugh/want FIRST; let the monthly payment or rebate land as the punchline.
- **One idea per reel.** One unit, one memorable angle, one clear next step.
- **Sound-off legible + sound-on rewarding.**
  - Bold captions kept inside Meta 9:16 safe zones (top >= 220px, bottom >= 340px, right >= 120px clear).
  - Never leave synthetic clips silent: strip thin generator audio and rebuild from:
    1. Real ambient texture at `-24 dB` (water lap, gravel crunch, engine idle, wind, shop hum)
    2. Tactile foley on every visual hit (camera shutter, masking-tape peel, thermal receipt tear, low sub-thump)
    3. Commercially cleared groove bed ducked `-8 dB` under any VO or hero sound effect
- **One consistent camera look per reel.**
  - Add `5–8%` subtle film grain across every shot (breaks plastic sharpness and hides micro-artifacts)
  - Pull oversaturated highlights down `8–12%`
  - Apply ONE shared LUT/grade across all clips in the reel so it looks shot on one phone by one human.
- **Pacing & motion variety.**
  - Average shot length `1.1–2.0s` (never hold a static zoom past `2.4s`)
  - Alternate wide action shots with tight tactile macro shots (diamond-stitched seat, wake spray, shock coil, wood galley, loader bucket latch)
  - Use speed ramps synced to beat hits instead of uniform Ken Burns drift.
- **Brand visual guardrails:** Light `#F8FAFC`/`#FFFFFF`, Deep Ink `#0B1120`, Electric Cobalt `#1D5BFF`, Signal Amber `#F59E0B` accent only. Zero purple/violet, zero emojis, zero sparkles, zero italic/serif fonts.

---

## 3. The 5 Non-Slop Edit Formats

| ID | Format Name | Visual Signature | Best Verticals | Signature Foley |
| --- | --- | --- | --- | --- |
| `pov-caption` | **Deadpan POV Caption** | Clean native white rounded caption bar centered upper-third; minimal UI; blunt human joke | Boats, RVs, Golf Carts | Phone notification pop + real ambient audio |
| `paper-spec` | **Tactile Spec Sheet** | Off-white torn-edge / drafted spec card tilted `-2deg` with dashed border, mono ticks, cobalt stamp | Tractors, UTVs, Boats | Heavy paper slap + pencil/marker tick + stamp thud |
| `receipt-drop` | **Thermal Receipt Drop** | Crisp vertical receipt strip animating line-by-line items (`Fun: High`, `Excuses: 0`) ending in monthly payment | Golf Carts, Tractors, RVs | Thermal printer zip + register ding |
| `beat-match` | **Beat Match-Cut** | Bold top chapter counter (`01 / 02 / 03`), sharp whip/match cuts synced to bass hits, cobalt progress pulse | UTVs, Boats | Sub-bass hit + engine/splash riser + camera shutter |
| `honest-talk` | **Straight-Talk Honesty** | Deadpan bold headline card calling out the obvious buyer objection + clean rebate/APR rubber stamp | Tractors, RVs, UTVs | Vinyl scratch pause + clean stamp click |

---

## 4. Production Checklist Before Delivering to a Dealer

- [ ] Does the first frame stop a thumb on mute in under 1.5 seconds?
- [ ] Could a real salesperson actually say this hook out loud without cringing?
- [ ] Is this format visually different from the last reel delivered to the same dealer?
- [ ] Is the price/payment held back as the payoff (not dumped on frame 1)?
- [ ] Are ambient bed (`-24 dB`) and cut foley layered cleanly over the music?
- [ ] Is subtle film grain (`5–8%`) unifying every shot?
- [ ] Are all text elements clear of Instagram/Facebook UI buttons and captions?
- [ ] Are both `1080x1920` (9:16) and `1080x1350` (4:5) exports rendered with zero purple, zero emojis, and zero serif/italic type?
