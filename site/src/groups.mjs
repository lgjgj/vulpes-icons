// The website's groups, by what an icon is for. Every icon name must be in exactly one group (site.mjs checks);
// an icon from another library goes with the Lucide icon of the same name.
export const GROUPS = [
  {
    id: 'arrows',
    title: 'Arrows & direction',
    names: ['arrow-up', 'arrow-down', 'arrow-left', 'arrow-right', 'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right', 'chevrons-up', 'chevrons-down', 'chevrons-left', 'chevrons-right', 'undo-2', 'redo-2', 'rotate-cw', 'rotate-ccw', 'refresh-cw', 'refresh-ccw', 'download', 'upload', 'external-link', 'log-out']
  },
  {
    id: 'actions',
    title: 'Actions',
    names: ['check', 'x', 'plus', 'minus', 'copy', 'save', 'trash-2', 'pencil', 'pen-line', 'search-sparkles', 'funnel', 'list-filter', 'sliders-horizontal', 'settings', 'share-2', 'link', 'paperclip', 'pin', 'bookmark', 'send', 'play', 'pause', 'wand-sparkles', 'sparkles', 'zap', 'wrench']
  },
  {
    id: 'status',
    title: 'Status & time',
    names: ['info', 'circle-help', 'circle-check', 'circle-x', 'circle-exclamation-point', 'circle-slash', 'triangle-exclamation-point', 'bell', 'loader-circle', 'activity', 'heart-pulse', 'clock', 'calendar', 'calendar-clock']
  },
  {
    id: 'files',
    title: 'Files & writing',
    names: ['file-text', 'file-plus', 'file-diff', 'files', 'folder-open', 'archive', 'box', 'book-open', 'book-marked', 'notebook-text', 'notebook-pen', 'library-big', 'bold', 'italic', 'strikethrough', 'heading-2', 'quote', 'highlighter', 'layers', 'image', 'list-checks', 'list-tree']
  },
  {
    id: 'people',
    title: 'People & messages',
    names: ['user', 'users', 'users-round', 'mail', 'message-circle', 'message-circle-more', 'message-square-plus', 'phone', 'mic', 'volume-2', 'thumbs-up', 'heart', 'star', 'hand', 'bot']
  },
  {
    id: 'interface',
    title: 'Interface',
    names: ['menu', 'ellipsis', 'panel-left', 'panel-right', 'columns-2', 'square', 'keyboard', 'monitor', 'terminal', 'eye', 'eye-off', 'lock', 'lock-open', 'key-round', 'sun', 'moon', 'languages', 'house']
  },
  {
    id: 'objects',
    title: 'Objects & places',
    names: ['earth', 'globe', 'map-pin', 'camera', 'chart-column', 'graph-ring', 'rocket', 'lightbulb', 'plug', 'stethoscope']
  }
]

// the icons the playground tours through (the first is shown first)
export const PICKS = ['wand-sparkles', 'search-sparkles', 'bell', 'settings', 'layers', 'heart', 'download', 'sun', 'rocket']
