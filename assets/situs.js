/* Gerakan: GSAP + ScrollTrigger + SplitText, gulir halus: Lenis. Semua isi tetap terbaca tanpa skrip ini. */
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches, tetikus = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const adaGsap = !!(window.gsap && window.ScrollTrigger);
  if (adaGsap) gsap.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []));

  const hero = $('.hero');

  /* gulir halus */
  let lenis = null;
  if (!diam && adaGsap && window.Lenis) {
    lenis = new Lenis({ lerp: .11, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const keY = (y, langsung) => lenis ? lenis.scrollTo(y, langsung ? { immediate: true } : { duration: 1.4 }) : scrollTo({ top: y, behavior: 'auto' });

  /* kepala, menu, tombol ke atas */
  const kepala = $('#kepala'), menu = $('#menu'), garis = $('.garis'), naik = $('#naik'), padat = kepala.classList.contains('padat');
  const saatGulir = () => {
    const y = scrollY, h = innerHeight;
    kepala.classList.toggle('turun-gulir', padat || y > 30);
    naik.classList.toggle('tampil', y > h * 1.5);
  };
  addEventListener('scroll', saatGulir, { passive: true }); saatGulir();
  /* navigasi bawah mengecil selama digulir jari, kembali saat berhenti (sama dengan aplikasi MuawanahQu) */
  if (!diam) {
    const bawah = $('#bawah'); let jari = false, y0 = null, t = 0;
    const letak = () => jepit(scrollY, 0, document.documentElement.scrollHeight - innerHeight);
    ['touchmove', 'wheel'].forEach(n => addEventListener(n, () => { jari = true; }, { passive: true }));
    addEventListener('click', () => { jari = false; }, true);
    addEventListener('scroll', () => {
      if (!jari) return; const y = letak(); if (y0 === null) y0 = y;
      clearTimeout(t); t = setTimeout(() => { y0 = null; bawah.classList.remove('kecil'); }, 220);
      if (Math.abs(y - y0) >= 10) bawah.classList.add('kecil');
    }, { passive: true });
  }
  naik.onclick = () => keY(0);
  const bukaMenu = b => {
    menu.classList.toggle('buka-menu', b); garis.setAttribute('aria-expanded', b); garis.setAttribute('aria-label', b ? 'Tutup menu' : 'Buka menu');
    kepala.classList.toggle('terbuka', b); document.documentElement.style.overflow = b ? 'hidden' : '';
    if (lenis) b ? lenis.stop() : lenis.start();
  };
  garis.onclick = () => bukaMenu(!menu.classList.contains('buka-menu'));
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (menu.classList.contains('buka-menu')) { bukaMenu(false); garis.focus(); } } });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { if (menu.classList.contains('buka-menu')) bukaMenu(false); } }, true);
  matchMedia('(min-width:1001px)').addEventListener('change', () => bukaMenu(false));

  /* gelombang pendaftaran, dihitung menurut tanggal WIB */
  const wib = new Date(Date.now() + 7 * 36e5), hari = wib.toISOString().slice(0, 10);
  $('#tahun').textContent = hari.slice(0, 4);
  $$('[data-dari]').forEach(e => { e.hidden = hari < e.dataset.dari || hari > e.dataset.sampai; });
  let kini = null;
  $$('.gelombang li').forEach(li => {
    const { start, end } = li.dataset, em = $('em', li);
    if (end && hari > end) { li.classList.add('lewat'); em.textContent = 'Sudah ditutup'; }
    else if (hari >= start) {
      li.classList.add('kini'); kini = $('b', li).textContent;
      const sisa = end ? Math.round((Date.parse(end) - Date.parse(hari)) / 864e5) : null;
      em.textContent = sisa === 0 ? 'Hari terakhir' : sisa ? `Sedang dibuka, ${sisa} hari lagi` : 'Sedang dibuka';
      if ($('#status')) $('#status').textContent = `${kini} tahun ajaran 2027/2028 ${sisa === 0 ? 'ditutup hari ini' : 'sedang dibuka'}`;
    } else em.textContent = 'Belum dibuka';
  });

  /* brosur: dibuka di atas halaman, ditekan untuk memperbesar */
  const lihat = $('#lihat'), lihatIsi = $('#lihat-isi');
  const kunciGulir = b => { document.documentElement.style.overflow = b ? 'hidden' : ''; if (lenis) b ? lenis.stop() : lenis.start(); };
  if (lihat.showModal) $$('[data-brosur]').forEach(a => a.onclick = e => {
    e.preventDefault();
    const { brosur, hal } = a.dataset, judul = $('b', a).textContent;
    $('#lihat-judul').textContent = judul; $('#lihat-simpan').href = a.href; $('#lihat-simpan').textContent = 'Simpan PDF';
    lihatIsi.innerHTML = ''; lihatIsi.classList.remove('besar');
    for (let i = 1; i <= +hal; i++) { const g = new Image(); g.src = `assets/brosur/${brosur}-${i}.webp`; g.alt = `${judul}, halaman ${i}`; g.width = +$('img', a).getAttribute('width'); g.height = +$('img', a).getAttribute('height'); lihatIsi.append(g); }
    lihat.showModal(); lihatIsi.scrollTo(0, 0); kunciGulir(true);
  });
  /* poster: dibuka sama seperti brosur, disimpan sebagai gambar */
  if (lihat.showModal) $$('[data-poster]').forEach(a => a.onclick = e => {
    e.preventDefault();
    $('#lihat-judul').textContent = $('b', a).textContent; $('#lihat-simpan').href = a.href; $('#lihat-simpan').textContent = 'Simpan gambar';
    lihatIsi.innerHTML = ''; lihatIsi.classList.remove('besar');
    const g = new Image(); g.src = a.href; g.alt = $('img', a).alt; g.width = 1080; g.height = 1350; g.className = 'tegak'; lihatIsi.append(g);
    lihat.showModal(); lihatIsi.scrollTo(0, 0); kunciGulir(true);
  });
  lihatIsi.onclick = e => {
    if (e.target.tagName !== 'IMG') return lihat.close();
    const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    lihatIsi.classList.toggle('besar');
    const n = e.target.getBoundingClientRect(), k = lihatIsi.getBoundingClientRect();
    lihatIsi.scrollBy(n.left + n.width * x - k.left - k.width / 2, n.top + n.height * y - k.top - k.height / 2);
  };
  $('#lihat-tutup').onclick = () => lihat.close();
  lihat.addEventListener('close', () => kunciGulir(false));

  /* salin nomor rekening */
  const kabar = $('.kabar'); let tKabar;
  const beri = t => { kabar.textContent = t; kabar.classList.add('tampil'); clearTimeout(tKabar); tKabar = setTimeout(() => kabar.classList.remove('tampil'), 2400); };
  $$('[data-salin]').forEach(b => b.onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.salin) : Promise.reject())
    .then(() => beri('Nomor rekening disalin'), () => beri('Belum tersalin, tekan lama nomornya')));

  const progres = e => { const r = e.getBoundingClientRect(); return jepit(-r.top / (r.height - innerHeight || 1)); };
  const halus = t => t * t * (3 - 2 * t);
  const saat = f => { let t = 0; const g = () => { if (!t) t = requestAnimationFrame(() => { t = 0; f(); }); }; addEventListener('scroll', g, { passive: true }); addEventListener('resize', g); f(); };

  if (!diam) {
    /* parallax hero */
    const hFoto = $('.h-foto'), hIsi = $('.h-isi');
    if (hero && innerWidth > 820) saat(() => { const y = scrollY; if (y > hero.offsetHeight) return; hFoto.style.transform = `translateY(${y * .2}px)`; hIsi.style.transform = `translateY(${y * -.12}px)`; });

    /* layar terkunci: foto berikutnya membuka dari bawah, teksnya berganti */
    const alasan = $('.alasan'), als = $$('.als');
    if (alasan) saat(() => {
      const r = alasan.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight * 1.2) return;
      const p = progres(alasan) * (als.length - .35);
      als.forEach((e, i) => {
        const m = i ? halus(jepit((p - i + .45) / .55)) : 1, k = i < als.length - 1 ? jepit((p - i - .5) / .2) : 0, t = i ? jepit((p - i + .2) / .25) : 1;
        e.style.setProperty('--buka', (1 - m) * 100 + '%'); e.style.setProperty('--geser', -13.5 * jepit((p - i + .5) / 1.5) + '%');
        e.style.setProperty('--tampak', Math.min(t, 1 - k)); e.style.setProperty('--naik', (1 - t) * 40 - k * 40 + 'px'); $('.als-teks', e).style.visibility = Math.min(t, 1 - k) > .01 ? '' : 'hidden';
      });
    });

    /* gulir ke bawah, isinya berjalan ke samping; latarnya lebih lambat */
    const next = $('.next');
    if (next) {
    const jalur = $('.next-jalur'), maju = $('.next-maju i'); let jarak = 0;
    const ukurNext = () => { jarak = Math.max(0, jalur.scrollWidth - innerWidth); next.style.height = innerHeight + jarak * (innerWidth > 820 ? .8 : .65) + 'px'; };
    ukurNext(); let lebar = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== lebar) { lebar = innerWidth; ukurNext(); if (adaGsap) ScrollTrigger.refresh(); } }); if (document.fonts) document.fonts.ready.then(ukurNext);
    saat(() => { const p = progres(next); jalur.style.transform = `translate3d(${-p * jarak}px,0,0)`; maju.style.transform = `scaleX(${p})`; });
    }

  }

  /* cuplikan tanpa suara: baru dimuat dan diputar saat terlihat; dijeda saat lewat */
  const putar = v => { if (!v.src) v.src = v.dataset.klip; const p = v.play(); if (p) p.catch(() => {}); };
  if (!diam) {
    const amati = new IntersectionObserver(m => m.forEach(e => e.isIntersecting ? putar(e.target) : e.target.pause()), { rootMargin: '0px 25% 0px 25%' });
    $$('[data-klip]').forEach(v => amati.observe(v));
  }

  /* sambutan Mudir: diputar dengan suara saat ditekan, berhenti bila ditinggal */
  const film = $('.film');
  if (film) {
  const sambutan = $('#sambutan'); sambutan.controls = false;
  $$('.film-putar').forEach(b => b.onclick = () => { film.classList.add('main'); sambutan.controls = true; sambutan.play().catch(() => {}); });
  sambutan.onended = () => { film.classList.remove('main'); sambutan.controls = false; sambutan.load(); };
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && !document.fullscreenElement) sambutan.pause(); }).observe(sambutan);
  }

  /* sehari di pondok: langit berubah menurut jam */
  const rak = $('.sehari');
  if (rak) {
  const jadwal = $$('.jadwal li').map(li => ({ m: +li.dataset.m, t: $('time', li).textContent, a: $('span', li).textContent }));
  const N = jadwal.length, adegan = $('.sehari-tetap'), surya = $('.surya'), bulan = $('.bulan'), jam = $('.jam'), giat = $('.giat'), lalu = $('.lalu'), geserJam = $('.geser-jam input');
  /* jam, langit atas, langit bawah, foto senja, foto malam */
  const kunci = [
    [3.5, '#040b1c', '#10224a', 0, 1], [4.6, '#16275a', '#a5607a', .4, .75], [5.5, '#3a68b0', '#ffc48a', 1, .1], [6.6, '#2f7fd0', '#cfe6f7', .15, 0], [9, '#1f6cc8', '#a9d3f5', 0, 0], [13, '#1a63c0', '#9ccbf2', 0, 0],
    [14.6, '#2369c2', '#b4d9f3', 0, 0], [15.8, '#3a78c4', '#f6dfb4', .3, 0], [17, '#3a4f96', '#ff9d4d', 1, 0], [18.1, '#241f55', '#c75a55', 1, .45], [19, '#0c1640', '#3a2f5c', .4, .92], [20, '#070f2a', '#14244c', 0, 1], [22, '#03081a', '#0a1736', 0, 1]];
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), campur = (a, b, t) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t))})`; };
  let iLama = -1;
  const setJam = f => {                                    /* f: 0..N-1, boleh pecahan */
    const i = Math.min(N - 1, Math.floor(f)), n = jadwal[Math.min(N - 1, i + 1)], h = (jadwal[i].m + (n.m - jadwal[i].m) * (f - i)) / 60;
    let k = 0; while (k < kunci.length - 2 && h > kunci[k + 1][0]) k++;
    const A = kunci[k], B = kunci[k + 1], t = jepit((h - A[0]) / (B[0] - A[0]));
    adegan.style.setProperty('--a', campur(A[1], B[1], t)); adegan.style.setProperty('--b', campur(A[2], B[2], t)); adegan.style.setProperty('--senja', A[3] + (B[3] - A[3]) * t); adegan.style.setProperty('--malamnya', A[4] + (B[4] - A[4]) * t);
    adegan.style.setProperty('--bt', jepit(h < 12 ? (5.4 - h) / 1 : (h - 18) / 1.2));
    const s = (h - 5.6) / 12.5, sudut = Math.sin(Math.PI * s); surya.style.left = 12 + 76 * s + '%'; surya.style.top = 58 - 36 * sudut + '%'; surya.style.opacity = s > -.03 && s < 1.03 ? 1 : 0;
    const bl = h < 12 ? jepit((h + 5) / 10.4) : jepit((h - 18.3) / 10); bulan.style.left = 24 + 50 * bl + '%'; bulan.style.top = 26 - 8 * Math.sin(Math.PI * bl) + '%'; bulan.style.opacity = h < 5.2 || h > 18.4 ? 1 : 0;
    if (i !== iLama) {
      iLama = i; jam.textContent = jadwal[i].t.split(' ')[0]; giat.textContent = jadwal[i].a; geserJam.value = i; geserJam.setAttribute('aria-valuetext', `${jadwal[i].t}, ${jadwal[i].a}`);
      lalu.textContent = i < N - 1 ? `Berikutnya pukul ${n.t.split(' ')[0]}: ${n.a}` : 'Sampai bertemu lagi saat tahajud.';
      if (adaGsap && !diam) gsap.fromTo([jam, giat], { yPercent: 12, opacity: .25 }, { yPercent: 0, opacity: 1, duration: .35, stagger: .04, ease: 'power2.out', overwrite: true });
    }
  };
  const dariGulir = () => setJam(progres(rak) * (N - .02));
  const keJam = (i, langsung) => { if (diam) return setJam(i); const r = rak.getBoundingClientRect(); keY(scrollY + r.top + (r.height - innerHeight) * ((i + .3) / (N - .02)), langsung); };
  setJam(0); if (!diam) saat(dariGulir);
  geserJam.oninput = () => keJam(+geserJam.value, true);
  $('#jam-kini').onclick = () => { const m = wib.getUTCHours() * 60 + wib.getUTCMinutes(); let i = N - 1; if (m >= jadwal[0].m) jadwal.forEach((j, x) => { if (m >= j.m) i = x; }); keJam(i); };
  }

  /* tetikus: tombol magnet, sorot kartu, kartu miring */
  if (tetikus && !diam && adaGsap) {
    $$('[data-magnet]').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
      b.onmousemove = e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .28); y((e.clientY - r.top - r.height / 2) * .38); };
      b.onmouseleave = () => { x(0); y(0); };
    });
  }

  /* kartu miring dan cahaya yang mengikuti kursor; kursor bertulisan di atas video dan brosur */
  if (tetikus && !diam && adaGsap) {
    $$('.pilih a, .brosur-rak a').forEach(k => {
      const isi = $('img', k) || k, kuat = k.closest('.pilih') ? 9 : 7;
      k.addEventListener('mouseenter', () => gsap.set(isi, { transformPerspective: 900 }));
      const rx = gsap.quickTo(isi, 'rotationX', { duration: .5, ease: 'power3' }), ry = gsap.quickTo(isi, 'rotationY', { duration: .5, ease: 'power3' });
      k.addEventListener('mousemove', e => {
        const r = k.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        rx((.5 - y) * kuat); ry((x - .5) * kuat); k.style.setProperty('--cx', x * 100 + '%'); k.style.setProperty('--cy', y * 100 + '%');
      });
      k.addEventListener('mouseleave', () => { rx(0); ry(0); });
    });
    const kursor = document.createElement('div'); kursor.className = 'kursor'; kursor.setAttribute('aria-hidden', 'true'); const tulisan = kursor.appendChild(document.createElement('span')); document.body.append(kursor);
    const kx = gsap.quickTo(kursor, 'x', { duration: .22, ease: 'power3' }), ky = gsap.quickTo(kursor, 'y', { duration: .22, ease: 'power3' });
    const pasang = (e, teks) => {
      const lepas = () => { kursor.classList.remove('tampil'); e.classList.remove('tanpa-kursor'); };
      e.addEventListener('mousemove', v => {
        if (e.closest('.film.main')) return lepas();
        if (!e.classList.contains('tanpa-kursor')) { tulisan.textContent = teks; kx(v.clientX, v.clientX); ky(v.clientY, v.clientY); kursor.classList.add('tampil'); e.classList.add('tanpa-kursor'); }
        kx(v.clientX); ky(v.clientY);
      });
      e.addEventListener('mouseleave', lepas); e.addEventListener('click', lepas); addEventListener('scroll', lepas, { passive: true });
    };
    $$('.brosur-rak a').forEach(e => pasang(e, 'Lihat')); const layar = $('.film-layar'); if (layar) pasang(layar, 'Putar'); if (layar) layar.addEventListener('click', e => { if (!film.classList.contains('main') && !e.target.closest('.film-putar')) $('.film-putar', layar).click(); });
  }

  /* gerakan masuk, sekali saja */
  if (!adaGsap || diam) return;
  const siap = () => {
    const pecah = (e, o) => window.SplitText ? new SplitText(e, { type: 'words', mask: 'words', aria: 'auto', ...o }) : { words: [e], revert() {} };
    const h1 = pecah($('h1'));                              /* sesudah muncul, pecahannya dilepas supaya ekor huruf tidak terpotong */
    const masuk = gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from(h1.words, { yPercent: 115, duration: hero ? 1.1 : .8, stagger: hero ? .1 : .05, onComplete: () => h1.revert() });
    if (hero) masuk
      .from('.h-bawah>*', { y: 24, opacity: 0, duration: .8, stagger: .08 }, .55);
    if ($('.umroh')) gsap.from('.umroh h2', { xPercent: 14, ease: 'none', scrollTrigger: { trigger: '.umroh', start: 'top bottom', end: 'center center', scrub: true } });
    ['#h-program', '#h-tanya', '#h-cerita', '.ajak h2', '.kaki-ajak h2'].filter(s => $(s)).forEach(s => { const h = pecah($(s)); gsap.from(h.words, { yPercent: 115, onComplete: () => h.revert(), duration: .9, stagger: .06, ease: 'power4.out', scrollTrigger: { trigger: s, start: 'top 88%', once: true } }); });
    if ($('.kaki-foto')) gsap.from('.kaki-foto img', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.kaki', start: 'top bottom', end: 'top top', scrub: true } });
    /* pendaftaran: kartu, langkah, dan brosur muncul bergiliran */
    [['.pilih a', '.pilih'], ['.langkah li:not(:first-child)', '.langkah li:nth-child(2)'], ['.brosur-rak a', '.brosur-rak'], ['.bekal>div', '.bekal']].filter(([, t]) => $(t)).forEach(([s, t]) => gsap.from(s, { y: 44, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: t, start: 'top 90%', once: true } }));
    $$('[data-hitung]').forEach(t => {
      const n = +t.dataset.hitung, uang = n > 999, o = { v: 0 }, akhir = t.textContent;
      ScrollTrigger.create({ trigger: t, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.4, ease: 'power3.out', onUpdate: () => t.textContent = uang ? 'Rp ' + Math.round(o.v).toLocaleString('id-ID') : Math.round(o.v), onComplete: () => t.textContent = akhir }) });
    });
    $$('details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
  };
  (document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve()).then(siap);
})();
