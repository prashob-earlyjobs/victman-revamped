# Media prompts for placeholder slots

**How to use**

- Generate each prompt in a **separate Gemini chat** (images in Gemini, videos in Veo) so scenes don't bleed into each other.
- Save each result with the **exact filename** given, under `public/media/`. Wiring into the pages comes later.
- Every prompt already carries the style: photoreal, natural light, real Indian settings and people, candid, no text, logos or watermark.
- Aspect notes: Veo outputs 16:9 or 9:16 only, so 4:5 hero videos are generated at 9:16 and cropped to 4:5 (800x1000). For 2:1 banners, generate at 21:9 (or 16:9) and crop to 1024x512.
- Videos are ~8 s, one continuous shot, no cuts.
- Scenes already shot in `public/clips/` (kitchen, kneading dough, sewing machine, kirana shelf, soldering, folding towel) are deliberately not repeated here.

**Totals: 93 slots (79 images, 14 videos).** ✅ = generated and wired. 🟡 = generated and in public/media, but the page has no slot for it yet. ⛔ = skipped, the page has no slot.

---

## /about

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/about-company.jpg` | 4:3, 1024x768 | A small Indian team of four in their late twenties gathered around a wooden table in a sunlit Bengaluru co-working loft, reviewing footage on a laptop next to a head-mounted camera and a field mic. Candid mid-conversation moment, warm afternoon window light, photoreal, no text, logos or watermark. |

### Hero collage

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/about-collage-2.jpg` | 4:3, 1280x960 | A Victaman field coordinator in Mysuru unpacking head-mounted cameras from a padded case onto a cotton durrie. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/about-collage-3.jpg` | 5:4, 1280x1040 | Three contributors of different ages in a Hubballi community hall raising hands during a capture briefing, a coordinator standing in front. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/about-collage-4.jpg` | 16:10, 1280x800 | A reviewer's desk in a Bengaluru office at dusk with a monitor showing a paused first-person clip, a camera rig and a cup of filter coffee beside it. Photoreal, natural light, candid, no text, logos or watermark. |

## /ai-data-collection-india

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/ai-data-collection-india-hero.mp4` (used as the tall tile of the hero collage) | 9:16 → crop 4:5, 800x1000 | Head-cam POV walking through a busy Old Delhi wholesale lane at morning, hands visible holding a small notebook, porters and shopkeepers passing, the camera gently weaving forward past spice sacks and cloth bales. ~8 s single continuous shot, photoreal, natural light, candid, no text, logos or watermark. |

### Hero collage (tall tile is the hero video above)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/ai-data-collection-india-collage-2.jpg` | 4:3, 1280x960 | A Kutch embroidery artisan stitching mirror work on red cloth in a mud-walled bhunga, hands and needle in sharp focus. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/ai-data-collection-india-collage-3.jpg` | 5:4, 1280x1040 | A Tamil schoolteacher reading aloud from a notebook into a phone recorder in a bright classroom in Thanjavur. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/ai-data-collection-india-collage-4.jpg` | 16:10, 1280x800 | Head-cam POV of a Darjeeling tea plucker's hands nipping leaf buds into a basket on a misty slope. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/ai-data-collection-india-collage-5.jpg` | 16:9, 1280x720 | An electric rickshaw stand at a Patna railway station forecourt, drivers chatting beside their vehicles at morning. Photoreal, natural light, candid, no text, logos or watermark. |

## /collection-partners

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/collection-partners-expectations.jpg` | 4:3, 1024x768 | A young woman contributor in a small-town Rajasthan home fitting a head-mounted camera strap while a coordinator beside her adjusts it, both smiling, plain whitewashed wall behind. Photoreal, soft daylight from a doorway, candid, no text, logos or watermark. |
| ✅ `public/media/collection-partners-related.jpg` | 4:3, 1024x768 | Over-the-shoulder view of a partner field lead in Indore checking a phone checklist while three contributors charge camera rigs on a shared table. Photoreal, overcast natural light, candid, no text, logos or watermark. |

### Hero collage (first tile already uses an existing clip still)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/collection-partners-collage-2.jpg` | 4:3, 1280x960 | A college student in Bhubaneswar registering as a contributor on her phone at a canteen table, friends looking over her shoulder. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/collection-partners-collage-3.jpg` | 5:4, 1280x1040 | A small-business owner in a Ludhiana hosiery unit shaking hands with a field coordinator among stacked yarn cones. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/collection-partners-collage-4.jpg` | 16:10, 1280x800 | A field team of five in matching plain jackets loading camera cases into a jeep outside a Nagaland village at morning. Photoreal, natural light, candid, no text, logos or watermark. |

