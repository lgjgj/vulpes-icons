// The prototype libraries: how each names its icons in JS, its default stroke width and licence.
// Subpath exports mirror each library's own naming, so switching is mostly an import-path change:
//   lucide-react ArrowUp → vulpes-icons-react ArrowUp · @tabler/icons-react IconSearch → vulpes-icons-react/tabler IconSearch
//   @heroicons/react/24/outline MagnifyingGlassIcon → vulpes-icons-react/heroicons MagnifyingGlassIcon
//   iconoir-react Search → vulpes-icons-react/iconoir Search · react-feather Search → vulpes-icons-react/feather Search
export const pascal = (name) => name.split(/[-_]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('')
export const LIBRARIES = {
  lucide: { title: 'Lucide', strokeWidth: 2, license: 'ISC', exportName: (n) => pascal(n), aliases: (n) => [pascal(n) + 'Icon'], repo: 'https://github.com/lucide-icons/lucide' },
  tabler: { title: 'Tabler Icons', strokeWidth: 2, license: 'MIT', exportName: (n) => 'Icon' + pascal(n), aliases: () => [], repo: 'https://github.com/tabler/tabler-icons', strokeProp: true },
  heroicons: { title: 'Heroicons (24 outline)', strokeWidth: 1.5, license: 'MIT', exportName: (n) => pascal(n) + 'Icon', aliases: () => [], repo: 'https://github.com/tailwindlabs/heroicons' },
  iconoir: { title: 'Iconoir', strokeWidth: 1.5, license: 'MIT', exportName: (n) => pascal(n), aliases: () => [], repo: 'https://github.com/iconoir-icons/iconoir' },
  feather: { title: 'Feather', strokeWidth: 2, license: 'MIT', exportName: (n) => pascal(n), aliases: () => [], repo: 'https://github.com/feathericons/feather' }
}
