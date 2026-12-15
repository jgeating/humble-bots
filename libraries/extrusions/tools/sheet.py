"""sheet.py out.png img1 img2 ... : 2-column contact sheet with filenames, each image scaled to 520 px wide."""
import sys, cv2, numpy as np, os
out, fs = sys.argv[1], sys.argv[2:]
tiles = []
for f in fs:
    a = cv2.imread(f); s = 520 / a.shape[1]; a = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    a = cv2.copyMakeBorder(a, 30, 5, 5, 5, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    cv2.putText(a, os.path.basename(f), (5, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
    tiles.append(a)
H = max(t.shape[0] for t in tiles)
tiles = [cv2.copyMakeBorder(t, 0, H - t.shape[0], 0, 0, cv2.BORDER_CONSTANT, value=(255, 255, 255)) for t in tiles]
if len(tiles) % 2: tiles.append(np.full_like(tiles[0], 255))
rows = [np.hstack(tiles[i:i + 2]) for i in range(0, len(tiles), 2)]
cv2.imwrite(out, np.vstack(rows))
