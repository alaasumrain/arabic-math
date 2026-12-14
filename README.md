# Arabic Math

Keep a Western equation like `x + 2 = 9` in its intended order inside an Arabic sentence. KaTeX breaks inline math into boxes so it can wrap. A right-to-left paragraph can reverse those boxes. This stylesheet isolates the formula while leaving the surrounding words in Arabic reading order.

![At 390 pixels the unstyled equation reads 9 = 2 + x. With the stylesheet it reads x + 2 = 9.](preview.png)

## Use with KaTeX

Copy math.css and digits.js into your project. Load the stylesheet after KaTeX CSS. With KaTeX loaded globally:

```html
<link rel="stylesheet" href="./math.css">
<p class="arabic-math" lang="ar" dir="rtl">
  حلّ المعادلة <span id="eq"></span>
</p>
<script type="module">
  import { asciiDigits } from './digits.js';
  katex.render(asciiDigits('x + ٢ = ۹'), document.getElementById('eq'));
</script>
```

The optional helper converts both Arabic-Indic digit sets everywhere in the input, including text commands. It leaves decimal separators unchanged. Pass only the math fragment. Wide display equations scroll horizontally. Keep intentionally right-to-left notation outside this scope. This package does not translate TeX or implement mirrored mathematical notation.

## Try it locally

Use Node.js 22 or later. Run `npm ci`, then serve the checkout locally with `python3 -m http.server 8000 --bind 127.0.0.1` and open [the playground](http://127.0.0.1:8000/demo.html). Try both digit sets and the wide display example.

## Test and contribute

Run `npx playwright install chromium` and `npm test`. The browser test measures the horizontal positions of real KaTeX boxes at 390px. For rendering reports, include a minimal TeX example, paragraph direction, browser version, viewport width and expected reading order. Use synthetic examples without personal information.

MIT license. KaTeX and Vazirmatn are separate demo dependencies.
