# Accessibility Verification Results (WCAG 2.2 Level AA)

## Automated Verification Scope

All automated accessibility and contrast checks are executed in [accessibility.test.tsx](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/client/tests/accessibility.test.tsx) using `axe-core` (`^4.10.3`) and [contrast.ts](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/client/src/lib/contrast.ts), plus `eslint-plugin-jsx-a11y` at lint time.

| Route / Check                  | Tool                 | Result             | Details                                                                                          |
| ------------------------------ | -------------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `/` (`HomePage`)               | `axe-core`           | 0 violations       | Landmarks (`header`, `nav`, `main`, `footer`), skip link, sequential `h1` -> `h2`                |
| `/assistant` (`AssistantPage`) | `axe-core`           | 0 violations       | Labeled `<select>` and `<input>`, `aria-describedby` OPSEC hint, `aria-live="polite"` transcript |
| `/schemes` (`SchemesPage`)     | `axe-core`           | 0 violations       | Search landmark (`role="search"`), `h1` -> `h2` -> `h3` hierarchy, labeled checklist checkboxes  |
| `/resources` (`ResourcesPage`) | `axe-core`           | 0 violations       | `aria-pressed` filter pills, sequential headings, descriptive external links                     |
| `:root` Design Tokens          | `getContrastRatio()` | 9/9 pairs >= 4.5:1 | Includes `--color-busy` (`#8f5200` on `#ffffff` = 6.22:1, improved from `#cc7a00`)               |

## Keyboard & Structural Controls Verified

- Skip-to-main-content link (`.skip-link`) targeting `#main-content` (`tabIndex={-1}`).
- Dynamic `<html lang>` synchronization in [AppLayout.tsx](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/client/src/components/AppLayout.tsx) across `en`, `hi`, `ta`, `te`, `mr`.
- Native interactive controls (`<button>`, `<a href>`, `<select>`, `<input type="checkbox">`) with `min-height: 2.75rem` (`44px`) touch targets and `3px solid #0066cc` `:focus-visible` indicator.
- `@media (prefers-reduced-motion: reduce)` rule collapsing transitions and animations in [styles.css](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/client/src/styles.css).

## Known Testing Scope Limitations

Automated `axe-core` DOM audits and programmatic token contrast tests run in JSDOM. Full manual verification with physical screen readers (NVDA, VoiceOver, TalkBack) across all five Indic scripts is recommended before public production rollout.
