# How to Add a Custom Font (DaFont Guide)

This guide explains how to add a `.ttf` (TrueType Font) or `.otf` (OpenType Font) file to your project and use it in your React components.

## Step 1: Add the Font File

1.  Download your font file (e.g., `my-cool-font.ttf`) from DaFont or another source.
2.  Move the `.ttf` file into the following folder in your project:
    `src/assets/fonts/`

    *If the folder doesn't exist, create it inside `src/assets/`.*

## Step 2: Register the Font in CSS

1.  Open `src/index.css`.
2.  Add a `@font-face` declaration at the top of the `@layer base` section (or anywhere in the file, but inside `@layer base` is good practice for Tailwind).

    ```css
    @layer base {
      /* Example for TTF */
      @font-face {
        font-family: 'MyCoolFont'; 
        src: url('./assets/fonts/my-cool-font.ttf') format('truetype');
        font-weight: normal;
        font-style: normal;
      }

      /* Example for OTF */
      @font-face {
        font-family: 'MyOtherFont'; 
        src: url('./assets/fonts/my-other-font.otf') format('opentype');
        font-weight: normal;
        font-style: normal;
      }
      
      /* ... other styles ... */
    }
    ```

    *Make sure the `url` path matches the actual location of your file relative to `index.css`.*

## Step 3: Add to Tailwind Configuration

1.  Open `tailwind.config.ts`.
2.  Find the `theme` -> `extend` -> `fontFamily` section.
3.  Add your new font family name.

    ```typescript
    export default {
      // ...
      theme: {
        extend: {
          // ...
          fontFamily: {
            // Existing fonts...
            serif: ["Merriweather", "Georgia", "serif"],
            custom: ["CustomFont", "sans-serif"],
            
            // Add your new font here:
            cool: ["MyCoolFont", "sans-serif"], 
          },
        },
      },
      // ...
    }
    ```

    *The key `cool` will be the name of the Tailwind class (e.g., `font-cool`). The value `"MyCoolFont"` must match the `font-family` name you defined in Step 2.*

## Step 4: Use the Font

Now you can use the font in any component using the Tailwind class `font-[name]`.

Example:

```tsx
<h1 className="font-cool text-4xl">
  This text uses the new font!
</h1>
```

## Summary Checklist

- [ ] `.ttf` file in `src/assets/fonts/`
- [ ] `@font-face` in `src/index.css`
- [ ] `fontFamily` in `tailwind.config.ts`
- [ ] Use `font-[name]` class in your code