## /data-collection (Capture tabs)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/data-collection-egocentric.mp4` | 16:9, 1280x720 | Head-cam POV of a carpenter in a Kerala workshop planing a teak plank, both hands on the plane, wood shavings curling forward with each stroke, slight natural head movement. ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-collection-exocentric.jpg` | 16:9, 1280x720 | Fixed third-person tripod view of a potter at a wheel in a Khurja courtyard, full body and workspace in frame, clay pots drying on shelves behind. Photoreal, morning side light, candid, no text, logos or watermark. |

### Categories we collect (tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/data-collection-tile-automotive.jpg` | 1:1, 600x600 | Head-cam POV under a raised hatchback in a Pune roadside garage, gloved hands loosening a bolt with a ratchet. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-manufacturing.jpg` | 1:1, 600x600 | Worker at a Ludhiana machine shop lathe, hands guiding a steel bar as bright metal curls off, seen from a slight high angle. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-electronics.jpg` | 1:1, 600x600 | Head-cam POV of a phone repair technician in a Chennai market stall prying open a smartphone with a plastic pick on an anti-static mat. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-logistics.jpg` | 1:1, 600x600 | Warehouse worker in a Bhiwandi godown stacking cardboard cartons onto a hand pallet truck, tall racks behind. Photoreal, daylight through roof sheets, candid, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-construction.jpg` | 1:1, 600x600 | Head-cam POV of a mason laying a brick on fresh mortar with a trowel at a Hyderabad building site. Photoreal, harsh midday sun, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-food-prep.jpg` | 1:1, 600x600 | Hands of a dhaba cook in Punjab slapping dough onto the wall of a tandoor, glow from the clay oven. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-food-processing.jpg` | 1:1, 600x600 | Women in hairnets sorting cashews on a steel table in a Kollam processing unit, close on hands and nuts. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-collection-tile-agriculture.jpg` | 1:1, 600x600 | Head-cam POV of a farmer in Nashik picking ripe tomatoes into a woven basket between green rows. Photoreal, early morning light, no text, logos or watermark. |

## /data-operations

| File | Ratio / size | Prompt |
|---|---|---|
| ⛔ not needed (no hero slot) `public/media/data-operations-hero.mp4` | 9:16 → crop 4:5, 800x1000 | Slow handheld push-in on an operations desk in a Noida office where a reviewer scrubs through a video timeline on a monitor, tags a frame, and passes a labelled SSD to a colleague. ~8 s single continuous shot, photoreal, natural window light, candid, no readable screen text, logos or watermark. |
| ✅ `public/media/data-operations-compare-bg.jpg` | 2:1, 1024x512 | Wide overhead view of a long table covered in neatly labelled head-mounted cameras, battery packs and SD cards being sorted by two pairs of hands. Photoreal, soft even daylight, muted tones (used as a faint background), no text, logos or watermark. |
| ✅ `public/media/data-operations-related.jpg` | 4:3, 1024x768 | QA lead in a Jaipur field office holding up a camera rig to the window to inspect the lens while a colleague logs notes in a paper register. Photoreal, natural light, candid, no text, logos or watermark. |

