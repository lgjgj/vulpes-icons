// library-big: animated from Lucide "library-big" (ISC).
// Story — take a book out and put it back: the leaning book presses on the stack, then stands up and is lifted out;
// after a pause it drops back onto the shelf with a thud, and as it falls back to lean, it knocks the stack into a
// wobble.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'library-big',
  source: { library: 'lucide', name: 'library-big' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    { p: 'books', o: [7, 21], el: '<rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/>' },
    // in Lucide's drawing this book leans about 20° left against the stack; it pivots on its bottom-left corner (the
    // corner on the floor while it leans), so turning right stands it up
    {
      p: 'lean',
      o: [17.4, 20.7],
      el: '<path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/>'
    }
  ]),
  hover: [
    { p: 'lean', prop: 'rotate', k: [[0, 0], [8, 10], [16, -2], [24, 0]] },
    { p: 'lean', prop: 'y', k: [[0, 0], [8, -1.6], [16, 0.3], [24, 0]] }
  ],
  click: [
    // press → stand up (22°) → hold → dropped back, tip left into the stack (falling faster) → bounce twice and rest
    // against it
    { p: 'lean', prop: 'rotate', k: [[0, 0], [6, -4], [16, 22], [32, 22, 'in'], [40, -3], [45, 1], [50, 0]] },
    // lift up (out) → float a little → drop back, faster → bounce once
    { p: 'lean', prop: 'y', k: [[0, 0], [8, 0], [18, -4.6], [24, -5, 'in'], [31, 0], [34, -0.6], [38, 0]] },
    { p: 'books', prop: 'x', k: [[0, 0], [40, 0, 'lin'], [42, -1], [46, 0.4], [51, 0]] }
  ],
  impact: [31, 40],
  optical: { s: 0.93, dx: 0.256, dy: 0 }
}
