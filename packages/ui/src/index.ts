/**
 * dogeared UI package entry (package identity string only appears in package.json's name, B2 spec).
 *
 * this phase ships only two zero-dependency primitives (theme delivery spec §3.2): Badge , Button .
 * Package inclusion criteria: do not import `~/config` / `~/data` / `~/assets` / `./Icons`; `grep -c "~/"` in the package = 0.
 */
export { default as Badge } from "./Badge.astro";
export { default as Button } from "./Button.astro";