### Pilot review thumbnails (CheckpointTabs)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/data-operations-pilot-1.mp4` | 16:9, 320x180 | Head-cam POV of a mechanic topping up engine coolant in a Surat two-wheeler garage, hands steady on the bottle. ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-operations-pilot-2.mp4` | 16:9, 320x180 | Head-cam POV of a tailor in Lucknow measuring and marking cloth with chalk on a wooden cutting table. ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-operations-pilot-3.mp4` | 16:9, 320x180 | Head-cam POV that is badly framed and motion-blurred: the wearer looks at the ceiling fan while their hands work out of frame in a dim room (this one is the "Flagged" sample). ~8 s single continuous shot, photoreal, no text, logos or watermark. |
| ✅ `public/media/data-operations-pilot-4.mp4` | 16:9, 320x180 | Head-cam POV of a pharmacist in Kolkata pulling medicine strips from labelled drawers into a paper bag. ~8 s single continuous shot, photoreal, natural light, no readable text, logos or watermark. |
| ✅ `public/media/data-operations-pilot-5.mp4` | 16:9, 320x180 | Head-cam POV of a woman in a Mysuru home washing steel tumblers at an outdoor tap, water splashing over her hands. ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-operations-pilot-6.mp4` | 16:9, 320x180 | Head-cam POV in a crowded Mumbai local train where a stranger's face fills the frame, uncovered and close (this one is the "Flagged" privacy sample). ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |

## /data-security-privacy

| File | Ratio / size | Prompt |
|---|---|---|
| 🟡 `public/media/data-security-privacy-hero.jpg` | 4:5, 800x1000 | A contributor in a Bhopal home reading a printed consent form at a small table, pen in hand, a coordinator sitting across explaining a point. Photoreal, soft daylight, candid, no readable text, logos or watermark. |
| ✅ `public/media/data-security-privacy-redaction-frame.jpg` | 16:9, 1280x720 | Head-cam POV at a bank-style service counter in Ahmedabad: a clerk's face upper-left, a computer screen centre, and a filled paper form on the counter lower-right, all clearly in frame for later blurring. Photoreal, fluorescent and window light, no readable text, logos or watermark. |

## /data-types

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/data-types-languages.mp4` | 16:9, 1280x720 | An elderly man on a Varanasi ghat step speaking animatedly into a handheld recorder held by a young field collector, river and boats softly behind, camera slowly orbiting a few degrees. ~8 s single continuous shot, photoreal, golden morning light, candid, no text, logos or watermark. |
| ✅ `public/media/data-types-related.jpg` | 4:3, 1024x768 | A young woman in Guwahati photographing handwritten notebook pages with a phone on a stand, a stack of notebooks beside her. Photoreal, natural light, candid, no readable text, logos or watermark. |

### Data types (tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/data-types-tile-standard-video.jpg` | 1:1, 600x600 | A small camera on a tripod filming a street vendor making pani puri at a Kolkata roadside cart. Photoreal, evening natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-types-tile-egocentric-video.jpg` | 1:1, 600x600 | Head-cam POV of hands repotting a tulsi plant on a sunny Chennai terrace. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-types-tile-image-data.jpg` | 1:1, 600x600 | A collector photographing produce arranged on a sack at a Shillong market with a smartphone, hands and phone in frame. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/data-types-tile-audio.jpg` | 1:1, 600x600 | A field recorder with a foam windscreen set on a railing at a busy Mumbai railway platform, blurred commuters behind. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/data-types-tile-speech.jpg` | 1:1, 600x600 | A middle-aged woman in a quiet Pune bedroom speaking into a USB mic on a desk, eyes on a printed sheet. Photoreal, soft window light, candid, no readable text, logos or watermark. |
| ✅ `public/media/data-types-tile-indian-language-speech.jpg` | 1:1, 600x600 | Two village women in Odisha seated on a charpai chatting while a phone on a small stand records them. Photoreal, warm afternoon light, candid, no text, logos or watermark. |
| ✅ `public/media/data-types-tile-text.jpg` | 1:1, 600x600 | A student in a Delhi library typing on a laptop with an open reference book beside her, shot from the side. Photoreal, natural light, candid, no readable text, logos or watermark. |
| ✅ `public/media/data-types-tile-handwriting.jpg` | 1:1, 600x600 | Close-up of an elderly man's hand writing in Devanagari with a fountain pen on ruled paper. Photoreal, natural light, the script soft and illegible, no logos or watermark. |

