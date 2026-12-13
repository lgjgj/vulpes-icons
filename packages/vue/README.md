# vulpes-icons-vue

Animated line icons for Vue ≥ 3.3. At rest they look exactly like Lucide, Tabler, Heroicons, Iconoir or Feather icons.
On hover they play a short preview, and on click a small story about what the button does.

```bash
npm i vulpes-icons-vue
```

```vue
<script setup>
import { Trash2 } from 'vulpes-icons-vue'               // Lucide names, like lucide-vue-next
import { IconBell } from 'vulpes-icons-vue/tabler'      // like @tabler/icons-vue; `stroke` = stroke width
</script>

<template>
  <button @click="remove"><Trash2 :size="18" /> Delete</button>
</template>
```

Props: `size`, `color`, `strokeWidth`, `absoluteStrokeWidth`, `trigger` (`'auto'` | `'self'` | `'none'`), `press`,
`optical`. `MotionIcon` plays any icon definition (`<MotionIcon :icon="def" />`), and `playIcon(svg, 'click')` plays
one from code.

Documentation, the icon list and licences: https://github.com/patton174/vulpes-icons
