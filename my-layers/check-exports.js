
import * as simpleIcons from 'simple-icons';

const entries = Object.entries(simpleIcons);

console.log("Searching for C#...");
const csharpMatch = entries.find(([key, val]) =>
    key.toLowerCase().includes('sharp') ||
    (val.title && val.title.toLowerCase().includes('sharp')) ||
    (val.slug && val.slug.includes('csharp'))
);
if (csharpMatch) {
    console.log(`Found C#: Key=${csharpMatch[0]}, Slug=${csharpMatch[1].slug}, Title=${csharpMatch[1].title}`);
} else {
    console.log("C# NOT FOUND via broad search");
}


console.log("Searching for CSS...");
const cssMatch = entries.find(([key, val]) =>
    key.toLowerCase().includes('css') ||
    (val.title && val.title.toLowerCase().includes('css'))
);
if (cssMatch) {
    console.log(`Found CSS: Key=${cssMatch[0]}, Slug=${cssMatch[1].slug}, Title=${cssMatch[1].title}`);
} else {
    console.log("CSS NOT FOUND via broad search");
}
