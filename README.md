# Arabic Math

[Try the live playground](https://alaasumrain.github.io/arabic-math/) · [React and Next.js](#react-and-nextjs) · [Report a rendering problem](https://github.com/alaasumrain/arabic-math/issues/new)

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

## React and Next.js

Install the tagged GitHub release directly with npm. No registry account is required.

```sh
npm install https://github.com/alaasumrain/arabic-math/archive/refs/tags/v0.1.0.tar.gz katex@0.16.47
```

Import the styles once in your React entry file or Next.js App Router root layout.

```js
import 'katex/dist/katex.min.css';
import '@alaasumrain/arabic-math/math.css';
```

Use a ref so KaTeX renders only inside the empty span. The client directive lets the same example work in the Next.js App Router.

```jsx
'use client';

import { useEffect, useRef } from 'react';
import katex from 'katex';
import { asciiDigits } from '@alaasumrain/arabic-math';

export default function Equation({ tex = 'x + ٢ = ۹' }) {
  const target = useRef(null);
  useEffect(() => {
    katex.render(asciiDigits(tex), target.current, {
      trust: false, throwOnError: false, maxExpand: 200, maxSize: 10
    });
  }, [tex]);
  return (
    <p className="arabic-math" lang="ar" dir="rtl">
      حلّ المعادلة <span ref={target} />
    </p>
  );
}
```

## Try it locally

Use Node.js 22 or later. Run `npm ci`, then serve the checkout locally with `python3 -m http.server 8000 --bind 127.0.0.1` and open [the playground](http://127.0.0.1:8000/demo.html). Try both digit sets and the wide display example.

## Test and contribute

Run `npx playwright install chromium` and `npm test`. For all three browsers, run `npx playwright install chromium firefox webkit` and `ALL_BROWSERS=1 npm test`. The browser test measures the horizontal positions of real KaTeX boxes at 390px. For rendering reports, include a minimal TeX example, paragraph direction, browser version, viewport width and expected reading order. Use synthetic examples without personal information.

MIT license. KaTeX and Vazirmatn are separate demo dependencies.

Run `npm run build` to refresh the GitHub Pages site in `docs/` after editing the demo or library. The site serves KaTeX and Vazirmatn locally. Their licenses are in `docs/katex-license.txt` and `docs/vazirmatn-license.txt`.
