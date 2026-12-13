#!/usr/bin/env python3
"""Generate the 4K Fixly 247 Services-page photograph from a licensed Unsplash photo.

Carriza Maiquez, https://unsplash.com/photos/RTdvy9izXvw (Unsplash License).
The edited customer-support dashboard is illustrative, not live customer data.
"""
from __future__ import annotations
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image, ImageDraw, ImageFont, ImageFilter

URLS = [
    "https://unsplash.com/photos/RTdvy9izXvw/download?force=true&w=2048",
    "https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-desk-RTdvy9izXvw/download?force=true&w=2048",
]

def load_photo():
    errors = []
    for url in URLS:
        try:
            req = Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; Fixly247ImageBuild/1.0)"})
            with urlopen(req, timeout=40) as response:
                payload = response.read()
            photo = Image.open(BytesIO(payload)).convert("RGB")
            if photo.width < 1000 or photo.height < 600:
                raise ValueError(f"Unexpected source resolution {photo.size}")
            return photo.resize((2048, 1286), Image.Resampling.LANCZOS)
        except Exception as exc:
            errors.append(f"{url}: {type(exc).__name__}: {exc}")
    raise RuntimeError("Could not retrieve the licensed Unsplash source. " + " | ".join(errors))

photo = load_photo()
W, H = 1120, 631
screen = Image.new("RGB", (W, H), "#f1f5f1")
d = ImageDraw.Draw(screen)
font_base = "/usr/share/fonts/truetype/dejavu/DejaVuSans"
def font(n, bold=False):
    return ImageFont.truetype(font_base + ("-Bold" if bold else "") + ".ttf", n)
def txt(x, y, value, n, col="#213b35", bold=False):
    d.text((x, y), value, font=font(n, bold), fill=col)
def box(coords, color, r=12):
    d.rounded_rectangle(coords, radius=r, fill=color)

d.rectangle((0, 0, 240, H), fill="#15383b")
d.rectangle((240, 0, W, 82), fill="#ffffff")
d.line((240, 81, W, 81), fill="#dce7df", width=2)
box((25, 22, 71, 67), "#bfe3d4")
d.ellipse((38, 33, 59, 55), fill="#317a62")
txt(84, 21, "FIXLY 247", 22, "#ffffff", True)
txt(84, 55, "SUPPORT OPERATIONS", 11, "#a7cdc1", True)
txt(25, 118, "WORKSPACE", 13, "#8dbab0", True)
for name, y in [("Overview", 165), ("Inbox / Live chat", 221), ("Phone support", 278), ("Email support", 335), ("IT help desk", 392)]:
    if y == 221:
        box((15, y-12, 225, y+38), "#2b6260")
    box((29, y, 46, y+18), "#66b298" if y == 221 else "#346369", 4)
    txt(55, y-2, name, 16, "#ffffff" if y == 221 else "#c4ded6", y == 221)
box((20, 536, 218, 614), "#245354")
txt(38, 553, "HUMAN-LED", 16, "#ecfff5", True)
txt(38, 581, "AI-ASSISTED", 15, "#9bd9be", True)

txt(271, 23, "Customer Care Dashboard", 26, "#28413a", True)
txt(272, 58, "Illustrative support workspace", 13, "#7b9186")
box((933, 24, 1090, 61), "#e2f2e9", 18)
d.ellipse((949, 38, 961, 50), fill="#3dab77")
txt(969, 33, "Team online", 14, "#28704e", True)

txt(273, 110, "CUSTOMER CONVERSATIONS", 15, "#418b6f", True)
txt(270, 143, "Clear answers. Happier customers.", 30, "#1f3f37", True)
txt(270, 190, "One connected place for questions, updates and resolutions.", 16, "#6d8175")

box((264, 244, 1092, 607), "#ffffff", 16)
d.rounded_rectangle((264,244,1092,607),radius=16,outline="#dce9df",width=2)
txt(289, 264, "Conversation queue", 19, "#254036", True)
for y, initial, title, sub, active in [
    (312, "M", "Maya R.  -  Order inquiry", "Could you check order #1048?", True),
    (404, "A", "Alex  -  Booking change", "Appointment rescheduling", False),
    (495, "J", "Jordan  -  Help desk", "Technical support inquiry", False),
]:
    box((287,y,611,y+78), "#e6f2eb" if active else "#f6f8f5", 12)
    box((298,y+14,340,y+56), "#b9dfcc" if active else "#e1ebe4", 10)
    txt(312,y+23,initial,19, "#276e52",True)
    txt(350,y+13,title,14,"#2e4c3f", True)
    txt(350,y+43,sub,12,"#74887b")
d.line((638,270,638,592),fill="#dce8df",width=2)
txt(662,265,"Order #1048",19,"#284739",True)
box((963,259,1074,289),"#e6f2e9",15)
txt(978,266,"Resolved",13,"#2e8555",True)
txt(663,309,"CUSTOMER",11,"#8ca79a",True)
box((663,331,971,387),"#edf3ef",12)
txt(680,345,"Hi, where is my order?",15)
txt(835,405,"FIXLY 247 SUPPORT",10,"#46906e",True)
box((743,426,1075,499),"#d8efdf",12)
txt(764,438,"Good news! It's on its way",14,"#276144",True)
txt(764,466,"and arriving tomorrow.",14,"#276144")
txt(664,517,"CUSTOMER",11,"#8ca79a",True)
box((663,535,965,587),"#edf3ef",12)
txt(681,546,"Perfect, thank you!",15)

# Preserve the original MacBook bezel and physically correct perspective.
x0,y0,x1,y1=147,231,1266,862
screen=screen.resize((x1-x0,y1-y0),Image.Resampling.LANCZOS)
photo.paste(screen,(x0,y0))
photo=photo.resize((3840,2411),Image.Resampling.LANCZOS)
photo=photo.filter(ImageFilter.UnsharpMask(radius=1.1,percent=95,threshold=3))
out=Path("public/assets/fixly247-services-hero-4k.webp")
out.parent.mkdir(parents=True,exist_ok=True)
photo.save(out,"WEBP",quality=88,method=6)
print("Generated",out,photo.size,"bytes=",out.stat().st_size)
