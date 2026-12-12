Sphere website: text-free demo videos (brief 2, 12 Dec 2026)

WHAT IS IN THIS FOLDER
- sphere-D1 ... D7-textfree.mp4, sphere-F1-framing-textfree.mp4
  The eight demo videos with no words in them. 1080x1920, 30 fps.
- The same eight files ending in -rtl.mp4
  Mirrored for right-to-left pages (Arabic). Same timings.
- poster-<id>.jpg and poster-<id>-rtl.jpg
  The still image to show before each video plays.
- sphere-demo-strings.en.json
  English master strings: captions, step times, alt text, symbol labels.
  This file is the source for all words around the videos. Translate it like every other string file.

WHAT CHANGED
1. No words inside any video. Chat text is shown as soft lines. Buttons are icons.
   Captions, "Step n of N", "Animated illustration" and "Shown faster than real time" now come from the strings file.
   The video shows only a step bar and a fast-forward symbol.
2. One set of videos works in every language. A mirrored set serves right-to-left pages.
3. D6 now shows the real folder structure: Download > Sphere > account > project folders.
   New captures go into their project folder. The "Uncertain project's capture" folder is shown with a dashed outline.
4. F1 (Framing) shows no toast text. A check and a folder icon confirm the copy.
   The caption for that step waits for the real app string from dev (marked in the strings file).
5. The end cards are gone. They had text and a Google Play line. Use the "tagline" strings on the page if you want them.

HOW TO USE THEM ON THE PAGE
- Pick the -rtl file when the page direction is right-to-left.
- Show the step caption under the video. Change it on the video's timeupdate event, using the step times in the strings file.
- Show the "faster" badge text when the time is inside a "faster" range.
- Set the alt text from the strings file as the video's accessible label.
- Reduced motion: show the poster and list the step captions as text.
- Retire the old videos (D1 to D7 with captions) and the first framing video and stills, because they contain English text.

OPEN POINTS
- The initial on the sphere stays a single Latin letter (A, or Y in F1). It is the invented user's initial, not a word. An Arabic-letter version can be made later if you want.
- The interactive preview on staging still uses English chat lines in its HTML. Either translate those strings, or switch it to the same soft-line style, so nothing needs translating.
- The staging Framing card still shows an invented toast. Replace it with the real app string from 0.10.4.

All content is invented. No frame comes from the real app or from real chats.
