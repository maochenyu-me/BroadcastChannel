# Themes

BroadcastChannel always loads its complete **Base** theme. A theme selection is either Base alone or Base plus one CSS override loaded through `HEADER_INJECT`. Overrides change presentation only: BroadcastChannel still owns the routes, complete Telegram feed, reactions, comments, media, search, RSS, and other product behavior.

There is no automatic Bear CSS download or theme registry. `THEME` selects one built-in override by name; `HEADER_INJECT` remains available for custom raw HTML. Do not set both. The header provides a three-state mode toggle (`system` → `light` → `dark`) for Base and Aria; fixed-light and fixed-dark overrides keep their own `color-scheme` contract.

## Built-in themes

Use either the space-free `THEME` value or the equivalent `HEADER_INJECT` configuration:

| Theme            | Light and dark behavior             | `THEME`            | `HEADER_INJECT`                                                               |
| ---------------- | ----------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| Base             | System, light, or dark (toggle)     | unset              | Leave empty                                                                   |
| Sepia            | Fixed light, warm-paper palette     | `sepia`            | `HEADER_INJECT='<link rel="stylesheet" href="/themes/sepia.css">'`            |
| Aria             | System, light, or dark (toggle)     | `aria`             | `HEADER_INJECT='<link rel="stylesheet" href="/themes/aria.css">'`             |
| Terminal Amber   | Fixed dark, amber accent            | `terminal-amber`   | `HEADER_INJECT='<link rel="stylesheet" href="/themes/terminal-amber.css">'`   |
| Terminal Green   | Fixed dark, green accent            | `terminal-green`   | `HEADER_INJECT='<link rel="stylesheet" href="/themes/terminal-green.css">'`   |
| Terminal Cyan    | Fixed dark, cyan accent             | `terminal-cyan`    | `HEADER_INJECT='<link rel="stylesheet" href="/themes/terminal-cyan.css">'`    |
| Terminal Magenta | Fixed dark, magenta accent          | `terminal-magenta` | `HEADER_INJECT='<link rel="stylesheet" href="/themes/terminal-magenta.css">'` |
| HN News          | Fixed light, full-post news feed    | `hn-news`          | `HEADER_INJECT='<link rel="stylesheet" href="/themes/hn-news.css">'`          |
| TG Channel       | Fixed light, single-column messages | `tg-channel`       | `HEADER_INJECT='<link rel="stylesheet" href="/themes/tg-channel.css">'`       |
| ZAE              | Fixed light, compact document sheet | `zae`              | `HEADER_INJECT='<link rel="stylesheet" href="/themes/zae.css">'`              |
| Polar            | Fixed light, minimal 760px column   | `polar`            | `HEADER_INJECT='<link rel="stylesheet" href="/themes/polar.css">'`            |

Aria uses a neutral, system-sans presentation with a warm-paper light palette, near-black dark palette, a dashed square-line grid wash, and larger media radii. Its light, dark, and system modes are selectable from the header toggle. Sepia uses a fixed light palette and system-sans typography. All four Terminal variants use the same square, fixed-dark, Fira Code–first monospace design (loaded from Google Fonts when available); only their background, surface, accent, muted, border, and visited-link palettes differ.

HN News is a compact, utilitarian full-post feed with a warm light canvas, orange accent, dense metadata, a story-title hierarchy above each available post title, and a readable 640px post column; it does not collapse posts into summaries. TG Channel uses a cool page backdrop and one centered message column with the real channel avatar repeated for each entry, its channel title, and message time; it has no right-side profile card. ZAE uses a light, compact document sheet with a reduced identity header, technical toolbar, restrained rules, and a monospace body with system sans-serif fallbacks for Chinese. These three themes deliberately fix `color-scheme: light`; they do not switch with the system preference.

Polar is an original BroadcastChannel theme with a fixed-light, 760px single-column layout, a system sans-serif stack, a white canvas with alpha-black ink, and solid rules. It uses no shadows or patterns and does not switch with the system preference.

