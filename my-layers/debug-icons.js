
import * as simpleIcons from 'simple-icons';

const keys = Object.keys(simpleIcons);
console.log(`Total icons keys: ${keys.length}`);

const items = Object.values(simpleIcons);

const reactIcon = items.find(i => i.slug === 'react');
console.log('React icon slug:', reactIcon ? reactIcon.slug : 'Not found');

const nextJsIcon = items.find(i => i.slug === 'nextdotjs');
console.log('nextdotjs slug search:', nextJsIcon ? 'Found' : 'Not Found');

const nextDotIcon = items.find(i => i && i.slug === 'next.js');
console.log('next.js slug search:', nextDotIcon ? 'Found' : 'Not Found');

const siNextdotjs = simpleIcons.siNextdotjs;
console.log('siNextdotjs export exists:', !!siNextdotjs);
if (siNextdotjs) {
    console.log('siNextdotjs.slug:', siNextdotjs.slug);
}
