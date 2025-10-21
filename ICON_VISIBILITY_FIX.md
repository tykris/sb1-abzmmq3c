# Icon Visibility Fix - DO NOT BREAK THIS AGAIN

## Problem
Icons (like, share, bookmark) were appearing WHITE on WHITE card backgrounds, making them invisible.

## Root Cause
In `/tmp/cc-agent/57712004/project/src/index.css` around line 1379-1383, there was a global CSS rule forcing ALL icons to white:

```css
/* WRONG - Forces all icons to white */
svg,
.lucide {
  color: #ffffff;
}
```

## Solution
Changed icons to inherit color from parent elements:

```css
/* CORRECT - Icons inherit their text color */
svg,
.lucide {
  color: currentColor;
}
```

## Why This Works
- Icons on white cards with `text-gray-900` now appear black
- Liked heart icons with `text-red-500` appear red
- Icons on dark backgrounds with `text-white` still appear white
- Each icon gets the appropriate color based on context

## CRITICAL: DO NOT
- Never use global CSS rules that force all SVGs to a single color
- Never override icon colors with `!important` unless absolutely necessary
- Always test icon visibility on both light and dark backgrounds

## Location of Fix
File: `/tmp/cc-agent/57712004/project/src/index.css`
Line: ~1379-1383
Date Fixed: 2025-10-11
