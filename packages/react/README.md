# vulpes-icons-react

Animated line icons for React ≥ 18. At rest they look exactly like Lucide, Tabler, Heroicons, Iconoir or Feather
icons. On hover they play a short preview, and on click a small story about what the button does.

```bash
npm i vulpes-icons-react
```

```jsx
import { Trash2 } from 'vulpes-icons-react'              // Lucide names, like lucide-react (also Trash2Icon)
import { IconBell } from 'vulpes-icons-react/tabler'     // like @tabler/icons-react; `stroke` = stroke width

<button onClick={remove}><Trash2 size={18} /> Delete</button>
```

Props: `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`, `trigger` (`'auto'` | `'self'` | `'none'`), `press`,
`optical`; everything else goes to the `<svg>`. `MotionIcon` plays any icon definition (`<MotionIcon icon={def} />`),
and `playIcon(svg, 'click')` plays one from code.

Documentation, the icon list and licences: https://github.com/patton174/vulpes-icons
