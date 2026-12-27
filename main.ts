import{readFileSync as r}from'node:fs'
process.stdout.write(r(0,'utf8').split('\n').map(s=>[...s].reverse().join``).join('\n'))