## /faq

| File | Ratio / size | Prompt |
|---|---|---|
| 🟡 `public/media/faq-hero.jpg` | 4:5, 800x1000 | A curious contributor asking a question to a field coordinator outside a community hall in a Haryana village, the coordinator gesturing as she explains. Photoreal, bright natural light, candid, no text, logos or watermark. |
| ✅ `public/media/faq-related.jpg` | 4:3, 1024x768 | A product manager in a Gurugram office on a video call, notebook open, nodding while listening. Photoreal, natural window light, candid, no readable screen text, logos or watermark. |

## /industries

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/industries-hero.mp4` | 16:9, 1600x900 (hero band) | Head-cam POV of a line worker in a Chennai auto plant fitting a door panel onto a moving car body, gloved hands pressing clips into place as the line advances. ~8 s single continuous shot, photoreal, natural and overhead light, no text, logos or watermark. |
| 🟡 `public/media/industries-focus.jpg` | 4:3, 1024x768 | Wide view of a Tiruppur garment factory floor with rows of workers at sewing tables, bolts of coloured fabric in the foreground. Photoreal, daylight through high windows, candid, no text, logos or watermark. |
| ✅ `public/media/industries-related.jpg` | 4:3, 1024x768 | An engineer in a Vadodara chemical plant checking a pressure gauge on a pipe manifold, hard hat and gloves on. Photoreal, natural light, candid, no text, logos or watermark. |

### Industries (tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/industries-tile-automotive-oems.jpg` | 1:1, 600x600 | Quality inspector running a gloved hand along fresh paint on a car body under a light tunnel in a Gurugram plant. Photoreal, candid, no text, logos or watermark. |
| ✅ `public/media/industries-tile-aftermarket.jpg` | 1:1, 600x600 | A mechanic in a Kochi multi-brand workshop aligning a car's headlight with a beam setter. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/industries-tile-two-wheeler.jpg` | 1:1, 600x600 | Head-cam POV of a scooter service mechanic adjusting a chain with a spanner in a Jaipur service bay. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/industries-tile-ev.jpg` | 1:1, 600x600 | An electric auto-rickshaw driver plugging in a charging cable at a Delhi charging stand. Photoreal, daylight, candid, no text, logos or watermark. |
| ✅ `public/media/industries-tile-auto-components.jpg` | 1:1, 600x600 | A worker in a Pimpri forging unit lifting a glowing gear blank with tongs. Photoreal, natural light with forge glow, candid, no text, logos or watermark. |
| ✅ `public/media/industries-tile-heavy-equipment.jpg` | 1:1, 600x600 | Operator's-eye view from inside an excavator cab digging at a Navi Mumbai site, hands on the joysticks. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/industries-tile-discrete-manufacturing.jpg` | 1:1, 600x600 | Hands assembling a ceiling fan motor on a workbench in a Hosur factory. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/industries-tile-process-manufacturing.jpg` | 1:1, 600x600 | Worker in a Gujarat dairy plant opening a valve on a stainless steel milk tank. Photoreal, natural light, candid, no text, logos or watermark. |

## /locations

| File | Ratio / size | Prompt |
|---|---|---|
| ⛔ not needed (no hero slot) `public/media/locations-hero.mp4` | 9:16 → crop 4:5, 800x1000 | Head-cam POV of a collector riding pillion on a scooter through a small Karnataka town at dusk, one hand visible holding a camera bag strap, shops and streetlights sliding past. ~8 s single continuous shot, photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-focus.jpg` | 4:3, 1024x768 | A field coordinator on a Coimbatore textile street handing a camera rig to a weaver at his doorway, handlooms visible inside. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-related.jpg` | 4:3, 1024x768 | A collector in a Siliguri tea garden walking between rows of bushes with a backpack rig, hills in mist behind. Photoreal, soft overcast light, candid, no text, logos or watermark. |

