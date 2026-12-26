# -*- coding: utf-8 -*-
import io

with io.open('exhibit.css', 'r', encoding='utf-8') as f:
    css = f.read()
with io.open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. make a.hint position:relative so z-index actually applies
css = css.replace(
    '.p-cover .hint{position:absolute;right:56px;bottom:44px;',
    '.p-cover .hint{position:relative;right:auto;bottom:auto;'
)

# 2. add the "now" line rule (muted, same family as the kicker text)
css = css.replace(
    ".p-cover .hint b{font-family:'Archivo';font-weight:900}",
    ".p-cover .hint b{font-family:'Archivo';font-weight:900}\n"
    ".p-cover .now{font:600 .62rem/1 'IBM Plex Mono',monospace;"
    "letter-spacing:.1em;text-transform:uppercase;color:#8a8494;margin-top:1rem;max-width:46ch}"
)

# 3. move the first orange circle so it does not sit over the hero button.
#    shifted left:70px -> left:108px, keep width/height/color/top the same.
html = html.replace(
    '<div class="sh circle" style="width:150px;height:150px;background:#F26B3A;top:38%;left:70px"></div>',
    '<div class="sh circle" style="width:150px;height:150px;background:#F26B3A;top:38%;left:108px"></div>'
)

# 4. inject the now line under the hero sentence (renders from CONFIG.now)
html = html.replace(
    '<p class="say">I make LLMs run faster on the GPU you already own. This is an exhibition of the measurements.</p>\n    </div>',
    '<p class="say">I make LLMs run faster on the GPU you already own. This is an exhibition of the measurements.</p>\n      <p class="now" id="now-line"></p>\n    </div>'
)

with io.open('exhibit.css', 'w', encoding='utf-8') as f:
    f.write(css)
with io.open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print('done')
print('hint rule is position:relative:', '.p-cover .hint{position:relative' in css)
print('now rule present:', '.p-cover .now{' in css)
print('cover circle left:108px:', 'top:38%;left:108px' in html)
print('now line element present:', 'id="now-line"' in html)
