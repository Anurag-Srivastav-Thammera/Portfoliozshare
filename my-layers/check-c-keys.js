
import * as simpleIcons from 'simple-icons';

const cKeys = Object.keys(simpleIcons).filter(k => k.startsWith('siC'));
console.log(JSON.stringify(cKeys, null, 2));
