# -*- coding: utf-8 -*-
"""
Generate a PowerPoint presentation summarising the VSL Tutor plan.
Run:  python scripts/generate_pptx.py
Output: vsl-tutor-pitch.pptx in the repo root.
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

# ── Brand colours ──────────────────────────────────────────────────────────────
ORANGE      = RGBColor(0xF9, 0x73, 0x16)
ORANGE_DARK = RGBColor(0xC2, 0x41, 0x02)
CREAM       = RGBColor(0xFF, 0xF7, 0xED)
WHITE       = RGBColor(0xFF, 0xFF, 0xFF)
DARK        = RGBColor(0x1C, 0x1C, 0x1C)
GRAY        = RGBColor(0x6B, 0x72, 0x80)
PINK        = RGBColor(0xEC, 0x48, 0x99)
SKY         = RGBColor(0x38, 0xBD, 0xF8)
LIGHT_GRAY  = RGBColor(0xD1, 0xD5, 0xDB)
DARK_CARD   = RGBColor(0x2A, 0x2A, 0x2A)

W = Inches(13.33)
H = Inches(7.5)

prs = Presentation()
prs.slide_width  = W
prs.slide_height = H

BLANK = prs.slide_layouts[6]


def solid(shape, colour):
    shape.fill.solid()
    shape.fill.fore_color.rgb = colour


def rect(slide, l, t, w, h, colour):
    s = slide.shapes.add_shape(1, l, t, w, h)
    solid(s, colour)
    s.line.fill.background()
    return s


def textbox(slide, text, l, t, w, h,
            size=18, bold=False, colour=DARK, align=PP_ALIGN.LEFT,
            italic=False):
    txb = slide.shapes.add_textbox(l, t, w, h)
    tf  = txb.text_frame
    tf.word_wrap = True
    p   = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size   = Pt(size)
    run.font.bold   = bold
    run.font.italic = italic
    run.font.color.rgb = colour
    return txb


def bullets(slide, items, l, t, w, h, size=16, colour=DARK):
    txb = slide.shapes.add_textbox(l, t, w, h)
    tf  = txb.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        r = p.add_run()
        r.text = f"  {item}"
        r.font.size = Pt(size)
        r.font.color.rgb = colour
    return txb


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 1 — Title
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, ORANGE)
rect(slide, 0, H - Inches(1.8), W, Inches(1.8), CREAM)

textbox(slide, "VSL Tutor",
        Inches(1), Inches(1.2), Inches(11.3), Inches(1.4),
        size=52, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)

textbox(slide, "A Vietnamese Vocabulary App for Kids (Ages 5-7)",
        Inches(1), Inches(2.8), Inches(11.3), Inches(0.8),
        size=24, colour=WHITE, align=PP_ALIGN.CENTER)

textbox(slide, "React + Vite PWA  |  Pre-generated audio  |  No backend  |  COPPA-compliant",
        Inches(1), Inches(3.7), Inches(11.3), Inches(0.6),
        size=16, colour=RGBColor(0xFF, 0xD7, 0xAA), align=PP_ALIGN.CENTER, italic=True)

textbox(slide, "Hoc Tieng Viet!",
        Inches(1), Inches(5.1), Inches(11.3), Inches(0.8),
        size=30, bold=True, colour=CREAM, align=PP_ALIGN.CENTER)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 2 — Opportunity
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "The Opportunity",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

cols_data = [
    ("Market Gap", [
        "Gus on the Go Vietnamese: stale since 2018",
        "VMonkey targets native speakers, not diaspora",
        "No child-specialized Vietnamese ASR exists",
        "1M+ Vietnamese-American heritage families underserved",
        "Apps teach Northern dialect; diaspora speaks Southern",
    ], RGBColor(0xFF, 0xED, 0xD5), ORANGE_DARK),
    ("Why Now", [
        "COPPA 2025 rule: early compliance = moat",
        "ElevenLabs & Chirp3-HD enable quality vi-VN TTS",
        "PWA + Cloudflare Pages = $0 infra to launch",
        "OpenMoji CC0 art covers all 80 vocabulary words",
        "React ecosystem has all kid-app UX primitives",
    ], RGBColor(0xE0, 0xF2, 0xFE), SKY),
]

for col, (title, items, bg, hdr_col) in enumerate(cols_data):
    lx = Inches(0.5) + col * Inches(6.4)
    rect(slide, lx, Inches(1.2), Inches(6.1), Inches(5.5), bg)
    textbox(slide, title,
            lx + Inches(0.25), Inches(1.35), Inches(5.6), Inches(0.55),
            size=18, bold=True, colour=hdr_col)
    bullets(slide, items,
            lx + Inches(0.2), Inches(2.0), Inches(5.7), Inches(4.5),
            size=14, colour=DARK)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 3 — Curriculum
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "The Curriculum: 80 Words, 8 Worlds",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

textbox(slide, "Southern Vietnamese primary  |  Northern toggle in settings  |  Classifiers taught implicitly",
        Inches(0.5), Inches(1.1), Inches(12.5), Inches(0.4),
        size=13, colour=GRAY, italic=True)

worlds = [
    ("Greetings",  "12 words", "xin chao, cam on, xin loi...",         ORANGE),
    ("Family",     "14 words", "ba, ma, ong noi, co, di, cau...",       PINK),
    ("Numbers",    "11 words", "khong -> muoi (0-10)",                  SKY),
    ("Colors",     "8 words",  "do, xanh duong, vang...",               RGBColor(0xA7, 0xF3, 0xD0)),
    ("Animals",    "12 words", "con cho, con meo, con voi...",          RGBColor(0xFD, 0xE6, 0x8A)),
    ("Body",       "10 words", "dau, mat, tay, chan...",                RGBColor(0xC4, 0xB5, 0xFD)),
    ("Food",       "12 words", "com, pho, banh mi, sua...",             RGBColor(0xFB, 0xCF, 0xE8)),
    ("Actions",    "10 words", "an, uong, ngu, chay...",                RGBColor(0xBF, 0xDB, 0xFC)),
]

cw = Inches(3.1)
ch = Inches(2.2)
ox = Inches(0.35)
oy = Inches(1.65)

for i, (name, count, examples, colour) in enumerate(worlds):
    col = i % 4
    row = i // 4
    lx = ox + col * (cw + Inches(0.08))
    ty = oy + row * (ch + Inches(0.12))
    rect(slide, lx, ty, cw, ch, colour)
    textbox(slide, name,
            lx + Inches(0.15), ty + Inches(0.15), cw - Inches(0.25), Inches(0.5),
            size=17, bold=True, colour=DARK)
    textbox(slide, count,
            lx + Inches(0.15), ty + Inches(0.65), cw - Inches(0.25), Inches(0.35),
            size=13, bold=True, colour=ORANGE_DARK)
    textbox(slide, examples,
            lx + Inches(0.15), ty + Inches(1.1), cw - Inches(0.3), Inches(1.0),
            size=12, colour=DARK, italic=True)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 4 — Pedagogy
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, DARK)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "How 5-7 Year Olds Actually Learn",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE)

principles = [
    ("Comprehensible Input + TPR",
     "Krashen + Asher: kids acquire 12-36 words/hr via physical response. Every word needs an action -- tap, drag, point."),
    ("Dual Coding is Non-Negotiable",
     "Image + audio must appear simultaneously (< 100ms). Text adds cognitive load for non-readers -- skip it."),
    ("Tones via Visuals, Not Names",
     "Coloured pitch arrows + mascot gesture tracing. Multimodal cues (Morett 2024) are the single biggest design lever."),
    ("Hidden Spaced Repetition",
     "Spacing effect works from age 4. Performance-based SRS, no self-rating, no visible due-card counts -- sparkles not numbers."),
    ("Collection Beats Streaks",
     "Radesky 2022 (JAMA): streaks harm under-8s. Khan Kids sticker-album model wins. Weekly parent email beats child-facing nags."),
]

for i, (title, body) in enumerate(principles):
    ty = Inches(1.2) + i * Inches(1.18)
    rect(slide, Inches(0.45), ty + Inches(0.08), Inches(0.55), Inches(0.55), ORANGE)
    textbox(slide, str(i + 1),
            Inches(0.45), ty + Inches(0.04), Inches(0.55), Inches(0.55),
            size=16, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)
    textbox(slide, title,
            Inches(1.15), ty, Inches(3.6), Inches(0.5),
            size=15, bold=True, colour=ORANGE)
    textbox(slide, body,
            Inches(1.15), ty + Inches(0.42), Inches(11.8), Inches(0.7),
            size=13, colour=LIGHT_GRAY)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 5 — Tech Stack
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "Tech Stack: Client-Only, $0 to Launch",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

stack = [
    ("Frontend",    "React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion"),
    ("Audio",       "Howler.js -- cross-browser MP3, sprite support, iOS Safari safe"),
    ("Images",      "OpenMoji CC0 SVGs -- covers all 80 words, zero attribution required"),
    ("Persistence", "Dexie.js (IndexedDB) -- profiles, stars, stickers, SRS data"),
    ("PWA",         "vite-plugin-pwa + Workbox -- installable, fully offline, audio CacheFirst"),
    ("TTS",         "ElevenLabs v3 or Google Chirp3-HD vi-VN -- pre-generated, native QC'd"),
    ("Hosting",     "Cloudflare Pages + R2 -- zero egress, closest CDN to diaspora users"),
    ("Auth",        "None in V1. Supabase ready for V2 when parent accounts are needed"),
]

for i, (label, detail) in enumerate(stack):
    ty = Inches(1.2) + i * Inches(0.76)
    rect(slide, Inches(0.45), ty, Inches(1.55), Inches(0.55), ORANGE)
    textbox(slide, label,
            Inches(0.5), ty + Inches(0.06), Inches(1.5), Inches(0.5),
            size=13, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)
    textbox(slide, detail,
            Inches(2.2), ty + Inches(0.08), Inches(10.8), Inches(0.5),
            size=14, colour=DARK)
    rect(slide, Inches(0.45), ty + Inches(0.6), Inches(12.6), Inches(0.02),
         RGBColor(0xE5, 0xE7, 0xEB))


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 6 — UX Flow
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "First Session: What a 6-Year-Old Sees",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

steps = [
    ("Mascot intro",    "Be Trau walks on, waves, says 'Xin chao!'\nOnly English = the child's own name"),
    ("World map",       "6 glowing world icons on a village map\nAnimal barn wiggles as a gentle nudge"),
    ("Flashcard",       "Dog illustration fills screen\nVoice says 'Con cho' - tap speaker to replay"),
    ("Tap-the-picture", "4 animal choices: 'Chi vao con cho'\nWrong = gentle shrug + glow correct. No red X."),
    ("Lesson complete", "Lotus petal bar fills - pho bowl overflows\n3 stars + water buffalo sticker flies into album"),
    ("Parent email",    "'Linh learned 12 words this week: con cho...'\nAsk her to show you! - weekly, not daily"),
]

sw = Inches(2.05)
sh = Inches(2.5)
ox2 = Inches(0.4)
oy2 = Inches(1.3)

for i, (title, body) in enumerate(steps):
    col = i % 3
    row = i // 3
    lx = ox2 + col * (sw + Inches(0.1))
    ty = oy2 + row * (sh + Inches(0.1))
    rect(slide, lx, ty, sw, sh, WHITE)
    rect(slide, lx, ty, sw, Inches(0.08), ORANGE)
    textbox(slide, str(i + 1),
            lx + Inches(0.1), ty + Inches(0.15), Inches(0.5), Inches(0.45),
            size=22, bold=True, colour=ORANGE)
    textbox(slide, title,
            lx + Inches(0.6), ty + Inches(0.2), sw - Inches(0.7), Inches(0.45),
            size=13, bold=True, colour=ORANGE_DARK)
    textbox(slide, body,
            lx + Inches(0.1), ty + Inches(0.75), sw - Inches(0.2), Inches(1.65),
            size=12, colour=GRAY)

textbox(slide, "Session target: 5-10 minutes  |  Ends on success  |  No streaks  |  No timers",
        Inches(0.4), Inches(6.85), Inches(12.5), Inches(0.45),
        size=13, colour=ORANGE_DARK, italic=True, align=PP_ALIGN.CENTER)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 7 — COPPA
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, DARK)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "COPPA 2025 Compliance -- Built In From Day 1",
        Inches(0.5), Inches(0.35), Inches(12.5), Inches(0.7),
        size=32, bold=True, colour=ORANGE)

textbox(slide, "FTC updated rule effective April 22, 2026 -- you are building under the new rule.",
        Inches(0.5), Inches(1.1), Inches(12.5), Inches(0.4),
        size=14, colour=LIGHT_GRAY, italic=True)

dos = [
    "Verifiable Parental Consent before any PII collection",
    "Collect only: parent email, child nickname, birth year, avatar",
    "Child profile nested under parent account (no child login)",
    "Voice loop uses Web Audio buffers -- discarded on next tap, never stored",
    "COPPA-safe analytics: PostHog EU or Plausible (not Firebase default)",
    "Parent portal: view / delete / export child data",
    "Math-challenge ParentGate guards settings and external links",
    "Plain-English privacy policy; kidSAFE certification targeted",
]

donts = [
    "No third-party advertising SDKs of any kind",
    "No behavioral advertising or profiling",
    "No countdown timers or streak-loss anxiety mechanics",
    "No leaderboards or social comparison features",
    "No in-app purchases visible to the child",
    "No voice recording persisted to any server",
    "No reading-dependent onboarding (child is pre-reader)",
    "No full birthdate -- birth year only",
]

for col, (header, items, hdr_col) in enumerate([
    ("Do", dos,   RGBColor(0x0D, 0x94, 0x88)),
    ("Don't", donts, RGBColor(0xDC, 0x26, 0x26)),
]):
    lx = Inches(0.45) + col * Inches(6.5)
    rect(slide, lx, Inches(1.65), Inches(6.2), Inches(5.5), DARK_CARD)
    textbox(slide, header,
            lx + Inches(0.2), Inches(1.75), Inches(5.8), Inches(0.5),
            size=17, bold=True, colour=hdr_col)
    bullets(slide, items,
            lx + Inches(0.15), Inches(2.3), Inches(5.9), Inches(4.7),
            size=12, colour=LIGHT_GRAY)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 8 — Competitive Landscape
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "Competitive Landscape",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

competitors = [
    ("Gus on the Go Vietnamese", "steal",
     "Map nav, flashcard+game structure, zero-pressure design",
     "Stale since 2018, no SRS, no Southern dialect"),
    ("Khan Academy Kids", "steal",
     "Sticker-album reward loop, character-driven UX, sparkle animations",
     "Not language-learning focused"),
    ("Duolingo ABC", "steal",
     "Audio-narrated lessons, removed streaks (right call for < 8)",
     "English only"),
    ("Endless Alphabet", "steal",
     "'Acted-out meaning' animation -- dramatise the word in context",
     "English only"),
    ("VMonkey", "learn",
     "Southern + Northern accent options, two-voice model",
     "Targets native Vietnamese kids; aggressive paywall"),
    ("Lingokids", "avoid",
     "Parent dashboard concept worth studying",
     "Feature-heavy UI, IAP visible to child, streak anxiety"),
]

for i, (name, action, steal, gap) in enumerate(competitors):
    col = i % 2
    row = i // 2
    lx = Inches(0.45) + col * Inches(6.45)
    ty = Inches(1.15) + row * Inches(2.0)
    colour = (RGBColor(0xEC, 0xFD, 0xF5) if action == "steal"
              else RGBColor(0xFF, 0xF3, 0xE0) if action == "learn"
              else RGBColor(0xFE, 0xE2, 0xE2))
    rect(slide, lx, ty, Inches(6.15), Inches(1.85), colour)
    badge_col = (RGBColor(0x05, 0x96, 0x69) if action == "steal"
                 else RGBColor(0xD9, 0x77, 0x06) if action == "learn"
                 else RGBColor(0xDC, 0x26, 0x26))
    badge_text = ("Steal" if action == "steal" else "Learn" if action == "learn" else "Avoid pattern")
    rect(slide, lx, ty, Inches(0.95), Inches(0.38), badge_col)
    textbox(slide, badge_text,
            lx + Inches(0.04), ty + Inches(0.04), Inches(0.92), Inches(0.35),
            size=10, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)
    textbox(slide, name,
            lx + Inches(1.05), ty + Inches(0.05), Inches(4.95), Inches(0.45),
            size=14, bold=True, colour=DARK)
    textbox(slide, "Steal: " + steal,
            lx + Inches(0.15), ty + Inches(0.55), Inches(5.85), Inches(0.5),
            size=12, colour=RGBColor(0x05, 0x96, 0x69))
    textbox(slide, "Gap: " + gap,
            lx + Inches(0.15), ty + Inches(1.05), Inches(5.85), Inches(0.65),
            size=12, colour=GRAY)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 9 — 12-Week Roadmap
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, CREAM)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "12-Week Solo-Dev Build Plan",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE_DARK)

phases = [
    ("Wks 1-2",  "Audio",       "Generate 80+ Vietnamese MP3s\n(ElevenLabs / Chirp3-HD)\nNative speaker QC every clip.\nTone accuracy is non-negotiable.",    ORANGE),
    ("Wks 3-4",  "Core Shell",  "React+Vite+Tailwind skeleton\nHowler.js audio\nDexie IndexedDB\nvite-plugin-pwa offline shell",                               RGBColor(0x63, 0x66, 0xF1)),
    ("Wks 5-6",  "UI + Assets", "World map + lesson nav\nOpenMoji SVG pipeline\nMascot Lottie animations\n(15 reactions)",                                     PINK),
    ("Wks 7-8",  "Exercises",   "Flashcard engine\nTap-the-picture engine\nMemory-match engine\nSticker reward system",                                        RGBColor(0x05, 0x96, 0x69)),
    ("Wks 9-10", "Polish",      "ParentGate\nN/S voice toggle\nHidden SRS scheduler\nWeekly parent email",                                                     SKY),
    ("Wks 11-12","Ship",        "COPPA privacy policy\nkidSAFE application\nPlaytesting: 5 real kids\nDeploy Cloudflare Pages",                                 RGBColor(0xD9, 0x77, 0x06)),
]

bw = Inches(12.65) / 6
oy3 = Inches(1.2)

for i, (weeks, phase, detail, colour) in enumerate(phases):
    lx = Inches(0.4) + i * bw
    rect(slide, lx + Inches(0.04), oy3, bw - Inches(0.08), Inches(0.75), colour)
    textbox(slide, weeks,
            lx + Inches(0.08), oy3 + Inches(0.03), bw - Inches(0.16), Inches(0.3),
            size=10, colour=WHITE, align=PP_ALIGN.CENTER)
    textbox(slide, phase,
            lx + Inches(0.08), oy3 + Inches(0.32), bw - Inches(0.16), Inches(0.38),
            size=13, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)
    rect(slide, lx + Inches(0.04), oy3 + Inches(0.75), bw - Inches(0.08), Inches(5.25),
         WHITE)
    textbox(slide, detail,
            lx + Inches(0.12), oy3 + Inches(0.9), bw - Inches(0.22), Inches(4.9),
            size=11, colour=DARK)

textbox(slide, "Total infra cost through launch: ~$0  |  Budget ~$300 for native voice actor rerecord (strongly recommended)",
        Inches(0.4), Inches(7.08), Inches(12.6), Inches(0.35),
        size=12, colour=ORANGE_DARK, italic=True, align=PP_ALIGN.CENTER)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 10 — Risks
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, DARK)
rect(slide, 0, 0, Inches(0.18), H, ORANGE)

textbox(slide, "Key Risks & Mitigations",
        Inches(0.5), Inches(0.35), Inches(12), Inches(0.7),
        size=32, bold=True, colour=ORANGE)

risks = [
    ("Audio tone quality",
     "A mispronounced tone teaches the wrong word. 'ma' (mom) with the wrong tone becomes 'ma' (rice seedling).",
     "Mandatory native-speaker QC on every file. Budget $300 for professional rerecord before real users."),
    ("iOS PWA limits",
     "No push notifications; manual Add-to-Home-Screen via share sheet; no background audio on lock screen.",
     "Onboarding animation shows install. Weekly email replaces push. Audio designed for foreground-only."),
    ("COPPA legal exposure",
     "FTC enforcement actions have cost apps $1M+ in fines. Voice recording + storage is the biggest trap.",
     "Built-in from day 1: no voice storage, no 3rd-party ads, minimal data, parent portal, kidSAFE cert."),
    ("No Vietnamese child ASR",
     "Zero child-specialized Vietnamese speech recognition exists. Generic ASR is 2-3x worse on children.",
     "V1 skips pronunciation scoring. 'Listen-record-compare' uses Web Audio buffers discarded on next tap."),
    ("Retention without streaks",
     "Streaks are the #1 retention mechanic in language apps -- and developmentally harmful for under-8s.",
     "Weekly parent email + sticker album + mascot relationship are the evidence-based alternatives."),
]

for i, (risk, problem, mitigation) in enumerate(risks):
    ty = Inches(1.15) + i * Inches(1.2)
    rect(slide, Inches(0.45), ty, Inches(12.55), Inches(1.1), DARK_CARD)
    textbox(slide, risk,
            Inches(0.65), ty + Inches(0.08), Inches(3.0), Inches(0.4),
            size=14, bold=True, colour=ORANGE)
    textbox(slide, problem,
            Inches(0.65), ty + Inches(0.52), Inches(5.8), Inches(0.55),
            size=11, colour=LIGHT_GRAY)
    rect(slide, Inches(6.7), ty + Inches(0.1), Inches(0.04), Inches(0.9), ORANGE)
    textbox(slide, mitigation,
            Inches(6.9), ty + Inches(0.1), Inches(5.95), Inches(0.9),
            size=11, colour=RGBColor(0xA7, 0xF3, 0xD0))


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 11 — Call to Action
# ══════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(BLANK)
solid(slide.background, ORANGE)
rect(slide, 0, H - Inches(2.0), W, Inches(2.0), CREAM)

textbox(slide, "Ship the Smaller, Gentler,\nAudio-First Thing First.",
        Inches(0.8), Inches(0.8), Inches(11.7), Inches(2.2),
        size=40, bold=True, colour=WHITE, align=PP_ALIGN.CENTER)

pillars = "80 words  |  8 worlds  |  Pre-generated native audio  |  Sticker rewards, no streaks  |  COPPA day 1  |  $0 infra"
textbox(slide, pillars,
        Inches(0.8), Inches(3.15), Inches(11.7), Inches(0.55),
        size=14, colour=RGBColor(0xFF, 0xD7, 0xAA), align=PP_ALIGN.CENTER, italic=True)

textbox(slide, "The hardest thing in this plan is not code or design -- it is the native-speaker audio QC pass.\nBuild everything fast and spend the time you save listening to your audio with a Vietnamese grandmother.",
        Inches(1.2), Inches(3.9), Inches(11.0), Inches(1.4),
        size=15, colour=WHITE, align=PP_ALIGN.CENTER, italic=True)

textbox(slide, "Hoc Tieng Viet!",
        Inches(0.8), Inches(5.4), Inches(11.7), Inches(0.7),
        size=28, bold=True, colour=CREAM, align=PP_ALIGN.CENTER)

textbox(slide, "Built with React + Vite + Cloudflare Pages",
        Inches(0.8), Inches(6.15), Inches(11.7), Inches(0.45),
        size=13, colour=RGBColor(0xFF, 0xD7, 0xAA), align=PP_ALIGN.CENTER)


# ── Save ───────────────────────────────────────────────────────────────────────
OUT = "vsl-tutor-pitch.pptx"
prs.save(OUT)
print(f"Saved -> {OUT}  ({len(prs.slides)} slides)")