All overrides are independently implemented for BroadcastChannel. Polar is an original project-owned design; HN News, TG Channel, and ZAE are visual interpretations, not source adaptations or official themes. No source code, CSS, fonts, or assets from Hacker News, Telegram, or Zed are bundled. See [NOTICE.md](./NOTICE.md) for provenance and non-affiliation details.

`/themes/terminal-base.css` is an internal shared stylesheet imported by the four Terminal entry files. Do not load it directly: it has no standalone palette. There is no `/themes/terminal.css` entry point.

## Platform configuration

On platforms that reject spaces or HTML in environment-variable values, set `THEME` to one of the space-free names above. For example, `THEME=aria` selects Aria without constructing an HTML tag. Leave `HEADER_INJECT` empty.

In `.env` files, either use a quoted `HEADER_INJECT` assignment or use the shorter `THEME=aria` form. In a platform dashboard, `THEME=aria` is the simplest built-in theme configuration. A custom stylesheet still uses `HEADER_INJECT`:

```html
<link rel="stylesheet" href="/themes/aria.css" />
```

For Docker or another shell command, quote the complete assignment so the shell does not interpret the HTML:

```bash
docker run -e 'HEADER_INJECT=<link rel="stylesheet" href="/themes/terminal-green.css">' …
```

Relative `/themes/...` URLs are served by the deployed BroadcastChannel site on every supported platform. Redeploy or restart after changing the environment variable.

Fixed-light examples:

```env
HEADER_INJECT='<link rel="stylesheet" href="/themes/hn-news.css">'
```

```env
HEADER_INJECT='<link rel="stylesheet" href="/themes/tg-channel.css">'
```

```env
HEADER_INJECT='<link rel="stylesheet" href="/themes/zae.css">'
```

```env
HEADER_INJECT='<link rel="stylesheet" href="/themes/polar.css">'
```

## Custom CSS

Host a normal CSS file at a URL you control and load it instead of a built-in override:

```env
HEADER_INJECT='<link rel="stylesheet" href="https://example.com/theme.css">'
```

Base exposes the Bear-style variables `--width`, `--font-main`, `--font-secondary`, `--font-scale`, `--background-color`, `--heading-color`, `--text-color`, `--link-color`, `--visited-color`, `--code-background-color`, `--code-color`, and `--blockquote-color`. `--width` is the maximum content width; the body's horizontal padding is added outside it. If a custom theme changes that padding, it must set the internal `--body-padding-inline` to the same value so the outer maximum remains correct.

Base provides a limited Bear-compatible public shell and CSS surface by reusing Bear's palette, typography variables, `--width` semantics, and selected hooks: `body.home`, `body.post`, `body.page`, `header > a.title > h1`, `header > nav`, `main`, `footer`, `.tags`, `pre.code`, and inbound `.highlight`. The content DOM is BroadcastChannel-specific and includes `body.feed`, `ol.posts-feed`, `.post-entry`, `p.tags.post-tags`, reactions, comments, and Telegram widgets. It is not a strict Bear DOM superset.

Compatibility is intentionally limited, not official or 100% Bear compatibility. BroadcastChannel preserves complete Telegram posts rather than Bear's `ul.blog-posts` title list, does not add `/blog` or `/feed` routes, keeps the post-detail heading visually hidden, and does not synthesize a Subscribe form. A CSS override must preserve those feed capabilities and accessible content rather than replacing the product DOM.

In Base, `--visited-color` is used only for visited post permalinks on feed pages. Override themes may intentionally define broader visited-link states.

## Security and responsibility

`HEADER_INJECT` is a trusted-administrator raw HTML boundary, not a safe CSS-only field. It can inject arbitrary document-head content and must never contain untrusted or user-controlled input. Site administrators are responsible for the license, security, privacy, and accessibility of external stylesheets.
