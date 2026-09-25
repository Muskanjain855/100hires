// Ready-to-paste copy for the Begum Beliya Oct–Dec 2026 calendar.
// Every [fill: ...] must be replaced with a real detail before posting.
const SIG = "Begum Beliya · Ahimsa silk, handwoven in Chanderi & Maheshwar, Madhya Pradesh";
const NAV = (n, colour, date, goddess, tip, saree) => ({
  d: date.iso, day: date.label, p: "IG", f: "Reel", t: `Navratri Day ${n}: ${colour}`,
  c: [
    ["On-screen text", `Navratri Day ${n} · ${colour} · ${date.short}\nMaa ${goddess}\n[drape in 3 moves]\n${saree}\nTomorrow: ${date.next}`],
    ["Caption", `Day ${n} of Navratri. The colour is ${colour.toLowerCase()}, for Maa ${goddess}.\n\n${tip}\n\nSaree: ${saree}\nTomorrow's colour: ${date.next}. Comment below if you're wearing it too.\n\n${SIG}`],
    ["Hashtags", `#navratri2026 #navratricolours #${colour.toLowerCase().replace(/\s/g, "")}saree #handloomsaree #ahimsasilk`]
  ]
});

window.POSTS = [
/* ───────────── WEEK 1 · The Ahimsa launch ───────────── */
{d:"2026-09-29",day:"Tue 29 Sep",p:"IG",f:"Reel · Trial first",t:"Teaser: most silk is made by boiling the worm",c:[
["On-screen text",`[0–2s, black screen] Most silk is made by boiling the silkworm inside its cocoon.
[2–5s, pile of cocoons] It takes thousands of cocoons to make one silk saree.
[5–9s, one empty cocoon] Ours waits for the moth to leave.
[9–12s, logo] Begum Beliya · Ahimsa silk · 2 October`],
["Caption",`Most people who love silk have never been told how it's made.

In conventional silk, the cocoon is boiled or steamed with the silkworm still inside, so one long, unbroken thread can be reeled off it.

Ahimsa silk waits. The moth comes out and flies away. Only then is the empty cocoon spun into yarn.

On 2 October, Gandhi Jayanti, we're telling the whole story, from cocoon to loom to your wardrobe. Turn on post notifications so you don't miss it.

${SIG}`],
["Hashtags","#ahimsasilk #peacesilk #handloomsaree #sustainablefashionindia #chanderi"],
["Audio","Original audio: a low loom rhythm or silence. No trending song."]]},

{d:"2026-09-30",day:"Wed 30 Sep",p:"LI",f:"Founder post · pin it",t:"Why I named an ethical silk label \"Begum\"",c:[
["Post",`People ask me why a label about non-violence is called "Begum".

A Begum is a queen. She dresses with care, she knows where her things come from, and she expects them to last a lifetime.

That's the woman I wanted to build for. It's also the standard I wanted our supply chain to meet.

I started Begum Beliya in Balaghat, Madhya Pradesh, in [fill: year]. Our sarees are woven by hand in Chanderi and Maheshwar, two towns with centuries of weaving behind them and GI tags to protect it.

What changed everything for me was learning how conventional silk is made: the cocoon is boiled with the silkworm still inside. [fill: one or two lines on where you were when you learned this and how it felt.]

Ahimsa silk takes a different route. The moth is allowed to come out, and only the empty cocoon is spun. It's slower, the yarn behaves differently on the loom, and it costs more to work with. We think it's worth it.

So Begum Beliya is my attempt to answer one question: can Indian luxury be both royal and kind?

From this week, I'll share what building this brand actually looks like: the weavers, the costs, the mistakes and the numbers.

If you work in fashion, sustainability or D2C, tell me what you'd want to know.

#Handloom #SustainableFashion #WomenInBusiness #MadeInIndia`]]},

{d:"2026-10-01",day:"Thu 1 Oct",p:"NL",f:"Issue #1",t:"Begum ki Chitthi #1: Why we'll never kill a silkworm",c:[
["Subject","Why we'll never kill a silkworm"],
["Preview text","The first letter from Balaghat, and the story behind our silk."],
["Body",`Namaste,

This is the first Begum ki Chitthi, a letter I'll send every other Thursday. There won't be sale countdowns. There will be stories from our looms, one useful thing to learn, and one look we love.

KAHANI · The story
[fill: 2–3 lines on the day you first learned how silk is made. Where were you, and who told you?]

Here's what I learned. To make conventional silk, cocoons are boiled or steamed with the pupa still inside. That keeps the thread in one long, unbroken filament, and it's why mulberry silk shines the way it does. It also means thousands of cocoons, each with a life inside, go into a single saree.

Ahimsa silk takes another path. The moth is allowed to finish its life cycle and leave the cocoon. Only then is the empty shell used. Because the moth breaks the filament on its way out, the fibre is shorter and has to be spun instead of reeled. That gives it a softer, more matte texture.

That trade-off, a little less shine for a lot less harm, is the whole idea behind Begum Beliya.

SEEKHO · Learn one thing
Three silks in three lines:
• Mulberry silk: reeled from boiled cocoons. Long filament, high shine.
• Eri silk: from silkworms that feed on castor leaves, and the moth leaves first. Matte, warm and soft. "Eri" comes from the Assamese word for castor.
• Ahimsa (peace) silk: any silk where the moth is allowed to come out before the cocoon is used.

PEHNO · Wear this
[fill: launch saree name]. Handwoven in [fill: Chanderi or Maheshwar], [fill: colour and one detail].
[Shop link]

KARIGAR · Meet the maker
[fill: spinner or weaver name] has [fill: one line on their work and how many years they've been at it].

AAPKI BAARI · Your turn
Did you know how silk was made before today? Hit reply and tell me. I read every answer.

With love from Balaghat,
Muskaan
Founder, Begum Beliya`]]},

{d:"2026-10-02",day:"Fri 2 Oct",p:"IG",f:"Reel + Collab · launch",t:"Cocoon Cam: The moth left. Then we made your saree.",c:[
["On-screen text",`This is a silk cocoon.
Inside, a moth is getting ready to leave.
[timelapse] We wait.
The moth flies away.
Then the empty cocoon is spun into yarn…
…and woven by hand in Chanderi & Maheshwar.
0 silkworms harmed. Happy Gandhi Jayanti.`],
["Voiceover (Hinglish, optional)",`Aaj Gandhi Jayanti hai, ahimsa ka din. Toh aaj hum aapko dikhate hain ki hamari silk kaise banti hai. Kokoon ko ubaala nahi jaata. Hum intezaar karte hain, jab tak moth khud bahar na nikal jaaye. Uske baad hi yeh khaali kokoon dhaaga banta hai, aur phir Chanderi aur Maheshwar ke kargha par saree.`],
["Caption",`The moth left. Then we made your saree.

Today is Gandhi Jayanti, a day about ahimsa, or non-violence. So today we're showing you how our silk is made:

1. The silkworm spins its cocoon.
2. We wait for the moth to come out and fly away.
3. The empty cocoons are cleaned and spun into yarn.
4. Weavers in Chanderi and Maheshwar turn that yarn into sarees on handlooms.

No cocoon is boiled with a life inside. That's what Ahimsa silk means.

Send this to someone who loves silk. Most people have never seen this.

${SIG}`],
["Hashtags","#ahimsasilk #gandhijayanti #peacesilk #handloom #crueltyfreefashion"],
["Note","Before posting, confirm whether your yarn is eri or another peace silk, and adjust step 1 to match. Invite your spinner or a sustainability creator as a Collab."]]},

{d:"2026-10-02",day:"Fri 2 Oct",p:"YT",f:"Long video · 10 min",t:"How Ahimsa silk is made, from cocoon to saree",c:[
["Title","How Ahimsa Silk Is Made | Cocoon to Handloom Saree | अहिंसा सिल्क कैसे बनता है"],
["Description",`Most silk is made by boiling the cocoon with the silkworm still inside. Ahimsa silk waits for the moth to leave. In this film we follow Ahimsa silk from cocoon to handloom saree, and visit weavers in Chanderi and Maheshwar, Madhya Pradesh.

Chapters
00:00 Why we made this video
01:00 How conventional silk is made
02:30 What makes silk "Ahimsa"
04:00 The cocoon and the moth
05:30 Spinning the yarn by hand
07:00 On the loom in Chanderi and Maheshwar
09:00 How to care for Ahimsa silk
10:00 Where to buy

Shop: [link]
Newsletter, Begum ki Chitthi: [link]
Instagram: @labelbegumbeliya

#AhimsaSilk #PeaceSilk #HandloomSaree`],
["Tags","ahimsa silk, peace silk, eri silk, how silk is made, cruelty free silk, ahimsa silk saree, chanderi saree, maheshwari saree, handloom saree, अहिंसा सिल्क"],
["Script outline",`1. Hook (0:00): "Every silk saree you own probably cost thousands of lives. This one didn't." Show an empty cocoon in your palm.
2. Muskaan to camera: who you are, and why Balaghat to Chanderi.
3. Conventional silk explained simply: cocoon, boil, reel. Use illustrations, not graphic footage.
4. Ahimsa silk: wait for the moth, then use the empty cocoon, which gives a shorter fibre that has to be spun. Explain why it feels more matte.
5. Spinning footage with the spinner's name and a one-line quote from them.
6. The loom: Chanderi (sheer, butis) and Maheshwar (crisp, reversible border). Give real hours per saree [fill].
7. Care: dry clean for the first wash, store in muslin, refold every few months.
8. Close: "Royal Indian handloom, made without harming a single silkworm." Point to the link and the newsletter.`],
["Pinned comment","What surprised you most about how silk is made? We read every comment, and the best questions become our next video."]]},

{d:"2026-10-03",day:"Sat 3 Oct",p:"IG",f:"Reel",t:"Burn test: is your silk real?",c:[
["On-screen text",`Is your silk actually silk? Let's burn a thread.
Polyester: melts, drips, black smoke. Leaves a hard bead. Smells like plastic.
Real silk: burns slowly and goes out on its own. Smells like burning hair. The ash crushes into powder.
Ahimsa silk: same result. It's real silk, made without killing.
Save this before your next saree purchase.`],
["Caption",`The 20-second test every saree buyer should know.

How to do it safely:
• Pull one thread from an inside seam or the loose end of the pallu. Never burn the saree itself.
• Hold it with tweezers over a steel plate, away from anything flammable.
• Light the end and watch, smell and touch the ash once it's cool.

What you'll see:
🔥 Polyester melts and drips, gives black smoke, smells like plastic and leaves a hard bead.
🔥 Silk burns slowly, often goes out when you take the flame away, smells like burnt hair and leaves soft ash that crushes to powder.

One tip most people miss: Chanderi and Maheshwari sarees are often silk and cotton together. Test a warp thread and a weft thread separately. Cotton smells like burning paper and leaves grey, feathery ash.

Send this to the person in your family who buys the sarees.

${SIG}`],
["Hashtags","#puresilktest #howtoidentifysilk #silksaree #handloomsaree #ahimsasilk"],
["Note","Film against a black background with tweezers and a steel plate. Keep a glass of water in frame so viewers can see the setup is safe."]]},

{d:"2026-10-04",day:"Sun 4 Oct",p:"FB",f:"Photo album · 6 images",t:"Ahimsa is also a fabric",c:[
["Post",`अहिंसा सिर्फ़ एक विचार नहीं है। यह एक कपड़ा भी हो सकता है।

आम रेशम बनाने के लिए कोकून को अंदर के कीड़े समेत उबाला जाता है। अहिंसा सिल्क में हम इंतज़ार करते हैं, जब तक मॉथ खुद बाहर न निकल जाए। उसके बाद ही खाली कोकून से धागा काता जाता है।

गांधी जयंती के इस हफ़्ते, ये 6 तस्वीरें देखिए, कोकून से लेकर चंदेरी और महेश्वर के करघे तक।

—
Ahimsa isn't only an idea. It can be a fabric too. Conventional silk is made by boiling cocoons with the silkworm inside. With Ahimsa silk, we wait for the moth to leave on its own, and only then is the empty cocoon spun into thread.

Share this with someone who loves silk sarees.
${SIG}`],
["Photo captions",`1. The cocoon. खाली कोकून, मॉथ के निकलने के बाद।
2. The yarn. हाथ से काता गया धागा।
3. Chanderi. चंदेरी का करघा।
4. Maheshwar. नर्मदा किनारे महेश्वर।
5. The weaver. [fill: weaver name], [fill: years] साल से बुनाई।
6. The saree. [fill: saree name]।`]]},

/* ───────────── WEEK 2 · Two towns, one state ───────────── */
{d:"2026-10-05",day:"Mon 5 Oct",p:"IG",f:"Reel · original audio",t:"60 seconds of a Chanderi loom",c:[
["On-screen text",`Turn your sound on.
This is 60 seconds on a Chanderi handloom.
In one hour, [fill: weaver name] weaves about [fill] cm.
One saree takes [fill] days.
Still wondering why handloom costs more?`],
["Caption",`No music this time. Just the loom.

That clack-and-thud you're hearing is the sound of a Chanderi saree being made by hand. The shuttle carries the weft across, the beater packs it tight, and the weaver's feet change the shed. Then it happens again, thousands of times.

[fill: weaver name] has been weaving for [fill] years. At this pace, one saree takes [fill] days.

A powerloom can make the same length in [fill: hours or minutes]. That's the difference you pay for, and it's also why a handloom saree looks alive up close.

Watch it to the end, then tell us: have you ever heard a loom in person?

${SIG}`],
["Hashtags","#chanderi #handloom #weaving #asmr #handloomsaree"]]},

{d:"2026-10-06",day:"Tue 6 Oct",p:"LI",f:"Founder post",t:"What a GI tag protects, and what it doesn't",c:[
["Post",`A GI tag on a saree is a promise. Most buyers don't know what that promise covers.

Chanderi fabric received its Geographical Indication in 2005. Maheshwari followed in 2010.

What a GI tag protects:
→ The name. Only fabric from the defined region, made by the traditional method, can legally be sold as "Chanderi" or "Maheshwari".

What it doesn't do on its own:
→ Stop copies sold under vague names like "Chanderi-style" or "Chanderi look".
→ Prove that the piece in front of you was handwoven.
→ Get checked by most online marketplaces.
→ Get asked about by most buyers.

What helps: the India Handloom Brand and Handloom Mark schemes, weaver names on product tags, and brands willing to say exactly where and by whom a piece was made.

At Begum Beliya, we [fill: what you actually do, e.g. put the weaver's name and town on every tag].

Question for textile people: what's the best proof of authenticity you've seen a brand offer?

#Handloom #GITag #Chanderi #Maheshwari #SustainableFashion`]]},

{d:"2026-10-07",day:"Wed 7 Oct",p:"IG",f:"Carousel · 8 slides",t:"Chanderi or Maheshwari? 6 ways to tell them apart",c:[
["Slides",`1 · Chanderi or Maheshwari? 6 ways to tell them apart. (Save this.)
2 · WHERE. Chanderi: a hill town in Ashoknagar district. Maheshwari: Maheshwar, on the banks of the Narmada in Khargone district. Both are in Madhya Pradesh.
3 · FEEL. Chanderi is sheer, almost see-through, and feather-light. Maheshwari is a little heavier, with a crisp, smooth feel.
4 · MOTIFS. Chanderi is known for butis, small woven motifs such as coins, flowers and peacocks, often in zari. Maheshwari leans towards stripes, checks and plain bodies.
5 · BORDER. Many Maheshwari sarees have a reversible border, called the bugdi, so they can be worn either side out.
6 · HISTORY. Chanderi weaving goes back centuries and flourished under royal patronage. Maheshwari weaving was established in the 18th century under Ahilyabai Holkar.
7 · GI TAG. Chanderi: 2005. Maheshwari: 2010.
8 · Now you'll never mix them up. Send this to the friend who always asks "which one is this?" Featured: [fill: Lilac Luxe or product name].`],
["Caption",`Both come from Madhya Pradesh, and both are silk and cotton classics, but they are not the same saree.

Swipe through the 6 differences. Then test yourself: is the saree on slide 8 Chanderi or Maheshwari? Answer in the comments.

We weave in both towns, so you'll see a lot of both here.

${SIG}`],
["Hashtags","#chanderisaree #maheshwarisaree #handloomsaree #madhyapradesh #sareelove"]]},

{d:"2026-10-08",day:"Thu 8 Oct",p:"LI",f:"Company page · PDF carousel",t:"Meet the two towns we weave in",c:[
["Post",`Every Begum Beliya piece is woven in one of two towns in Madhya Pradesh.

Chanderi: a fort town where weaving flourished under royal patronage. Known for sheer, light fabric and woven butis. GI-tagged in 2005.

Maheshwar: a temple town on the Narmada, where Ahilyabai Holkar settled weavers in the 18th century. Known for crisp silk-cotton and reversible borders. GI-tagged in 2010.

The PDF has both towns in pictures, plus the people who weave for us there.

#Handloom #MadhyaPradesh #Chanderi #Maheshwar #CraftEconomy`],
["PDF slide text",`1 · Two towns. One state. Every thread.
2 · Chanderi · Ashoknagar district · GI 2005
3 · Sheer, light, woven butis
4 · Maheshwar · on the Narmada · GI 2010
5 · Crisp silk-cotton, reversible border
6 · Our weavers: [fill: number] families across both towns
7 · begumbeliya.com`]]},

{d:"2026-10-09",day:"Fri 9 Oct",p:"IG",f:"Reel",t:"Navratri teaser: 9 days, 9 handwoven drapes",c:[
["On-screen text",`9 days. 9 colours. 9 handwoven drapes.
11 Oct · Orange
12 · White
13 · Red
14 · Royal Blue
15 · Yellow
16 · Green
17 · Grey
18 · Purple
19 · Peacock Green
Which day is yours?`],
["Caption",`Navratri starts on Sunday, 11 October, and we'll post a drape every day in that day's colour, all woven by hand in Chanderi and Maheshwar.

Save this post so you have the colour list for all 9 days, and comment the colour you're most excited to wear.

${SIG}`],
["Hashtags","#navratri2026 #navratricolours #navratrioutfit #handloomsaree #chanderi"]]},

{d:"2026-10-10",day:"Sat 10 Oct",p:"FB",f:"Photo album",t:"Navratri 2026 colour guide, with dates",c:[
["Post",`नवरात्रि 2026 के 9 रंग 🌸 इस पोस्ट को सेव करें और अपने परिवार के ग्रुप में भेजें।

11 अक्टूबर · नारंगी · माँ शैलपुत्री
12 अक्टूबर · सफ़ेद · माँ ब्रह्मचारिणी
13 अक्टूबर · लाल · माँ चंद्रघंटा
14 अक्टूबर · रॉयल ब्लू · माँ कूष्मांडा
15 अक्टूबर · पीला · माँ स्कंदमाता
16 अक्टूबर · हरा · माँ कात्यायनी
17 अक्टूबर · ग्रे · माँ कालरात्रि
18 अक्टूबर · बैंगनी · माँ महागौरी
19 अक्टूबर · मोरपंखी हरा · माँ सिद्धिदात्री
20 अक्टूबर · दशहरा

—
Navratri 2026 colours, 11–19 October: Orange, White, Red, Royal Blue, Yellow, Green, Grey, Purple, Peacock Green. Every day we'll post a handwoven Chanderi or Maheshwari drape in that day's colour.

${SIG}`]]},

NAV(1,"Orange",{iso:"2026-10-11",label:"Sun 11 Oct",short:"11 Oct",next:"White"},"Shailaputri",
 "Orange is the hardest Navratri colour to get right in silk because it can look flat. Handloom helps: the slight unevenness of a hand-thrown weft gives orange depth. Pair it with a deep pink or magenta blouse instead of matching exactly.",
 "[fill: saree name], handwoven in [fill: town]"),

/* ───────────── WEEK 3 · Navratri ───────────── */
NAV(2,"White",{iso:"2026-10-12",label:"Mon 12 Oct",short:"12 Oct",next:"Red"},"Brahmacharini",
 "White is the most honest colour in handloom, because every flaw shows. Hold the saree up to the light: small, even irregularities in the weave are the mark of a handloom. A perfectly uniform surface usually means a powerloom. Style it with a red or gold blouse.",
 "[fill: ivory Chanderi with zari butis]"),
NAV(3,"Red",{iso:"2026-10-13",label:"Tue 13 Oct",short:"13 Oct",next:"Royal Blue"},"Chandraghanta",
 "Before your first wash, check whether the red dye runs: dab a damp white cloth on an inside corner. If colour comes off, dry clean only. Red is the colour most likely to bleed, so this one test can save the saree.",
 "[fill: red saree name]"),
NAV(4,"Royal Blue",{iso:"2026-10-14",label:"Wed 14 Oct",short:"14 Oct",next:"Yellow"},"Kushmanda",
 "Royal blue looks best in Maheshwari's crisp weave, and it goes well with silver or oxidised jewellery instead of gold. Keep the blouse simple and let the border do the work.",
 "[fill: blue Maheshwari name]"),
NAV(5,"Yellow",{iso:"2026-10-15",label:"Thu 15 Oct",short:"15 Oct",next:"Green"},"Skandamata",
 "Yellow in a sheer Chanderi catches light like nothing else. The trick is to drape it over a slightly darker petticoat, like mustard or ochre, so it doesn't turn see-through in photos.",
 "[fill: yellow saree name]"),
NAV(6,"Green",{iso:"2026-10-16",label:"Fri 16 Oct",short:"16 Oct",next:"Grey"},"Katyayani",
 "Green is a special one for us. Eri silkworms feed on castor leaves, so green is the colour of the plant behind a lot of Ahimsa silk. Wear it with gold and a small bindi.",
 "[fill: green saree name]"),
NAV(7,"Grey",{iso:"2026-10-17",label:"Sat 17 Oct",short:"17 Oct",next:"Purple"},"Kalaratri",
 "Grey is the most underrated Navratri colour. Ahimsa silk's soft, matte finish makes grey look rich instead of dull. Add a contrast blouse in pink or mustard for the evening.",
 "[fill: grey saree name]"),
NAV(8,"Purple",{iso:"2026-10-18",label:"Sun 18 Oct",short:"18 Oct",next:"Peacock Green"},"Mahagauri",
 "Today's saree is Lilac Luxe, one of our favourites. Lilac is a softer purple that works in daylight and at a pandal at night. Pair it with pearls.",
 "Lilac Luxe"),

{d:"2026-10-13",day:"Tue 13 Oct",p:"LI",f:"Founder post",t:"What Navratri means for a weaver's order book",c:[
["Post",`Every year, a handloom weaver's income is decided in a few weeks.

Navratri, Dussehra, Karwa Chauth and Diwali all fall within about a month. For many weaving families, this season brings in [fill: share, e.g. "a third"] of the year's orders.

Here's what that looks like on the ground for the weavers we work with:
→ Orders for the festive season are placed [fill: how many] months ahead.
→ A single Chanderi saree takes [fill] days on the loom.
→ So a weaver can finish about [fill] sarees in the run-up to the season. There's no way to "scale up" in October.

That's why last-minute festive demand usually gets met by powerloom copies, not handloom.

What we're changing: [fill: e.g. placing festive orders by July, paying advances].

If you buy handloom for the festive season, the kindest thing you can do is buy early.

#Handloom #Navratri #CraftEconomy #SustainableFashion`]]},

{d:"2026-10-15",day:"Thu 15 Oct",p:"NL",f:"Issue #2",t:"Begum ki Chitthi #2: Nine colours from two towns",c:[
["Subject","Nine colours from two towns"],
["Preview text","Your Navratri colour guide, and why red is the riskiest."],
["Body",`Namaste,

We're halfway through Navratri, and our feed has turned into a colour wheel. Here's what's been happening behind it.

KAHANI · The story
[fill: 3–4 lines about getting the 9 drapes ready: which colour was hardest to find, a moment at the dyer's, how the weavers reacted.]

SEEKHO · Learn one thing
Why red runs. Red dyes are more likely to bleed than most other colours. Before you wash any red handloom for the first time, dab a damp white cloth on an inside corner. If colour comes off, dry clean it only. It takes 10 seconds and can save the saree.

The rest of this year's colours:
15 Oct Yellow · 16 Oct Green · 17 Oct Grey · 18 Oct Purple · 19 Oct Peacock Green · 20 Oct Dussehra

PEHNO · Wear this
For Day 8, Lilac Luxe. A soft purple that works in daylight and at a pandal at night.
[Shop link]

KARIGAR · Meet the maker
[fill: dyer's name] in [fill: town] mixes our colours by hand. [fill: one line from them about the festive rush.]

AAPKI BAARI · Your turn
Which Navratri colour do you find hardest to wear? Reply and tell me. I'll put together a styling note for the most common answer.

Shubh Navratri,
Muskaan`]]},

{d:"2026-10-16",day:"Fri 16 Oct",p:"YT",f:"Long video · 12 min",t:"Maheshwar: the town a queen built for weavers",c:[
["Title","Maheshwar: The Town a Queen Built for Weavers | Ahilyabai Holkar & the Maheshwari Saree"],
["Description",`In the 18th century, Ahilyabai Holkar, ruler of the Holkar kingdom, invited master weavers from Surat and Mandu to settle in Maheshwar. Local tradition says she designed the first Maheshwari sari herself. We went to Maheshwar to see what that legacy looks like today.

Chapters
00:00 The queen and the river
02:00 Who was Ahilyabai Holkar?
04:00 Why she brought weavers to Maheshwar
06:00 What makes a Maheshwari saree (and the reversible border)
08:00 On the loom with [fill: weaver name]
10:30 The GI tag (2010) and how to spot a real one
11:30 Our Maheshwari collection

Shop: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","maheshwari saree, maheshwar, ahilyabai holkar, maheshwari silk saree, handloom saree, madhya pradesh weaving, narmada, महेश्वरी साड़ी"],
["Script outline",`1. Hook: sunrise over the Narmada ghats. "A queen once built a town for weavers. This is what it looks like 250 years later."
2. Ahilyabai Holkar's story in 90 seconds. Use archival images and the fort.
3. The weavers who came from Surat and Mandu, and the story of the first sari.
4. The Maheshwari saree's features: crisp silk-cotton, stripes and checks, the reversible border (bugdi).
5. Weaver portrait: hours per saree [fill], years weaving [fill], one quote.
6. How to tell a real one: the GI tag (2010), the reversible border, the feel.
7. Close with Muskaan: why Maheshwar matters to Begum Beliya.`],
["Pinned comment","Have you been to Maheshwar? Tell us your favourite spot on the ghats."]]},

{d:"2026-10-17",day:"Sat 17 Oct",p:"IG",f:"Collab Reel",t:"Garba night in a handwoven saree",c:[
["On-screen text",`Can a handloom saree survive garba?
[pleats pinned, twirl]
3 hours later…
[still in place]
Yes. Here's how we pinned it 👇`],
["Caption",`We asked @[fill: creator handle] to dance garba in a handwoven [fill: Chanderi or Maheshwari] saree. The verdict: it moved with her and stayed put.

Her 3 tips for dancing in a saree:
1. Pin the pleats at the waist and again halfway down.
2. Tuck the pallu into the waistband at the back so it doesn't slip.
3. Choose a lighter weave. Chanderi breathes, which helps after the 10th round.

Saree: [fill: name]
${SIG}`],
["Hashtags","#garba #navratri2026 #garbanight #sareedrape #handloomsaree"]]},

{d:"2026-10-18",day:"Sun 18 Oct",p:"FB",f:"Live · 30 min",t:"Navratri styling Live",c:[
["Announcement post (Sat 17 Oct)",`कल शाम 7 बजे, हमारे साथ Live आइए! 🪔
नवरात्रि और करवा चौथ के लिए साड़ी कैसे चुनें और स्टाइल करें, Muskaan आपके सारे सवालों के जवाब देंगी।

Tomorrow at 7 pm, join Muskaan live for a Navratri and Karwa Chauth styling Q&A. Bring your saree questions. Comment them below now, and we'll answer them first.`],
["Talking points",`• Welcome, and a quick intro to Ahimsa silk (60 seconds)
• Show 4 sarees: the Day 8 and Day 9 colours, plus 2 Karwa Chauth reds
• Answer the comment questions from the announcement post
• Live demo: how to pin pleats so they last all night
• How to tell Chanderi from Maheshwari (hold both up to the light)
• Close: Karwa Chauth pre-orders are open, and here's how to order`]]},

/* ───────────── WEEK 4 · Dussehra ───────────── */
NAV(9,"Peacock Green",{iso:"2026-10-19",label:"Mon 19 Oct",short:"19 Oct",next:"Dussehra"},"Siddhidatri",
 "The last day, and our favourite colour. Peacock green changes between blue and green as you move, especially in silk-cotton. Wear it with gold jhumkas.",
 "[fill: peacock green saree name]"),

{d:"2026-10-19",day:"Mon 19 Oct",p:"IG",f:"Carousel · 10 slides",t:"Vote: which of the 9 was your favourite?",c:[
["Slides",`1 · 9 days, 9 drapes. Which one was yours?
2–10 · One drape per slide, labelled: 1 Orange · 2 White · 3 Red · 4 Royal Blue · 5 Yellow · 6 Green · 7 Grey · 8 Purple · 9 Peacock Green`],
["Caption",`Nine days, nine handwoven drapes from Chanderi and Maheshwar.

Vote for your favourite by commenting its number (1–9). We'll bring the winning colour back for Diwali.

Happy Dussehra tomorrow.
${SIG}`],
["Hashtags","#navratri2026 #navratricolours #handloomsaree #sareelove #ahimsasilk"]]},

{d:"2026-10-20",day:"Tue 20 Oct",p:"IG",f:"Reel · 35s",t:"The queen who designed a sari herself",c:[
["On-screen text",`This queen built a town for weavers.
Ahilyabai Holkar, 18th century.
She invited master weavers from Surat and Mandu to Maheshwar…
…and, legend says, designed the first Maheshwari sari herself.
250 years later, the looms are still running.
Happy Dussehra.`],
["Voiceover (Hinglish)",`Yeh kahani hai ek rani ki, jisne bunkaron ke liye ek poora shehar basaaya. Ahilyabai Holkar ne Surat aur Mandu se bunkaron ko Maheshwar bulaaya. Kehte hain ki pehli Maheshwari saree unhone khud design ki thi. Aaj, 250 saal baad bhi, Narmada ke kinaare woh kargha chal raha hai.`],
["Caption",`Some queens built forts. Ahilyabai Holkar built a weaving town.

In the 18th century she brought weavers from Surat and Mandu to Maheshwar, on the Narmada, to make fabric for the royal household and for visiting guests. Local tradition says the first Maheshwari sari was her own design.

Every Maheshwari saree we make carries that history.

Happy Dussehra from all of us at Begum Beliya.
${SIG}`],
["Hashtags","#ahilyabaiholkar #maheshwar #maheshwarisaree #dussehra #indianhistory"]]},

{d:"2026-10-21",day:"Wed 21 Oct",p:"LI",f:"Founder post",t:"What worked and what didn't in our Navratri series",c:[
["Post",`We posted a handwoven saree every day of Navratri. Here are the honest results.

What we did: 9 Reels in 9 days, one for each Navratri colour, plus a shareable colour guide on Facebook.

What worked:
→ [fill: best Reel] reached [fill] people, [fill]% of them non-followers.
→ The Facebook colour guide was shared [fill] times, mostly into family WhatsApp groups.
→ [fill] new followers across platforms, and [fill] DMs asking about prices.

What didn't:
→ [fill: e.g. "Grey got a third of the reach of red."]
→ [fill: e.g. "Filming 9 drapes in one day was too rushed."]

What I'd change: [fill].

Sales: [fill: an honest number or trend, if you're comfortable sharing].

If you run a small D2C brand: a daily series gives you 9 reasons for people to come back. That mattered more than any single post.

#D2C #Handloom #ContentMarketing #BuildingInPublic`]]},

{d:"2026-10-22",day:"Thu 22 Oct",p:"IG",f:"Carousel · 7 slides",t:"Where the ₹[fill] you pay for this saree goes",c:[
["Slides",`1 · Where the ₹[fill] you pay for this saree goes
2 · Yarn · ₹[fill]. Ahimsa silk and cotton, spun by hand.
3 · Weaver · ₹[fill]. [fill] days on the loom, paid to [fill: name].
4 · Dyeing and finishing · ₹[fill]
5 · Packaging and shipping · ₹[fill]
6 · Us · ₹[fill]. Rent, photography, salaries, and what we save for the next collection.
7 · Now you know. Ask every brand you buy from to show you this.`],
["Caption",`We're going to do something most brands won't: show you the full cost breakdown of one of our sarees.

We think handloom has a trust problem. When prices vary this much between brands, buyers can't tell what's fair. So here's our breakdown for [fill: saree name].

Questions about any line? Ask in the comments and we'll answer every one.

${SIG}`],
["Hashtags","#handloom #pricetransparency #fairfashion #handloomsaree #whomademyclothes"],
["Note","Only post this with real numbers. If any line is sensitive, show percentages instead of rupees."]]},

{d:"2026-10-23",day:"Fri 23 Oct",p:"IG",f:"Reel",t:"Why Chanderi feels like air: the 1930s silk switch",c:[
["On-screen text",`Why does Chanderi feel like air?
For centuries, Chanderi was woven in fine cotton.
In the 1890s, weavers switched from hand-spun to mill yarn.
In the 1930s, they tried silk in the warp.
That mix, silk one way and cotton the other, became the Chanderi you know.`],
["Caption",`Chanderi sarees feel light because of a choice weavers made nearly 100 years ago.

The fabric was once pure fine cotton, prized by royal families. In the 1930s, weavers began using silk for the warp (the lengthwise threads) and kept cotton for the weft. The result was lighter, stronger and had a soft sheen, and it's still how many Chanderi sarees are made today.

Next time you hold one up to the light, look for it: the slight shine runs one way.

${SIG}`],
["Hashtags","#chanderi #chanderisaree #textilehistory #handloom #indiantextiles"]]},

{d:"2026-10-24",day:"Sat 24 Oct",p:"FB",f:"Post · 3 images",t:"Karwa Chauth pre-orders: 3 red Chanderi looks",c:[
["Post",`करवा चौथ 29 अक्टूबर को है। 🌙
इस बार लाल बनारसी की जगह हाथ से बुनी चंदेरी पहनिए। हल्की, खूबसूरत, और पूरी रात आरामदायक।

3 लुक्स, 3 साड़ियाँ। प्री-ऑर्डर आज से खुले हैं, और 26 अक्टूबर तक ऑर्डर करने पर समय पर डिलीवरी।

—
Karwa Chauth is on 29 October. This year, try handwoven red Chanderi instead of heavy Banarasi. It's light, beautiful and comfortable through a long evening.

Order by 26 October for delivery in time. [fill: confirm the cut-off date with your courier]
[Link]`]]},

/* ───────────── WEEK 5 · Karwa Chauth ───────────── */
{d:"2026-10-26",day:"Mon 26 Oct",p:"IG",f:"Reel",t:"A Karwa Chauth red that isn't Banarasi",c:[
["On-screen text",`Karwa Chauth red doesn't have to be Banarasi.
Look 1: red Chanderi + gold blouse
Look 2: red Maheshwari + contrast green border
Look 3: red and gold Ahimsa silk + pearls
Which would you wear?`],
["Caption",`Banarasi is beautiful, but it's heavy for a day of fasting and a long evening of waiting for the moon.

Here are 3 handwoven reds that are lighter and still feel festive:
1. [fill: saree name] · Chanderi, sheer, with gold butis
2. [fill: saree name] · Maheshwari, with a contrast border
3. [fill: saree name] · Ahimsa silk with a zari border

Order by 26 Oct for delivery before 29 Oct. [fill: confirm cut-off]
${SIG}`],
["Hashtags","#karwachauth #karwachauthlook #redsaree #chanderisaree #handloomsaree"]]},

{d:"2026-10-27",day:"Tue 27 Oct",p:"IG",f:"Reel · relatable",t:"Mother-in-law vs daughter-in-law: one saree, two styles",c:[
["On-screen text",`Same saree. Two women.
Saasu maa: pleats pinned, pallu over the shoulder, gold jhumkas.
Bahu: belted, pallu open, sneakers 👟
Who wore it better? 👇`],
["Caption",`One handwoven saree, two very different styles, and both look great.

That's what we love about handloom: it isn't tied to one age or one way of draping.

Tag your saasu maa, or your bahu, and tell us who wore it better.

Saree: [fill: name]
${SIG}`],
["Hashtags","#saasbahu #sareestyling #karwachauth #handloomsaree #sareelove"]]},

{d:"2026-10-28",day:"Wed 28 Oct",p:"LI",f:"Founder post",t:"Why handloom brands should publish price breakdowns",c:[
["Post",`Last week, we published the full cost breakdown of one of our sarees on Instagram: yarn, weaver wages, finishing, shipping and our margin.

Here's what happened: [fill: reach, comments, DMs, any sales effect].

The reaction I didn't expect: [fill].

Here's why I think every handloom brand should do this:
1. Handloom has a trust problem. The same "Chanderi" can cost ₹2,000 or ₹20,000, and buyers can't tell why.
2. Price transparency makes powerloom copies easier to spot. A copy can't show a weaver's wage.
3. It changes the conversation from "why is this so expensive?" to "I know where my money goes."

The fear is that competitors will see your margin. In my experience, [fill].

Would you publish your cost breakdown? What stops you?

#Handloom #D2C #PriceTransparency #SustainableFashion`]]},

{d:"2026-10-29",day:"Thu 29 Oct",p:"NL",f:"Issue #3",t:"Begum ki Chitthi #3: How to tell a real Chanderi (and gift one)",c:[
["Subject","How to tell a real Chanderi (and gift one)"],
["Preview text","A 5-point checklist, and a Diwali gift guide at three prices."],
["Body",`Namaste,

Happy Karwa Chauth to everyone fasting today. This letter is about something that comes up in our DMs every week: "How do I know it's real?"

KAHANI · The story
[fill: a real story, anonymised, of a customer who was sold a "Chanderi" that turned out to be powerloom. How did she find out?]

SEEKHO · Learn one thing
Five checks for a real Chanderi:
1. Hold it to the light. Handloom has small, even irregularities. A perfectly uniform surface is a warning sign.
2. Look at the back of the butis. Hand-woven motifs have loose floats of thread on the back. Machine embroidery looks neat on both sides.
3. Check the selvedge (the side edge). Handloom selvedges are firm and slightly uneven.
4. Ask where it was woven and by whom. A genuine seller can tell you.
5. Look for the GI tag or Handloom Mark, and be wary of words like "Chanderi-style".

PEHNO · Wear this · the Diwali gift guide
Under ₹[fill]: [fill: dupatta or stole]
Under ₹[fill]: [fill: cotton-silk saree]
Under ₹[fill]: [fill: Ahimsa silk saree]
[Link to the gift guide]

KARIGAR · Meet the maker
[fill: Maheshwar weaver name], who has woven for [fill] years. [fill: one line in their words.]

AAPKI BAARI · Your turn
Who are you gifting a saree to this Diwali? Reply with their name and I'll suggest a saree for them.

Warmly,
Muskaan`]]},

{d:"2026-10-30",day:"Fri 30 Oct",p:"YT",f:"Long video · 10 min",t:"How to identify real silk and real handloom at home",c:[
["Title","How to Identify Pure Silk & Real Handloom at Home | 5 Easy Tests | असली सिल्क कैसे पहचानें"],
["Description",`Is your silk saree real? Is it actually handwoven? These 5 tests take less than 10 minutes and use things you already have at home.

Chapters
00:00 Why fakes are so common
01:00 Test 1: The burn test (safely)
03:00 Test 2: The touch and warmth test
04:30 Test 3: Hold it to the light (handloom vs powerloom)
06:00 Test 4: The back of the motif
07:30 Test 5: The selvedge and the GI tag
09:00 Quick checklist

Silk and cotton blends like Chanderi and Maheshwari need to be tested thread by thread. We show you how.

Shop: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","how to identify pure silk, pure silk test, silk burn test, handloom vs powerloom, real chanderi saree, how to check silk saree, असली सिल्क कैसे पहचानें"],
["Script outline",`1. Hook: two sarees that look identical. "One is ₹1,500 powerloom polyester. The other is ₹[fill] handloom silk. By the end of this video you'll be able to tell."
2. The burn test, with safety notes: pull a thread, use tweezers and a steel plate. Silk vs polyester vs cotton.
3. Touch: silk warms up quickly in your hand. Polyester stays cool and slippery.
4. The light test: handloom irregularities vs powerloom uniformity.
5. The back of the motif: woven floats vs embroidery.
6. The selvedge, GI tag and Handloom Mark.
7. Recap checklist on screen. Ask viewers to screenshot it.`],
["Pinned comment","Screenshot the checklist at 09:00, and tell us: have you ever been sold a fake?"]]},

{d:"2026-10-31",day:"Sat 31 Oct",p:"IG",f:"Carousel · 8 slides",t:"Diwali gifting guide at three prices",c:[
["Slides",`1 · The Diwali gift guide: handwoven, at three prices
2 · UNDER ₹[fill] · [fill: dupatta or stole]. For: your best friend, a colleague
3 · UNDER ₹[fill] · [fill: saree]. For: your sister, a new bhabhi
4 · UNDER ₹[fill] · [fill: saree]. For: your mother
5 · THE HEIRLOOM · [fill: Ahimsa silk saree]. For: the one you want to thank properly
6 · Every gift comes with a card naming its weaver and town
7 · Order by [fill: date] for Diwali delivery
8 · Save this and send it to whoever's in charge of gifting in your family`],
["Caption",`Diwali gifts that won't end up in a cupboard.

Each piece is handwoven in Chanderi or Maheshwar and comes with a card naming the weaver who made it. That makes a gift feel different.

Order by [fill: date] for Diwali delivery.
${SIG}`],
["Hashtags","#diwaligifts #diwaligiftideas #handloomsaree #giftforher #ahimsasilk"]]},

/* ───────────── WEEK 6 · Dhanteras & Diwali ───────────── */
{d:"2026-11-02",day:"Mon 2 Nov",p:"IG",f:"Reel",t:"Dhanteras: buy one thing that lasts 50 years",c:[
["On-screen text",`On Dhanteras we buy gold and steel because they last.
This saree is [fill] years old.
It's been worn to [fill: number] weddings.
It belonged to [fill: whose mother or grandmother].
Handloom lasts too.`],
["Caption",`Dhanteras is about buying something that lasts.

This Maheshwari saree belongs to [fill: name, with permission]. It was her [fill: mother's or grandmother's], and it's [fill] years old. It has been to [fill] weddings and still gets compliments.

Well-made handloom, stored with care, can be passed down. That's the kind of shopping we believe in this Dhanteras.

${SIG}`],
["Hashtags","#dhanteras #heirloomsaree #handloom #diwali2026 #maheshwarisaree"]]},

{d:"2026-11-03",day:"Tue 3 Nov",p:"LI",f:"Founder post",t:"What the festive season means for one weaver family, in numbers",c:[
["Post",`I asked [fill: weaver's name] if I could share their festive-season numbers. They said yes.

The [fill] family in [fill: Chanderi or Maheshwar] has [fill] looms and [fill] family members who weave.

→ A normal month: [fill] sarees, earning about ₹[fill].
→ September–October: [fill] sarees, earning about ₹[fill].
→ Their biggest cost: [fill: e.g. yarn, which has risen [fill]% this year].
→ What they'd change: "[fill: a direct quote]".

What stayed with me: [fill: your reflection].

Handloom isn't a charity. It's skilled work, and it deserves predictable demand. The festive spike helps, but the months after it are the hard ones.

If you're buying for Diwali, consider buying handloom in February too.

#Handloom #CraftEconomy #Diwali #SustainableFashion`]]},

{d:"2026-11-04",day:"Wed 4 Nov",p:"IG",f:"Carousel · 6 slides",t:"Diwali is also the day of Mahavira",c:[
["Slides",`1 · Diwali is also the day of Mahavira, the teacher of ahimsa
2 · For Jains, Diwali marks the day Bhagwan Mahavira attained nirvana at Pawapuri.
3 · At the heart of his teaching was ahimsa: causing no harm to any living being.
4 · Ahimsa silk takes its name from that idea. The moth leaves the cocoon before the silk is made.
5 · This Diwali, whatever you celebrate, we hope it's a gentle one.
6 · Shubh Deepavali from Begum Beliya`],
["Caption",`For millions of Jain families, Diwali marks Mahavira's nirvana, and a day to reflect on ahimsa.

Ahimsa silk is named for that same idea: silk made without taking a life.

Wishing you a gentle, bright Deepavali, whatever you celebrate.

${SIG}`],
["Hashtags","#mahavirnirvan #diwali2026 #ahimsa #jain #ahimsasilk"],
["Note","Share with Jain community pages and ask them to reshare. Keep the tone respectful and non-commercial. No product tags on this one."]]},

{d:"2026-11-06",day:"Fri 6 Nov",p:"FB",f:"Live · 30 min",t:"Dhanteras gifting Live with Muskaan",c:[
["Announcement post (Thu 5 Nov)",`धनतेरस पर Live मिलते हैं! 🪔
कल शाम 6 बजे Muskaan दिखाएँगी दिवाली के लिए हाथ से बुनी साड़ियाँ और आपके सवालों के जवाब देंगी: असली सिल्क कैसे पहचानें, कौन सी साड़ी किसे गिफ्ट करें।

Join us live on Dhanteras at 6 pm. Muskaan will show this year's gifts and answer your questions about spotting real silk. Comment your questions now!`],
["Talking points",`• Shubh Dhanteras, and why we believe in buying things that last
• Show 6 gifts at the three price points
• Live burn test on a single thread (safely)
• Answer the comment questions
• How to order for delivery before Diwali, if still possible`]]},

{d:"2026-11-07",day:"Sat 7 Nov",p:"IG",f:"Reel · original audio",t:"Diwali in Chanderi: how our weavers celebrate",c:[
["On-screen text",`The looms go quiet for one night a year.
Diwali in [fill: Chanderi or Maheshwar].
[fill: weaver name]'s family lights diyas by the loom.
Thank you for keeping these looms running.`],
["Caption",`While you shop for Diwali, the looms rest.

This is how [fill: weaver name]'s family celebrates in [fill: town]: [fill: one detail, e.g. they clean and worship the loom before lighting the diyas].

Every saree you bought from us this season helped keep a loom like this running. Thank you.

Shubh Deepavali 🪔
${SIG}`],
["Hashtags","#diwali2026 #weavers #handloom #chanderi #shubhdeepavali"],
["Note","Film only with the family's consent. Share the final video with them before posting."]]},

{d:"2026-11-08",day:"Sun 8 Nov",p:"LI",f:"Company page · carousel",t:"A Diwali thank-you, naming every weaver",c:[
["Post",`This Diwali, instead of a greeting card, here are the people who made our year.

[fill: weaver 1 name] · [fill: town] · [fill: years weaving]
[fill: weaver 2 name] · [fill: town] · [fill: years weaving]
[fill: weaver 3 name] · [fill: town] · [fill: years weaving]
[fill: add everyone who agrees to be named]

Every Begum Beliya piece carries one of these names. Thank you for another season on the loom.

Shubh Deepavali.

#Diwali #Handloom #Weavers #MadeInIndia`]]},

/* ───────────── WEEK 7 · After Diwali ───────────── */
{d:"2026-11-09",day:"Mon 9 Nov",p:"IG",f:"Reel · saveable",t:"5 things never to do to your silk saree after Diwali",c:[
["On-screen text",`Diwali's over. Don't do these 5 things to your silk saree:
1. Hang it on a metal hanger (rust marks)
2. Spray perfume on it (stains silk, tarnishes zari)
3. Put it away with sweat or oil stains
4. Store it in a plastic bag (it needs to breathe)
5. Leave it folded the same way for a year (the folds can split)
Do this instead 👇`],
["Caption",`Your saree has had a busy festive season. Here's how to put it away so it lasts decades.

✅ Air it in the shade for a few hours before storing.
✅ Get stains dry cleaned before they set.
✅ Wrap it in soft muslin or an old cotton saree.
✅ Add dried neem leaves or cloves instead of naphthalene balls.
✅ Refold it along different lines every few months, especially sarees with zari.

Save this for after every wedding and festival.
${SIG}`],
["Hashtags","#sareecare #silksaree #howtostoresaree #handloomsaree #sareetips"]]},

{d:"2026-11-11",day:"Wed 11 Nov",p:"IG",f:"Reel · fun",t:"Bhai Dooj: brothers guess the saree price",c:[
["On-screen text",`Bhai Dooj challenge: brothers guess the saree price.
Brother 1: "₹500?" 😭
Brother 2: "₹50,000?!" 😳
Actual price: ₹[fill]
Here's why 👇 [fill] days on a handloom`],
["Caption",`We asked our brothers to guess what a handwoven saree costs. Nobody got close.

The real answer is ₹[fill]. That covers [fill] days of a weaver's work, Ahimsa silk yarn, and finishing by hand.

Tag your brother and make him guess too. Happy Bhai Dooj!
${SIG}`],
["Hashtags","#bhaidooj #bhaidooj2026 #siblings #handloomsaree #guesstheprice"]]},

{d:"2026-11-11",day:"Wed 11 Nov",p:"LI",f:"Founder post",t:"Nykaa Fashion vs our own website: festive-season lessons",c:[
["Post",`We sold on Nykaa Fashion and on our own website this festive season. The two channels behaved very differently.

On the marketplace:
→ [fill: share of orders]
→ Customers found us by [fill: e.g. searching "Chanderi saree"]
→ Returns: [fill]%
→ What worked: [fill]

On our website:
→ [fill: share of orders]
→ Customers came from [fill: e.g. Instagram and the newsletter]
→ Average order value was [fill]% higher/lower
→ What worked: [fill]

My takeaway: [fill: e.g. "The marketplace gets us discovered. Our own channels are where people come to understand Ahimsa silk, and that's where repeat customers come from."]

Founders selling on marketplaces and D2C: what split works for you?

#D2C #Ecommerce #Handloom #BuildingInPublic`]]},

{d:"2026-11-12",day:"Thu 12 Nov",p:"NL",f:"Issue #4",t:"Begum ki Chitthi #4: What your saree's price actually pays for",c:[
["Subject","What your saree's price actually pays for"],
["Preview text","One saree, six pairs of hands, and every rupee accounted for."],
["Body",`Namaste,

I hope your Diwali was bright. Now that the rush is over, I want to answer the question we get asked most: "Why does handloom cost so much?"

KAHANI · The story
One of our sarees passes through at least six pairs of hands before it reaches you: [fill: e.g. the cocoon farmer, the spinner, the dyer, the warp setter, the weaver and the finisher]. [fill: 2–3 lines about one of them.]

SEEKHO · Learn one thing
Here's where the ₹[fill] you pay for [fill: saree name] goes:
• Yarn: ₹[fill]
• Weaver's wages: ₹[fill] for [fill] days
• Dyeing and finishing: ₹[fill]
• Packaging and shipping: ₹[fill]
• Begum Beliya (rent, photography, salaries, next collection): ₹[fill]

PEHNO · Wear this · the wedding guest edit
The wedding season has started. Here are three handwoven sarees that work for a day function, a sangeet and a reception: [fill: 3 names and links].

KARIGAR · Meet the maker
What does a weaver actually earn? [fill: a short, honest paragraph, shared with the weaver's consent.]

AAPKI BAARI · Your turn
Would you pay a little more for a saree if you could trace every step of how it was made? Reply yes, no or "it depends", and tell me why.

Warmly,
Muskaan`]]},

{d:"2026-11-13",day:"Fri 13 Nov",p:"YT",f:"Long video · 10 min",t:"Saree care masterclass",c:[
["Title","How to Store Silk Sarees So They Last 50 Years | Saree Care Masterclass | सिल्क साड़ी कैसे रखें"],
["Description",`Silk and zari sarees can last for generations, or be ruined in a single season. This masterclass covers washing, drying, folding and storing silk, zari, Chanderi and Maheshwari sarees.

Chapters
00:00 Why sarees get ruined in storage
01:00 After wearing: airing and stain care
03:00 Washing: when to dry clean and when to hand wash
05:00 Folding and refolding (why it matters for zari)
07:00 Storage: muslin, neem, cloves, and what to avoid
09:00 Quick checklist

Shop: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","how to store silk saree, saree care, silk saree care tips, how to wash silk saree, zari saree care, saree storage, सिल्क साड़ी कैसे रखें"],
["Script outline",`1. Hook: show a saree with splits along its fold lines. "This happened because it was folded the same way for 10 years."
2. After wearing: air it in the shade, never in direct sun. Treat stains right away.
3. Washing: dry clean silk and zari for the first few washes. Gentle hand washing for cotton Chanderi, with a colourfastness test first.
4. Folding: fold with muslin between the layers, and refold along new lines every few months.
5. Storage: muslin or cotton wraps, neem or cloves, no plastic, no naphthalene touching the fabric, and no metal hangers.
6. Checklist on screen.`],
["Pinned comment","What's the oldest saree in your family, and how has it been stored? We'd love to hear."]]},

{d:"2026-11-14",day:"Sat 14 Nov",p:"IG",f:"Reel + Stories",t:"Launch #BeliyaTrunk: show us your mother's saree",c:[
["On-screen text",`Every family has a trunk.
Inside: sarees older than you.
Your mother's wedding saree. Your nani's Maheshwari.
Show us yours. #BeliyaTrunk`],
["Caption",`Happy Children's Day, to everyone who grew up playing inside their mother's saree trunk.

We're starting #BeliyaTrunk: a collection of family saree stories.

How to take part:
1. Photograph a saree from your family's trunk.
2. Tell us its story: whose it was, when it was worn, and what it means to you.
3. Post it with #BeliyaTrunk and tag @labelbegumbeliya, or DM it to us.

Every week, we'll feature one story, and a few families will have their saree restyled by our team.

${SIG}`],
["Hashtags","#BeliyaTrunk #heirloomsaree #childrensday #sareestories #100sareepact"],
["Stories","Poll: \"Do you have a saree older than you?\" Yes / Of course, many! · Question box: \"Tell us about your family's oldest saree\""]]},

/* ───────────── WEEK 8 · Wedding season I ───────────── */
{d:"2026-11-16",day:"Mon 16 Nov",p:"IG",f:"Carousel · 9 slides",t:"7 functions, 1 wedding: a handwoven guest wardrobe",c:[
["Slides",`1 · 7 functions, 1 wedding. A handwoven guest wardrobe.
2 · PUJA · A pastel cotton Chanderi. Light, respectful, easy to sit in.
3 · MEHENDI · Green or yellow Maheshwari with a contrast border.
4 · HALDI · Yellow, but a sheer Chanderi you won't mind getting stained.
5 · SANGEET · Something that moves: a light Ahimsa silk for dancing.
6 · WEDDING · Your heirloom saree, or a jewel-tone Ahimsa silk.
7 · RECEPTION · A deep colour with zari: plum, navy or bottle green.
8 · FAREWELL · The saree you'll be comfortable crying in. Soft and light.
9 · Save this for the next wedding invite you get.`],
["Caption",`Seven functions and a luggage limit. Here's a handwoven wardrobe that covers the whole wedding.

Tip: pick two blouses (one gold, one contrast) that work with most of the sarees. You'll pack half as much.

Which function do you find hardest to dress for?
${SIG}`],
["Hashtags","#weddingguestoutfit #weddingseason #sareelook #handloomsaree #indianwedding"]]},

{d:"2026-11-17",day:"Tue 17 Nov",p:"IG",f:"Reel · tutorial",t:"1 saree, 4 drapes, 4 functions",c:[
["On-screen text",`Stop buying 4 outfits for 1 wedding.
1 saree, 4 drapes:
Mehendi · Gujarati-style seedha pallu
Haldi · Dhoti drape
Sangeet · Belted, pallu open
Reception · Classic Nivi, pleated pallu`],
["Caption",`One handwoven saree, four completely different looks. Here's the drape for each:

1. Seedha pallu: the pallu comes over the right shoulder to the front. Easy for mehendi.
2. Dhoti drape: pleats tucked between the legs. Perfect for dancing at the haldi.
3. Belted: a simple Nivi drape with the pallu left loose and a belt at the waist. Modern and good for the sangeet.
4. Nivi with a pleated pallu: the classic, for the reception.

Saree: [fill: name]. Save this and try one this week.
${SIG}`],
["Hashtags","#sareedraping #drapingstyles #weddingguest #sareetutorial #handloomsaree"]]},

{d:"2026-11-18",day:"Wed 18 Nov",p:"LI",f:"Founder post",t:"The economics of a weaver's month",c:[
["Post",`What does a handloom weaver actually earn in a month? I asked the weavers we work with, and they agreed to let me share the numbers.

A typical month for a weaver in [fill: town]:
→ Days at the loom: [fill]
→ Sarees completed: [fill]
→ Earnings: ₹[fill]
→ Costs they carry themselves: [fill: e.g. loom repairs, electricity, yarn advances]

For comparison: [fill: a relevant local wage, e.g. MGNREGA daily rate or a local factory wage].

Why this matters: when the next generation compares weaving with other jobs, the loom often loses. [fill: your observation.]

What we do: [fill: e.g. fixed monthly orders, advances on yarn, paying above the local rate].

If you have ideas on how to make handloom a career people choose, I'd like to hear them.

#Handloom #FairWages #CraftEconomy #SustainableFashion`]]},

{d:"2026-11-19",day:"Thu 19 Nov",p:"IG",f:"Collab Reel",t:"With a bridal makeup artist",c:[
["On-screen text",`A makeup artist's rule for Maheshwari borders:
Gold border → warm, bronzed makeup
Silver or contrast border → cooler tones, berry lips
Let the border decide.`],
["Caption",`We asked @[fill: MUA handle] how to match makeup to a handwoven saree. Her answer: look at the border, not the body.

Her 3 rules:
1. A gold zari border calls for warm, bronzed tones.
2. A silver or contrast border suits cooler tones and berry lips.
3. With a sheer Chanderi, keep your base light so the fabric stays the focus.

Saree: [fill: name]
${SIG}`],
["Hashtags","#bridalmakeup #weddingmakeup #maheshwarisaree #weddingguest #makeuptips"]]},

{d:"2026-11-21",day:"Sat 21 Nov",p:"FB",f:"Post",t:"Ask your mother: which wedding saree does she still keep?",c:[
["Post",`आज अपनी माँ से एक सवाल पूछिए: "आपकी शादी की साड़ी अब कहाँ है?"
उनका जवाब नीचे कमेंट में लिखिए। सबसे प्यारी कहानियाँ हम #BeliyaTrunk में शेयर करेंगे (आपकी इजाज़त से)।

—
Ask your mother one question today: "Where is your wedding saree now?"
Write her answer in the comments. We'll share the most beautiful stories in #BeliyaTrunk, with your permission.`]]},

{d:"2026-11-22",day:"Sun 22 Nov",p:"IG",f:"Reel",t:"Chanderi suit sets for winter weddings and the office",c:[
["On-screen text",`Not a saree person? Same weave, different shape.
Chanderi suit set
→ Office: with a blazer
→ Day wedding: with jhumkas and a silk dupatta
→ Winter: with a shawl`],
["Caption",`The same handwoven Chanderi, as a suit set. It's light enough for heated indoor rooms and easy to layer for winter weddings.

Suit set: [fill: name]
${SIG}`],
["Hashtags","#chanderisuit #suitset #ethnicwear #officewear #handloom"],
["Note","Only post this if suit sets are in stock. If not, swap in a dupatta-styling Reel with the same structure."]]},

/* ───────────── WEEK 9 · Slow Friday ───────────── */
{d:"2026-11-24",day:"Tue 24 Nov",p:"IG",f:"Reel · talking head",t:"We're not doing a Black Friday sale. Here's why.",c:[
["On-screen text",`We're not doing a Black Friday sale.
Here's why.`],
["Script (Muskaan to camera)",`This Friday, most brands will offer you 50%, 60%, 70% off. We won't.

Our sarees take [fill] days on a handloom. The weaver is paid the same whether we sell it on Friday or in February. If we cut the price by half, that cut has to come from somewhere, and in handloom it usually comes from the weaver.

So instead, this Friday we're doing Slow Friday. [fill: what you'll do instead, e.g. "free saree-care kits with every order" or "we'll donate [fill]% of Friday's sales to our weavers' healthcare fund".]

If that sounds right to you, stick around. If you think I'm wrong, tell me in the comments.`],
["Caption",`No Black Friday sale here. On 27 November we're doing Slow Friday instead.

Our reasons are in the video. Tell us what you think. We genuinely want to hear both sides.

${SIG}`],
["Hashtags","#slowfriday #blackfriday #slowfashion #handloom #whomademyclothes"]]},

{d:"2026-11-26",day:"Thu 26 Nov",p:"NL",f:"Issue #5",t:"Begum ki Chitthi #5: Why there's no Black Friday sale here",c:[
["Subject","Why there's no Black Friday sale here"],
["Preview text","A letter about discounts, cost-per-wear, and a 3-saree wedding capsule."],
["Body",`Namaste,

Tomorrow is Black Friday, and your inbox is probably full of discounts. This letter isn't one of them.

KAHANI · The story
[fill: 3–4 lines on the decision not to discount. Did you consider it? What changed your mind? Was there a conversation with a weaver?]

Our sarees take [fill] days on a handloom, and the weaver is paid the same whether we sell on Friday or in February. A deep discount has to come from somewhere. So tomorrow we're doing Slow Friday: [fill: what you're doing instead].

SEEKHO · Learn one thing
Cost per wear. A ₹[fill] handloom saree worn 3 times a year for 20 years costs ₹[fill] per wear. A ₹1,500 polyester saree worn 4 times before it pills costs about ₹375 per wear. Good handloom is often the cheaper choice over time.

PEHNO · Wear this · a 3-saree wedding capsule
1. For day functions: [fill: name and link]
2. For the sangeet: [fill: name and link]
3. For the wedding and reception: [fill: name and link]

KARIGAR · Meet the maker
Loom-hours per saree: [fill: a table or short list for 3 of your sarees].

AAPKI BAARI · Your turn
What's the oldest piece of clothing you still wear? Reply and tell me. I'll share a few of the best answers next time.

Slowly,
Muskaan`]]},

{d:"2026-11-27",day:"Fri 27 Nov",p:"LI",f:"Founder essay",t:"Slow Friday: discounts come from somewhere",c:[
["Post",`Today, most fashion brands will offer 50–70% off. We won't. Here's the reasoning, because I think it applies well beyond sarees.

1. Every discount is paid for by someone.
In handloom, the biggest cost is time: [fill] days of a weaver's work per saree. That cost doesn't fall on Black Friday. If the price falls by half, the margin to absorb that doesn't exist, so the cut ends up in the supply chain.

2. Discounts train customers to wait.
If people learn you'll be 60% off in November, they stop buying in October. For a business with a festive-season spike, that's dangerous.

3. Constant discounting erodes the value of craft.
When a handwoven saree appears next to a "70% off" sticker, the message is that it was never worth the full price.

What we're doing instead: [fill].

I know some small brands depend on Black Friday for cash flow, and I don't judge that. But I'd like our industry to be more honest about who pays for the discount.

Are you discounting today? Why or why not?

#SlowFashion #BlackFriday #D2C #Handloom #SustainableFashion`]]},

{d:"2026-11-27",day:"Fri 27 Nov",p:"IG",f:"Carousel · 6 slides",t:"What a 70%-off handloom saree really costs someone",c:[
["Slides",`1 · What does a 70%-off "handloom" saree really cost?
2 · A handloom saree takes [fill] days on the loom.
3 · At a fair wage of ₹[fill] a day, that's ₹[fill] for labour alone, before yarn.
4 · If a saree sells for ₹[fill] after 70% off, the numbers can't add up.
5 · So either it isn't really handloom, or someone in the chain was underpaid.
6 · Slow Friday: buy less, buy real, ask who made it.`],
["Caption",`We're not naming anyone here. We just want you to do the maths before you click "add to cart" today.

A genuinely handwoven saree has a minimum cost, and it's mostly a weaver's time. When the price falls far below that, it's worth asking why.

Happy Slow Friday.
${SIG}`],
["Hashtags","#slowfriday #handloom #fakehandloom #whomademyclothes #slowfashion"],
["Note","Keep it factual. Don't show or name any other brand's product."]]},

{d:"2026-11-27",day:"Fri 27 Nov",p:"YT",f:"Long video · 12–15 min",t:"A day in Chanderi: from fort to loom",c:[
["Title","A Day in Chanderi | Inside India's Most Delicate Handloom Town | चंदेरी की एक दिन की कहानी"],
["Description",`Chanderi, in Madhya Pradesh, has been weaving for centuries. We spent a day in the town, from the fort at sunrise to the looms at night, with the families who make Chanderi sarees by hand.

Chapters
00:00 Sunrise at the fort
02:00 A short history of Chanderi weaving
04:30 Morning: setting up the warp
07:00 Afternoon: on the loom with [fill: weaver name]
10:00 How butis are woven by hand
12:00 Evening in the town
13:30 Why we weave here

Shop: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","chanderi, chanderi saree, chanderi handloom, chanderi weaving, madhya pradesh, handloom documentary, चंदेरी साड़ी"],
["Script outline",`1. Cold open: the fort at sunrise, then the first sound of a loom.
2. History in 2 minutes: royal patronage, the move from hand-spun to mill yarn in the 1890s, silk warps from the 1930s, the GI tag in 2005.
3. Warp setting: a slow, satisfying process shot. Name the people.
4. Weaver portrait: hours per saree [fill], how they learned, what they'd tell a buyer.
5. Butis: close-up of the extra weft being inserted by hand.
6. Evening: chai, the market, children near the looms.
7. Muskaan's closing reflection. Point to the playlist.`],
["Pinned comment","Would you visit Chanderi? We're thinking of organising a small weaver visit in 2027. Comment if you'd want to come."]]},

{d:"2026-11-29",day:"Sun 29 Nov",p:"FB",f:"Photo album",t:"Wedding-guest lookbook",c:[
["Post",`शादियों का सीज़न है! 💍
हर फंक्शन के लिए हाथ से बुनी साड़ी: पूजा, मेहंदी, हल्दी, संगीत, शादी, रिसेप्शन, विदाई। इस एलबम को सेव करें और अगली शादी से पहले देखें।

—
It's wedding season. Here's a handwoven saree for every function: puja, mehendi, haldi, sangeet, wedding, reception and farewell. Save this album for the next invite.

Which function do you find hardest to dress for? Tell us in the comments.
${SIG}`],
["Photo captions",`1. पूजा · Puja · pastel cotton Chanderi
2. मेहंदी · Mehendi · green Maheshwari
3. हल्दी · Haldi · yellow Chanderi
4. संगीत · Sangeet · light Ahimsa silk
5. शादी · Wedding · jewel-tone Ahimsa silk
6. रिसेप्शन · Reception · deep colour with zari
7. विदाई · Farewell · soft and light`]]},

/* ───────────── WEEK 10 · Heirlooms ───────────── */
{d:"2026-11-30",day:"Mon 30 Nov",p:"IG",f:"Reel · UGC",t:"#BeliyaTrunk reveal #1",c:[
["On-screen text",`#BeliyaTrunk · Story #1
[fill: name]'s mother wore this Maheshwari in [fill: year].
It's been in a trunk for [fill] years.
We restyled it for [fill: name]'s [fill: occasion].
Same saree. New memory.`],
["Caption",`Our first #BeliyaTrunk story comes from @[fill: handle].

"[fill: their words, 2–3 lines, about the saree and who it belonged to]."

We restyled it for her [fill: occasion] with a new blouse and a modern drape. The saree is [fill] years old and still perfect.

Send us your family saree story with #BeliyaTrunk. We feature one every week.
${SIG}`],
["Hashtags","#BeliyaTrunk #heirloomsaree #mothersaree #sareestories #handloom"]]},

{d:"2026-12-02",day:"Wed 2 Dec",p:"IG",f:"Carousel · 11 slides · pin it",t:"Cocoon to closet in 9 steps",c:[
["Slides",`1 · Cocoon to closet: how an Ahimsa silk saree is made, in 9 steps
2 · 1. The silkworm spins its cocoon.
3 · 2. We wait. The moth comes out and flies away.
4 · 3. The empty cocoons are collected and cleaned.
5 · 4. They're softened, and the fibre is spun by hand into yarn.
6 · 5. The yarn is dyed in [fill: town].
7 · 6. The warp, thousands of lengthwise threads, is set on the loom.
8 · 7. The weaver throws the weft by hand, row after row, for [fill] days.
9 · 8. The saree is finished, checked and given a name.
10 · 9. It reaches you, with the weaver's name on the tag.
11 · 0 silkworms harmed. Save this and share it with anyone who asks what Ahimsa silk is.`],
["Caption",`If someone asks you what Ahimsa silk is, send them this.

Nine steps, from a cocoon the moth has already left to a saree in your wardrobe. Every step involves someone's hands.

${SIG}`],
["Hashtags","#ahimsasilk #howitsmade #peacesilk #handloom #slowfashion"]]},

{d:"2026-12-02",day:"Wed 2 Dec",p:"LI",f:"Founder post",t:"Handloom's biggest problem isn't demand. It's proof.",c:[
["Post",`People keep telling me handloom needs more demand. I think the demand is already there. What's missing is proof.

Here's what I see:
→ Buyers want handloom. Searches for Chanderi and Maheshwari sarees stay high year-round.
→ But buyers can't tell a handloom saree from a powerloom copy, so many settle for the cheaper one.
→ Powerloom copies get sold under handloom names, and genuine weavers lose the sale.

Here's what would help:
1. Weaver names and towns on every tag.
2. Short videos of the actual piece on the actual loom.
3. Published cost breakdowns.
4. Wider use of the Handloom Mark and GI tags, checked by marketplaces.

At Begum Beliya we've started with [fill: what you do now]. We want to add [fill: next step] in 2027.

What would convince you that something was truly handmade?

#Handloom #Traceability #SustainableFashion #CraftEconomy`]]},

{d:"2026-12-03",day:"Thu 3 Dec",p:"IG",f:"Live · 30 min",t:"Instagram Live with a weaver (Hindi)",c:[
["Announcement (Stories + feed post, Tue 1 Dec)",`गुरुवार शाम 6 बजे, हमारे बुनकर [fill: name] से मिलिए, Live! 🧵
आप उनसे कुछ भी पूछ सकते हैं: एक साड़ी में कितने दिन लगते हैं, बुनाई कैसे सीखी, सबसे मुश्किल डिज़ाइन कौन सा था।

This Thursday at 6 pm, meet our weaver [fill: name] live from [fill: town]. Ask them anything. Drop your questions below.`],
["Questions to ask",`1. Aapne bunaai kab aur kisse seekhi?
2. Ek saree mein kitne din lagte hain?
3. Sabse mushkil design kaunsa tha?
4. Ahimsa silk ka dhaaga baaki silk se kaisa alag lagta hai?
5. Aapke ghar mein aur kaun bunta hai?
6. Log handloom khareedte waqt kya dhyaan rakhein?
7. Agle saal aap kya banana chahte hain?`],
["Note","Muskaan hosts from the phone, and the weaver joins from the loom. Save it to a highlight called \"Karigar\"."]]},

{d:"2026-12-05",day:"Sat 5 Dec",p:"FB",f:"Post",t:"Customer story: why she chose Ahimsa silk for her wedding",c:[
["Post",`"[fill: customer quote, 2–3 lines, on why she chose Ahimsa silk for her wedding]"
— [fill: name, city], with her permission

[fill: 2 lines of context: which saree, which function, and a detail from her story.]

हर साड़ी की एक कहानी होती है। आपकी कहानी क्या है? कमेंट में बताइए।
Every saree has a story. What's yours? Tell us in the comments.
${SIG}`]]},

/* ───────────── WEEK 11 · Winter & myths ───────────── */
{d:"2026-12-07",day:"Mon 7 Dec",p:"IG",f:"Reel",t:"Is silk warm? Layering a saree for winter",c:[
["On-screen text",`"It's too cold for a saree." Not anymore.
3 winter layers:
1. Fitted full-sleeve blouse or sweater blouse
2. A shawl, draped like a pallu
3. Warm tights under the petticoat (nobody will know)
Bonus: silk is a natural insulator.`],
["Caption",`Silk is a natural insulator, so it's warmer than it looks. Ahimsa silk, with its spun, slightly textured fibre, is often described as especially cosy.

Our 3 layers for December weddings and evenings:
1. A fitted full-sleeve or knit blouse
2. A shawl draped over one shoulder like a second pallu
3. Warm leggings or tights under the petticoat

Saree: [fill: name]
${SIG}`],
["Hashtags","#wintersaree #winterwedding #sareestyling #layering #ahimsasilk"]]},

{d:"2026-12-08",day:"Tue 8 Dec",p:"IG",f:"Carousel · 6 slides",t:"Ahimsa silk myths",c:[
["Slides",`1 · 4 myths about Ahimsa silk, busted
2 · MYTH: "It's dull." FACT: It's matte, not dull. It has a soft glow instead of a high shine, and it takes colour beautifully.
3 · MYTH: "It's weak." FACT: The fibre is spun instead of reeled, but well-woven Ahimsa silk is durable enough to wear for years. [fill: your own durability example]
4 · MYTH: "It's not real silk." FACT: It's 100% silk. The only difference is that the moth left the cocoon first.
5 · MYTH: "It's always expensive." FACT: Our Ahimsa silk pieces start at ₹[fill].
6 · Heard another myth? Comment it and we'll answer.`],
["Caption",`We get these four questions in our DMs every week, so here are the answers in one place.

Which myth did you believe? Be honest.
${SIG}`],
["Hashtags","#ahimsasilk #peacesilk #mythbusting #sustainablefashion #silksaree"]]},

{d:"2026-12-10",day:"Thu 10 Dec",p:"NL",f:"Issue #6",t:"Begum ki Chitthi #6: The heirloom issue",c:[
["Subject","The heirloom issue"],
["Preview text","Three family saree stories, winter storage, and a saree waiting for its name."],
["Body",`Namaste,

A month ago we asked you to open your family's saree trunks. You sent us [fill: number] stories. This letter is for them.

KAHANI · Three stories from #BeliyaTrunk
1. [fill: name, city]: [fill: 2–3 lines]
2. [fill: name, city]: [fill: 2–3 lines]
3. [fill: name, city]: [fill: 2–3 lines]

SEEKHO · Learn one thing
Winter storage: cold, damp weather is hard on silk. Air your sarees on a dry, sunny afternoon, in the shade. Check for damp spots, refold along new lines, and add fresh neem leaves or cloves. Keep them away from outside walls, which get damp in winter.

PEHNO · Wear this
Layering for December: a full-sleeve blouse, a shawl worn as a second pallu, and a light Ahimsa silk that keeps you warmer than you'd expect.
[fill: product link]

KARIGAR · Meet the maker
[fill: the oldest weaver you work with]. [fill: their age and how long they've woven], and [fill: one line in their words].

AAPKI BAARI · Your turn
Our new saree doesn't have a name yet, and we want you to name it. Enter here: [link to the Instagram contest post]. The winner's name goes on the tag.

With love,
Muskaan`]]},

{d:"2026-12-11",day:"Fri 11 Dec",p:"YT",f:"Long video · 10 min",t:"Meet the weaver: [fill] hours to make one saree",c:[
["Title","[fill] Hours to Make One Saree | Meet a Master Weaver from [fill: Chanderi or Maheshwar]"],
["Description",`[fill: weaver name] has been weaving in [fill: town] for [fill] years. We spent [fill] days with them, from warping to the final thread, to show what goes into one handloom saree.

Chapters
00:00 [fill: weaver name]
01:30 How they learned
03:30 Setting the warp
05:30 A day at the loom
07:30 The finished saree
09:00 What they want buyers to know

Shop this saree: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","handloom weaver, master weaver, how a saree is made, handloom saree, chanderi weaver, maheshwari weaver, हथकरघा बुनकर"],
["Script outline",`1. Hook: a timelapse of the full saree being woven, compressed into 15 seconds. Then the text "This took [fill] hours."
2. Introduce the weaver in their own words (Hindi with subtitles).
3. How they learned: family, teacher, age.
4. The warp, then a normal day: start time, breaks, how much they weave per hour.
5. The finished saree, unrolled for the first time.
6. Their message to buyers, in their own words.
7. Close: the saree's name card, and a link to buy it.`],
["Pinned comment","Leave a message for [fill: weaver name]. We'll read the comments to them."]]},

{d:"2026-12-11",day:"Fri 11 Dec",p:"LI",f:"Founder post",t:"10 weeks of posting daily for a handloom label: the numbers",c:[
["Post",`Ten weeks ago, we started posting every day across Instagram, Facebook, YouTube and LinkedIn. Here are the real numbers.

Followers:
→ Instagram: [fill: start] → [fill: now]
→ Facebook: [fill] → [fill]
→ YouTube: [fill] → [fill]
→ My LinkedIn: [fill] → [fill]

What drove growth:
→ [fill: e.g. "The silk burn test Reel: [fill] shares"]
→ [fill: e.g. "Navratri daily series"]
→ [fill: e.g. "Creator collabs brought [fill]% of new followers"]

What didn't:
→ [fill]

Business impact: [fill: e.g. website visits, newsletter sign-ups, sales, DMs].

The biggest lesson: [fill].

If you're a small craft brand thinking about content, ask me anything in the comments.

#ContentMarketing #D2C #Handloom #BuildingInPublic`]]},

{d:"2026-12-12",day:"Sat 12 Dec",p:"IG",f:"Reel · contest",t:"Contest: name this saree",c:[
["On-screen text",`This saree doesn't have a name yet.
You get to name it.
The winning name goes on its tag, forever.
+ the winner gets the saree 🎁`],
["Caption",`Every Begum Beliya saree has a name. This one is waiting for yours.

How to enter:
1. Follow @labelbegumbeliya
2. Comment your name for this saree, and tell us why in one line
3. Tag 2 friends who love handloom

The winner gets their name on the saree's tag, and the saree itself. Entries close on [fill: date]. We'll announce the winner on 17 December.

Open to residents of India. [fill: link to full terms, if any]
${SIG}`],
["Hashtags","#namethesaree #giveaway #sareegiveaway #handloomsaree #ahimsasilk"]]},

/* ───────────── WEEK 12 · Gifts & the contest ───────────── */
{d:"2026-12-14",day:"Mon 14 Dec",p:"IG",f:"Carousel · 7 slides",t:"Christmas and New Year gifts: stoles and dupattas",c:[
["Slides",`1 · Last-minute gifts that are actually handmade
2 · For your boss: [fill: stole], ₹[fill]
3 · For your mother: [fill: dupatta], ₹[fill]
4 · For your Secret Santa: [fill], under ₹[fill]
5 · For yourself (you earned it): [fill]
6 · Each one comes with a card naming its weaver
7 · Order by [fill: date] for delivery before Christmas`],
["Caption",`Handwoven gifts for Christmas and the New Year, from ₹[fill].

A handloom stole or dupatta is the easiest way to give someone a piece of craft, and it comes with a card naming the weaver.

Order by [fill: date] for delivery before 25 December.
${SIG}`],
["Hashtags","#christmasgifts #giftideas #handmadegifts #handloom #secretsanta"]]},

{d:"2026-12-16",day:"Wed 16 Dec",p:"LI",f:"Company page",t:"Our quarter in numbers",c:[
["Post",`Our October–December quarter, in numbers:

🧵 [fill] weavers and [fill] weaving families worked with us
⏱ [fill] hours at the loom
🥻 [fill] sarees and pieces made
🐛 [fill] silkworms that weren't harmed, by our estimate [fill: explain your method or drop this line]
💌 [fill] people now read our newsletter

Thank you to our weavers, our customers, and everyone who shared a post.

#Handloom #ImpactReport #SustainableFashion #MadeInIndia`]]},

{d:"2026-12-17",day:"Thu 17 Dec",p:"IG",f:"Reel",t:"Contest winner: meet the saree she named",c:[
["On-screen text",`[fill] of you entered.
The winning name is…
"[fill: saree name]"
by @[fill: winner handle]
[her reaction video]`],
["Caption",`Meet "[fill: saree name]", named by @[fill: winner handle].

Her reason: "[fill: her one-line reason]"

The saree is on its way to her, and her name will be on every tag of this design from now on. Thank you to all [fill] of you who entered. Some of your names are going on our next collection.

${SIG}`],
["Hashtags","#namethesaree #giveawaywinner #handloomsaree #community #ahimsasilk"]]},

{d:"2026-12-19",day:"Sat 19 Dec",p:"FB",f:"Post",t:"Contest winner, plus the gift guide",c:[
["Post",`हमारी नई साड़ी का नाम है "[fill: saree name]"! 🎉
यह नाम [fill: winner name] ने दिया है। बधाई हो!
[fill] लोगों ने हिस्सा लिया, आप सबका धन्यवाद।

—
Our new saree has a name: "[fill: saree name]", chosen by [fill: winner name]. Thank you to everyone who took part.

Still looking for a Christmas gift? Our handwoven stoles and dupattas start at ₹[fill]. [link]`]]},

/* ───────────── WEEK 13 · Christmas ───────────── */
{d:"2026-12-22",day:"Tue 22 Dec",p:"IG",f:"Reel",t:"Secret Santa: a handwoven gift under ₹[fill]",c:[
["On-screen text",`Secret Santa budget: ₹[fill]
Option A: another mug ☕
Option B: a handwoven stole, with a card naming the weaver who made it
Be the Secret Santa people remember.`],
["Caption",`Your Secret Santa deserves better than another mug.

Our handwoven stoles fit most office budgets, come gift-wrapped, and include a card naming the weaver who made them.

[fill: product name], ₹[fill]
${SIG}`],
["Hashtags","#secretsanta #christmasgifts #officegifts #handmadegifts #handloom"]]},

{d:"2026-12-24",day:"Thu 24 Dec",p:"NL",f:"Issue #7",t:"Begum ki Chitthi #7: A year in threads",c:[
["Subject","A year in threads"],
["Preview text","Muskaan's year-end letter, our year in numbers, and a vote on what we weave next."],
["Body",`Namaste,

This is the last letter of 2026, so it's a long one. Pour some chai.

KAHANI · The story
[fill: your year-end letter, 200–300 words. The moment you're proudest of, the hardest week, one thing a customer or weaver said that stayed with you, and what you learned about building a brand from Balaghat.]

SEEKHO · The year in numbers
• [fill] sarees woven
• [fill] weavers and families
• [fill] hours at the loom
• [fill] of you reading this letter
• 0 silkworms harmed

PEHNO · Coming in 2027
[fill: a teaser for the next collection. One image and two lines, without giving everything away.]

KARIGAR · Thank-you notes
We asked our weavers for one line each for you:
"[fill]" — [fill: name]
"[fill]" — [fill: name]

AAPKI BAARI · Your turn
What should we weave next? Reply with one of these, or your own idea:
A) A new Chanderi colour story
B) Ahimsa silk suit sets
C) A men's collection (stoles and kurtas)
D) Something else (tell me)

Thank you for reading, and for caring where your clothes come from.

See you in 2027,
Muskaan`]]},

{d:"2026-12-25",day:"Fri 25 Dec",p:"YT",f:"Long video · 12 min",t:"Balaghat to Goa: the Begum Beliya story",c:[
["Title","From Balaghat to the Stage: Building an Ahimsa Silk Brand | The Begum Beliya Story"],
["Description",`Muskaan Jain started Begum Beliya in Balaghat, Madhya Pradesh, with one question: can Indian luxury be both royal and kind? This is the story so far, from the first saree to speaking about Ahimsa silk at SAMVAAD Connect in Goa.

Chapters
00:00 Why "Begum"?
02:00 Learning how silk is made
04:00 Finding weavers in Chanderi and Maheshwar
06:30 The hard parts
09:00 SAMVAAD Connect, Goa
10:30 What's next

Shop: [link]
Newsletter: [link]
Instagram: @labelbegumbeliya`],
["Tags","begum beliya, muskaan jain, ahimsa silk, women entrepreneur india, handloom brand, sustainable fashion india, founder story"],
["Script outline",`1. Cold open: Muskaan at a loom. "People laughed when I said I wanted to build a luxury brand from Balaghat."
2. The name "Begum": the idea of royalty and care.
3. The silk discovery story: the emotional core.
4. Finding weavers: the first trip, and the first saree [fill].
5. The hard parts: money, mistakes, doubters [fill, and be honest].
6. SAMVAAD Connect: talk footage if you have it.
7. What's next, and a thank-you to viewers.`],
["Pinned comment","If you're building something from a small town, tell us where you're from. Let's find each other."]]},

{d:"2026-12-26",day:"Sat 26 Dec",p:"LI",f:"Founder post",t:"The year in review: what I'd do differently",c:[
["Post",`2026 was the year Begum Beliya found its voice. Here's what I'd do differently if I started the year again.

1. [fill: e.g. "I'd have started posting daily in January, not October."]
2. [fill: e.g. "I'd have placed festive orders with weavers two months earlier."]
3. [fill: e.g. "I'd have trusted the Ahimsa silk story sooner, instead of hiding it behind product photos."]

What went right:
→ [fill]
→ [fill]
→ [fill]

To everyone who shared, bought, commented or pushed back this year: thank you.

What's one thing you'd do differently in your own 2026?

#YearInReview #Founder #Handloom #WomenInBusiness`]]},

/* ───────────── WEEK 14 · The year in threads ───────────── */
{d:"2026-12-28",day:"Mon 28 Dec",p:"IG",f:"Reel · montage",t:"2026 in 60 seconds: every saree we wove",c:[
["On-screen text",`2026 in 60 seconds.
[fill] sarees.
[fill] weavers.
[fill] hours at the loom.
0 silkworms harmed.
Thank you. See you in 2027.`],
["Caption",`Every saree we made this year, in one minute, set to the sound of the looms that wove them.

Thank you for watching, sharing, asking questions and wearing handloom this year.

Which one was your favourite? Comment its name.
${SIG}`],
["Hashtags","#2026recap #yearinreview #handloom #ahimsasilk #madeinindia"],
["Audio","Loom audio from your own recordings, sped up slightly towards the end."]]},

{d:"2026-12-30",day:"Wed 30 Dec",p:"IG",f:"Carousel · 7 slides",t:"Your 5 most-saved posts, plus a 2027 teaser",c:[
["Slides",`1 · Your 5 most-saved posts of 2026
2 · #5 · [fill: post]
3 · #4 · [fill: post]
4 · #3 · [fill: post]
5 · #2 · [fill: post]
6 · #1 · [fill: post]
7 · Coming in 2027: [fill: one-line teaser]. Turn on notifications.`],
["Caption",`You saved these more than anything else we posted this year. Swipe through to find the ones you missed.

And slide 7 has a small hint about 2027. 👀
${SIG}`],
["Hashtags","#2026recap #mostsaved #handloom #ahimsasilk #comingsoon"]]},

{d:"2026-12-31",day:"Thu 31 Dec",p:"LI",f:"Founder post",t:"3 things handloom brands should do in 2027",c:[
["Post",`Three things I think every handloom brand should do in 2027, including us:

1. Show the proof.
Weaver names on tags, loom videos of the actual piece, and cost breakdowns. Buyers want handloom, but they need a reason to trust it.

2. Teach before you sell.
Our most-shared posts this year taught something: a silk burn test, how to tell Chanderi from Maheshwari, how to store a saree. None of them were product shots.

3. Put the founder and the weavers on camera.
People follow people. Our best-performing posts all had a human face in them.

What we're working on next: [fill].

Happy New Year. Here's to a year of more looms running.

#Handloom #2027 #SustainableFashion #D2C`]]}
];
