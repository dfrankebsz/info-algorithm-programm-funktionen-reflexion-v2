import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const entry of ['index.html','styles.css','script.js','account.js','patch-course.js','course-extras.js','sw.js','manifest.webmanifest','icons','assets']) await cp(entry,`dist/${entry}`,{recursive:true});
console.log('Statische Kursdateien wurden nach dist kopiert.');
