import {copyFile} from 'node:fs/promises';
await copyFile(new URL('../model.mjs',import.meta.url), new URL('./model.generated.js',import.meta.url));