### Locations (tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| 🟡 `public/media/locations-tile-india.jpg` | 1:1, 600x600 | A busy railway foot overbridge at an Indian junction station seen from above, people with bags of every kind crossing. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-maharashtra.jpg` | 1:1, 600x600 | A dabbawala on a Mumbai platform lifting a crate of tiffin boxes onto his head. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-karnataka.jpg` | 1:1, 600x600 | Silk weaver's hands at a handloom in a Ramanagara workshop, bright threads on the loom. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-tamil-nadu.jpg` | 1:1, 600x600 | A woman drawing a rice-flour kolam on a swept doorstep in a Madurai lane at sunrise. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-gujarat.jpg` | 1:1, 600x600 | A diamond polisher in Surat holding a small stone to a spinning wheel, loupe on his eye. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-telangana.jpg` | 1:1, 600x600 | A bangle maker in Hyderabad's old city heating lac bangles over a small flame. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-andhra-pradesh.jpg` | 1:1, 600x600 | Fishermen hauling a net onto a wooden boat on a Visakhapatnam beach at morning. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/locations-tile-kerala.jpg` | 1:1, 600x600 | Head-cam POV of hands steering a small country boat with a pole through a backwater canal near Alappuzha. Photoreal, natural light, no text, logos or watermark. |

## /quality-assurance

| File | Ratio / size | Prompt |
|---|---|---|
| ⛔ not needed (no hero slot) `public/media/quality-assurance-hero.mp4` | 9:16 → crop 4:5, 800x1000 | Close shot of a reviewer's hands in a Pune QA room holding a head-mounted camera, wiping the lens, checking focus on a phone preview, then giving a thumbs-up to someone off frame. ~8 s single continuous shot, photoreal, natural window light, candid, no readable screen text, logos or watermark. |
| ✅ `public/media/quality-assurance-checklist.jpg` | 4:3, 1024x768 | A reviewer ticking boxes on a printed batch checklist on a clipboard, two labelled SD cards and a camera beside it on the desk. Photoreal, soft daylight, candid, no readable text, logos or watermark. |

## /request-data

