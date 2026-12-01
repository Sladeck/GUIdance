# Contrast of two colours [WCAG-1.4.3]

The formula:

1. Each channel c (0 to 255): v = c / 255; linear = v / 12.92 if v <= 0.04045, else ((v + 0.055) / 1.055) ^ 2.4.
2. Luminance L = 0.2126 R + 0.7152 G + 0.0722 B (linear values).
3. Ratio = (lighter L + 0.05) / (darker L + 0.05). Round down, never up: 4.499 fails 4.5.

A translucent foreground (`opacity`, an alpha colour) is blended with its background first, channel by channel: front x alpha + back x (1 - alpha), rounded to a whole number. The background used is opaque: for a translucent layer, take the colour it ends up as.

Ratios written in comments (in a token file, a theme or a design document) are claims, not checks: they go stale when a value changes. Recompute every pair you report on or rely on (by hand when no command can run), and say when a recomputed ratio differs from its comment.

## Computed, when you can run a command

The power of 2.4 is where arithmetic by hand goes wrong, so compute whenever you can run a command. Write a one-off command yourself, in Python or Node, whichever the machine has, that applies the formula above to every pair in one run and prints each pair's ratio, cut to two decimals, its threshold and pass or fail. It reads no file and writes none. For example:

```
python3 -c "
def L(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[v/12.92 if v<=0.04045 else ((v+0.055)/1.055)**2.4 for v in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
for f,b,t in [('999999','ffffff',4.5),('6e7781','ffffff',3)]:
    a,z=sorted((L(f),L(b)));r=(z+0.05)/(a+0.05)
    print(f,b,'%.2f'%(int(r*100)/100),t,'pass' if r>=t else 'FAIL')
"
```

The example takes 6-digit hex: double the digits of a 3-digit colour, and blend a translucent colour first as above. Say that the ratios were computed with a command. If the command is refused, or nothing can run code, work by hand.

## By hand

Show the working, and say that the ratios were worked out by hand. Keep the work small: compute each colour's luminance once and keep it in a working table of colours and luminances, then every ratio is one division.

## Either way

Name the pairs within 0.3 of their threshold, so the user can verify those themselves: they have no margin, and a rendering difference (font smoothing, a translucent layer the code did not show) can tip them.

A colour used on several surfaces only needs checking against the surface closest to it in luminance: the others have more contrast.
