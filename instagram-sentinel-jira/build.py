#!/usr/bin/env python3
"""Sentinel -> Jira Instagram Reel builder (1080x1920, captions burned in)."""
import subprocess, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sentinel-jira-reel.mp4")
W, H, FPS = 1080, 1920, 30
CAP = 3.4   # seconds per caption
FADE = 0.5  # crossfade length

# (image, header, [captions])
SCENES = [
    ("s1.png", "SENTINEL → JIRA", [
        "Microsoft Sentinel'de her gün\nyüzlerce incident...",
        "Peki bunlar Jira'ya otomatik\nticket olarak düşse?",
    ]),
    ("s2.png", "MİMARİ", [
        "Formül: Incident → Automation Rule\n→ Playbook → Jira Issue",
        "Playbook = Azure Logic App.\nJira'da kaydı o açar.",
    ]),
    ("s3.png", "GEREKENLER · AZURE", [
        "Sentinel'in açık olduğu\nLog Analytics workspace",
        "Roller: Microsoft Sentinel Contributor\n+ Logic App Contributor",
    ]),
    ("s4.png", "GEREKENLER · JIRA", [
        "Jira Cloud site URL'i +\nservis hesabının e-postası",
        "id.atlassian.com'dan API token\n+ proje anahtarı (örn. SOC)",
    ]),
    ("s5.png", "ADIM 1 · PLAYBOOK", [
        "Logic App oluştur. Tetikleyici:\n\"Microsoft Sentinel incident\"",
        "Kısayol: Content Hub'daki\nJira playbook şablonunu kur",
    ]),
    ("s6.png", "ADIM 2 · JIRA AKSİYONU", [
        "Jira connector → \"Create a new issue\"\n(URL + e-posta + API token)",
        "Eşle: Title → Summary,\nSeverity → Priority",
        "Incident linkini ve entity'leri\nDescription'a ekle",
    ]),
    ("s7.png", "ADIM 3 · OTOMASYON", [
        "Automation rule: \"When incident\nis created\" → Run playbook",
        "Sentinel'e playbook'un resource\ngroup'u için izin vermeyi unutma",
    ]),
    ("s8.png", "ADIM 4 · ÇİFT YÖNLÜ", [
        "Jira issue key'ini incident'a\nyorum olarak yaz",
        "Logic App'in managed identity'sine\nSentinel Responder rolü ver",
        "Jira'da kapanınca: Webhook →\nLogic App → incident Closed",
    ]),
    ("s9.png", "TEST ET ✓", [
        "Test incident oluştur →\nJira'da ticket'ı gör",
        "Kaydet, paylaş, takip et!\nDaha fazla SOC otomasyonu yolda",
    ]),
]

def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

def esc(s):
    return s.replace("\n", "\\N")

# ---- timeline
durs = [len(c) * CAP + FADE for _, _, c in SCENES]
starts, t = [], 0.0
for d in durs:
    starts.append(t); t += d - FADE
TOTAL = t + FADE

# ---- ASS subtitles
ass = [f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Head,Inter,62,&H00FFFFFF,&H00FFFFFF,&H00D47800,&H00000000,1,0,0,0,100,100,2,0,3,22,0,8,60,60,150,1
Style: Cap,Inter,58,&H00FFFFFF,&H00FFFFFF,&H40140A05,&H00000000,1,0,0,0,100,100,0,0,3,26,0,2,70,70,330,1
Style: Tag,Inter,34,&H00F5D46A,&H00FFFFFF,&H00000000,&H80000000,1,0,0,0,100,100,3,0,1,2,2,2,60,60,170,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"""]
for (img, head, caps), st, d in zip(SCENES, starts, durs):
    s0 = st + (FADE if st else 0) * 0.5
    ass.append(f"Dialogue: 1,{ts(s0)},{ts(st + d - FADE*0.5)},Head,,0,0,0,,{{\\fad(250,200)}}{esc(head)}")
    for k, c in enumerate(caps):
        a = st + k * CAP + (0.3 if k == 0 else 0)
        b = st + (k + 1) * CAP + (0 if k < len(caps) - 1 else FADE * 0.3)
        ass.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\fad(180,120)}}{esc(c)}")
ass.append(f"Dialogue: 2,{ts(0)},{ts(TOTAL)},Tag,,0,0,0,,#MicrosoftSentinel  #Jira  #SOC")
ass_path = os.path.join(HERE, "captions.ass")
open(ass_path, "w", encoding="utf-8").write("\n".join(ass) + "\n")

# ---- video graph
inputs, fg = [], []
for i, ((img, _, _), d) in enumerate(zip(SCENES, durs)):
    inputs += ["-loop", "1", "-framerate", str(FPS), "-t", f"{d:.3f}", "-i", os.path.join(HERE, "images", img)]
    n = int(round(d * FPS))
    zoom = f"1+0.10*on/{n}" if i % 2 == 0 else f"1.10-0.10*on/{n}"
    fg.append(
        f"[{i}:v]scale={W*2}:-2,crop={W*2}:{H*2},"
        f"zoompan=z='{zoom}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={W}x{H}:fps={FPS},"
        f"trim=duration={d:.3f},setpts=PTS-STARTPTS,format=yuv420p[v{i}]")
prev = "v0"
for i in range(1, len(SCENES)):
    off = starts[i]
    fg.append(f"[{prev}][v{i}]xfade=transition=fade:duration={FADE}:offset={off:.3f}[x{i}]")
    prev = f"x{i}"
# bottom gradient for readability + progress bar + captions
fg.append(
    f"[{prev}]"
    f"drawbox=x=0:y=0:w=iw*t/{TOTAL:.3f}:h=12:color=0x00B4FF@0.95:t=fill,"
    f"ass={ass_path}[out]")

cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *inputs,
       "-f", "lavfi", "-t", f"{TOTAL:.3f}", "-i", "anullsrc=r=44100:cl=stereo",
       "-filter_complex", ";".join(fg), "-map", "[out]", "-map", f"{len(SCENES)}:a",
       "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
       "-c:a", "aac", "-shortest", "-movflags", "+faststart", OUT]
print(f"Total duration: {TOTAL:.1f}s")
subprocess.run(cmd, check=True)
print("Wrote", OUT)