| File | Ratio / size | Prompt |
|---|---|---|
| 🟡 `public/media/request-data-hero.jpg` | 4:5, 800x1000 | A robotics researcher in a Bengaluru lab watching a robot arm attempt to pick up a cup, notebook in hand, cables and parts on the bench. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/request-data-form.jpg` | 2:1, 1024x512 | Wide shot of two AI engineers at a standing desk in a Hyderabad office sketching a data plan on paper, laptops open, plants by the window. Photoreal, natural light, candid, no readable text, logos or watermark. |
| ✅ `public/media/request-data-brief.jpg` | 4:3, 1024x768 | Top-down view of a table with a printed project brief, a head-mounted camera, a lapel mic and a coffee cup, two pairs of hands pointing at the page. Photoreal, natural light, candid, no readable text, logos or watermark. |
| ✅ `public/media/request-data-related.jpg` | 4:3, 1024x768 | A founder in a small Chennai startup office reviewing a sample video on a laptop with a colleague leaning in. Photoreal, natural light, candid, no readable screen text, logos or watermark. |

## /solutions

| File | Ratio / size | Prompt |
|---|---|---|
| ⛔ not needed (no hero slot) `public/media/solutions-hero.mp4` | 9:16 → crop 4:5, 800x1000 | Head-cam POV of a warehouse picker in Gurugram scanning a shelf, reaching in with both hands to pull out a boxed item and placing it in a tote. ~8 s single continuous shot, photoreal, natural light, no text, logos or watermark. |

### Solution clusters (orbit tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/solutions-cluster-visual-data.jpg` | 1:1, 400x400 | A photographer's hands holding a mirrorless camera framing a crowded Jaipur bazaar. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/solutions-cluster-everyday-life.jpg` | 1:1, 400x400 | A father in a Lucknow home tying his daughter's school shoes at the door. Photoreal, morning light, candid, no text, logos or watermark. |
| ✅ `public/media/solutions-cluster-speech-audio.jpg` | 1:1, 400x400 | A radio-style interview on a Kochi bench, one man holding a mic toward a fisherwoman mid-sentence. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/solutions-cluster-robotics.jpg` | 1:1, 400x400 | A person in a Bengaluru lab teleoperating a robot gripper with a handheld controller, gripper closing on a cup. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/solutions-cluster-household.jpg` | 1:1, 400x400 | Head-cam POV of hands hanging wet clothes on a balcony line in a Mumbai chawl. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/solutions-cluster-office-docs.jpg` | 1:1, 400x400 | A clerk in a government-style office in Patna stamping and filing paper forms into a cloth-bound folder. Photoreal, natural light, candid, no readable text, logos or watermark. |
| ✅ `public/media/solutions-cluster-transport.jpg` | 1:1, 400x400 | A bus conductor in Bengaluru punching a ticket while holding the overhead rail on a moving city bus. Photoreal, natural light, candid, no readable text, logos or watermark. |
| ✅ `public/media/solutions-cluster-dexterous.jpg` | 1:1, 400x400 | Head-cam POV of fingers threading a needle and stringing jasmine flowers into a garland. Photoreal, natural light, no text, logos or watermark. |

## /tasks

| File | Ratio / size | Prompt |
|---|---|---|
| 🟡 `public/media/tasks-focus.jpg` | 4:3, 1024x768 | A busy multi-bay car service centre in Ahmedabad seen from a mezzanine, mechanics working on four cars at once. Photoreal, natural light, candid, no text, logos or watermark. |

### Tasks (tiles)

| File | Ratio / size | Prompt |
|---|---|---|
| ✅ `public/media/tasks-tile-battery.jpg` | 1:1, 600x600 | Head-cam POV of gloved hands lifting a car battery out of an engine bay. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-brake-service.jpg` | 1:1, 600x600 | Mechanic's hands sliding a new brake pad into a caliper beside an exposed rotor. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-hand-drying.jpg` | 1:1, 600x600 | Car washer in an Indore wash bay buffing a wet bonnet with a microfibre cloth. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-interior-vacuum.jpg` | 1:1, 600x600 | Head-cam POV of a vacuum nozzle cleaning the footwell under a car seat. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-oil-change.jpg` | 1:1, 600x600 | Engine oil pouring from a jug through a funnel into an engine, hands steadying it. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-tyre-mount.jpg` | 1:1, 600x600 | A tyre shop worker levering a tyre onto a rim with a tyre changer machine in a Nagpur roadside shop. Photoreal, natural light, candid, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-tyre-pressure.jpg` | 1:1, 600x600 | Head-cam POV of a hand pressing an air gauge onto a tyre valve at a petrol pump. Photoreal, natural light, no text, logos or watermark. |
| ✅ `public/media/tasks-tile-wheel-balancing.jpg` | 1:1, 600x600 | A technician clipping a balancing weight onto a wheel mounted on a balancing machine. Photoreal, natural light, candid, no text, logos or watermark. |

## /data-collection (hero band, replaces the kneading clip)

| File | Ratio / size | Prompt |
|---|---|---|
| `public/media/data-collection-hero.mp4` + `data-collection-hero.jpg` (first frame) | 16:9, 1920x1080, ~8 s | First-person view from a head-mounted camera of a mechanic in a small Pune two-wheeler workshop tightening a bolt on a scooter wheel with a ratchet, both hands visible, tools laid out on a cloth, warm daylight from the open shutter, slight natural head movement, one continuous shot, photoreal, no text, logos or watermark. |

## /industries (hero, replaces industries-hero.mp4)

| File | Ratio / size | Prompt |
|---|---|---|
| `public/media/industries-hero-v2.mp4` + `industries-hero-v2.jpg` (first frame) | 16:9, 1920x1080, ~8 s | First-person view from a head-mounted camera of a worker in a Chennai auto-parts factory picking up a machined metal bracket from a blue bin with the left hand and scanning its barcode label with a handheld scanner in the right hand; the scanner beeps and a small green light shows. Steady, physically plausible hand motion, one continuous shot, fluorescent factory light, photoreal, no text, logos or watermark. |
