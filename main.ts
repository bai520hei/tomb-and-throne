const r = await fetch('https://raw.githubusercontent.com/bai520hei/tomb-and-throne/main/index.html'); const h = await r.text(); document.open(); document.write(h); document.close();
