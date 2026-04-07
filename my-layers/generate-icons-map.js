
import * as simpleIcons from 'simple-icons';
import fs from 'fs';

const slugs = [
    "arduino",
    "amazonaws",
    "microsoftazure",
    "bootstrap",
    "c",
    "cplusplus",
    "csharp",
    "css3",
    "django",
    "docker",
    "express",
    "firebase",
    "flask",
    "git",
    "github",
    "gitlab",
    "googlecloud",
    "graphql",
    "html5",
    "java",
    "javascript",
    "jenkins",
    "jupyter",
    "kotlin",
    "kubernetes",
    "linux",
    "mongodb",
    "mysql",
    "nextdotjs",
    "nginx",
    "nodedotjs",
    "numpy",
    "opencv",
    "oracle",
    "pandas",
    "php",
    "postgresql",
    "postman",
    "powerbi",
    "python",
    "pytorch",
    "r",
    "react",
    "redis",
    "redux",
    "sass",
    "scikit-learn",
    "selenium",
    "seaborn",
    "sqlite",
    "tailwindcss",
    "tensorflow",
    "typescript",
    "ubuntu",
    "vercel",
    "visualstudiocode",
    "vue-dot-js",
    "webpack"
];

// Comprehensive manual overrides
const manualOverrides = {
    'arduino': 'siArduino',
    'amazonaws': 'siAmazonwebservices', // guessed
    'microsoftazure': 'siMicrosoftazure',
    'bootstrap': 'siBootstrap',
    'c': 'siC',
    'cplusplus': 'siCplusplus',
    'csharp': 'siC', // Fallback as siCsharp is missing in this version
    'css3': 'siCss3',
    'django': 'siDjango',
    'docker': 'siDocker',
    'express': 'siExpress',
    'firebase': 'siFirebase',
    'flask': 'siFlask',
    'git': 'siGit',
    'github': 'siGithub',
    'gitlab': 'siGitlab',
    'googlecloud': 'siGooglecloud',
    'graphql': 'siGraphql',
    'html5': 'siHtml5',
    'java': 'siJava',
    'javascript': 'siJavascript',
    'jenkins': 'siJenkins',
    'jupyter': 'siJupyter',
    'kotlin': 'siKotlin',
    'kubernetes': 'siKubernetes',
    'linux': 'siLinux',
    'mongodb': 'siMongodb',
    'mysql': 'siMysql',
    'nextdotjs': 'siNextdotjs',
    'nginx': 'siNginx',
    'nodedotjs': 'siNodedotjs',
    'numpy': 'siNumpy',
    'opencv': 'siOpencv',
    'oracle': 'siOracle',
    'pandas': 'siPandas',
    'php': 'siPhp',
    'postgresql': 'siPostgresql',
    'postman': 'siPostman',
    'powerbi': 'siPowerbi',
    'python': 'siPython',
    'pytorch': 'siPytorch',
    'r': 'siR',
    'react': 'siReact',
    'redis': 'siRedis',
    'redux': 'siRedux',
    'sass': 'siSass',
    'scikit-learn': 'siScikitlearn',
    'selenium': 'siSelenium',
    'seaborn': 'siSeaborn',
    'sqlite': 'siSqlite',
    'tailwindcss': 'siTailwindcss',
    'tensorflow': 'siTensorflow',
    'typescript': 'siTypescript',
    'ubuntu': 'siUbuntu',
    'vercel': 'siVercel',
    'visualstudiocode': 'siVisualstudiocode',
    'vue-dot-js': 'siVuedotjs',
    'webpack': 'siWebpack'
};

const entries = Object.entries(simpleIcons); // [ ['siReact', IconObject], ... ]
const foundImports = [];
const missingSlugs = [];

console.log(`Searching for ${slugs.length} icons...`);

slugs.forEach(slug => {
    // 1. Check manual override first (most reliable)
    if (manualOverrides[slug]) {
        // Verify it actually exists in simpleIcons
        if (simpleIcons[manualOverrides[slug]]) {
            foundImports.push(manualOverrides[slug]);
            return;
        } else {
            console.warn(`Override ${manualOverrides[slug]} not found in library!`);
        }
    }

    // 2. Search by slug property in the icon object
    const match = entries.find(([key, icon]) => icon.slug === slug);
    if (match) {
        foundImports.push(match[0]);
    } else {
        // 3. Normalized fuzzy match
        const normalizedSlug = slug.replace(/[-.]/g, '').toLowerCase();

        // explicit check for simple-icons naming convention (siTitle)
        // This is slow but thorough
        const fuzzyMatch = entries.find(([key]) => key.toLowerCase() === `si${normalizedSlug}`);

        if (fuzzyMatch) {
            foundImports.push(fuzzyMatch[0]);
        } else {
            console.warn(`Could not find icon for slug: ${slug}`);
            missingSlugs.push(slug);
        }
    }
});

// Remove duplicates
const uniqueImports = [...new Set(foundImports)];

const content = `import { \n  ${uniqueImports.join(',\n  ')} \n} from "simple-icons";

export const icons = [\n  ${uniqueImports.join(',\n  ')}\n];
`;

fs.writeFileSync('src/components/iconMap.ts', content);
console.log(`Generated src/components/iconMap.ts with ${uniqueImports.length} icons.`);
if (missingSlugs.length > 0) {
    console.log('Missing slugs:', missingSlugs);
}
