python3 -I - <<'P'
t=open('/root/game/index.html').read();i=t.index('<script type="module">');open('/tmp/m.mjs','w').write('\n'*t[:i].count('\n')+t[i+22:t.index('</script>',i)])
P
node --check /tmp/m.mjs 2>&1 | cut -c1-300 | head
