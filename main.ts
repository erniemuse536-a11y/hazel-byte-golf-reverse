s='';process.stdin.on('data',d=>s+=d).on('end',()=>process.stdout.write(s.split('\n').map(x=>[...x].reverse().join('')).join('\n')))
