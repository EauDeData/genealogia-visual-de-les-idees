"""Generate placeholder frames (one per period) with OpenCV.

Flat coloured rectangles with a transparent centre, no texture: they are placeholders
until real frames are chosen. The page uses each PNG as a CSS `border-image`, so the
frame adapts to the proportions of any artwork. The present-day frame is a generic
social-media feed card (header with avatar, image, row of icons and text lines).

Usage:  python3 p3/frames.py   ->  p3/frames/<era>.png  (+ the slice sizes printed)
"""
import os

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "frames")
S = 600  # side of each square source image


def bgr(hex_):
    h = hex_.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return (b, g, r, 255)


def plain(outer, inner, t, fillet=0.18):
    """Square frame: band of width t in `outer`, with a thin inner fillet in `inner`."""
    img = np.zeros((S, S, 4), np.uint8)
    img[:] = bgr(outer)
    f = max(2, int(t * fillet))
    cv2.rectangle(img, (t - f, t - f), (S - t + f - 1, S - t + f - 1), bgr(inner), -1)
    img[t:S - t, t:S - t] = 0  # transparent window
    return img, (t, t, t, t)


def feed_card():
    """Generic social feed post: white card, header, image window, icons, caption lines."""
    W, H = S, 780
    top, side, bottom = 96, 14, 170
    img = np.zeros((H, W, 4), np.uint8)
    img[:] = bgr("#FFFFFF")
    line = bgr("#DBDBDB")
    ink = bgr("#262626")
    grey = bgr("#C7C7C7")
    cv2.rectangle(img, (0, 0), (W - 1, H - 1), line, 2)
    # header: avatar + user name + dots
    cv2.circle(img, (48, 48), 26, bgr("#A9B7C6"), -1, cv2.LINE_AA)
    cv2.circle(img, (48, 48), 30, bgr("#B46A72"), 3, cv2.LINE_AA)
    cv2.rectangle(img, (92, 34), (250, 46), ink, -1)
    cv2.rectangle(img, (92, 56), (190, 64), grey, -1)
    for x in (W - 56, W - 44, W - 32):
        cv2.circle(img, (x, 48), 3, ink, -1, cv2.LINE_AA)
    # icons row (outlines): heart, speech bubble, paper plane, bookmark
    y = H - bottom + 40
    heart = np.array([[40, y - 6], [48, y - 14], [56, y - 14], [62, y - 6], [40, y + 16],
                      [18, y - 6], [24, y - 14], [32, y - 14]], np.int32)
    cv2.polylines(img, [heart], True, ink, 3, cv2.LINE_AA)
    cv2.circle(img, (100, y), 15, ink, 3, cv2.LINE_AA)
    cv2.line(img, (88, y + 10), (84, y + 18), ink, 3, cv2.LINE_AA)
    plane = np.array([[140, y - 14], [172, y - 14], [154, y + 16], [150, y]], np.int32)
    cv2.polylines(img, [plane], True, ink, 3, cv2.LINE_AA)
    mark = np.array([[W - 52, y - 16], [W - 28, y - 16], [W - 28, y + 16], [W - 40, y + 6], [W - 52, y + 16]], np.int32)
    cv2.polylines(img, [mark], True, ink, 3, cv2.LINE_AA)
    # likes + caption lines
    cv2.rectangle(img, (20, y + 40), (160, y + 52), ink, -1)
    cv2.rectangle(img, (20, y + 68), (W - 90, y + 78), grey, -1)
    cv2.rectangle(img, (20, y + 92), (W - 200, y + 102), grey, -1)
    img[top:H - bottom, side:W - side] = 0  # transparent image window
    return img, (top, side, bottom, side)


# period id -> (outer colour, inner fillet colour, band width)
PLAIN = {
    "antiguitat": ("#9C5A3C", "#6E3B26", 70),
    "medieval": ("#B8963E", "#7A5F1E", 80),
    "renaixement": ("#5A3E2B", "#C9A24A", 75),
    "barroc": ("#C9A24A", "#8A6A22", 95),
    "illustracio": ("#D8C08A", "#A68A4E", 60),
    "romanticisme": ("#2F3A2F", "#7D8C6A", 70),
    "modernitat": ("#3A3A3A", "#8C8C8C", 40),
    "avantguardes": ("#111111", "#111111", 18),
    "contemporani": ("#FFFFFF", "#E2E2E2", 22),
}


def main():
    os.makedirs(OUT, exist_ok=True)
    slices = {}
    for era, (outer, inner, t) in PLAIN.items():
        img, sl = plain(outer, inner, t)
        cv2.imwrite(os.path.join(OUT, f"{era}.png"), img)
        slices[era] = sl
    img, sl = feed_card()
    cv2.imwrite(os.path.join(OUT, "present.png"), img)
    slices["present"] = sl
    for k, v in slices.items():
        print(k, v, "source", 780 if k == "present" else S)


if __name__ == "__main__":
    main()
