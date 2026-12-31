/* Gerakan: GSAP + ScrollTrigger + SplitText, gulir halus: Lenis. Semua isi tetap terbaca tanpa skrip ini. */
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const diam = matchMedia('(prefers-reduced-motion:reduce)').matches, tetikus = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const adaGsap = !!(window.gsap && window.ScrollTrigger);
  if (adaGsap) gsap.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []));

  /* gulir halus */
  let lenis = null;
  if (!diam && adaGsap && window.Lenis) {
    lenis = new Lenis({ lerp: .11, anchors: { offset: -70 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const keY = (y, langsung) => lenis ? lenis.scrollTo(y, langsung ? { immediate: true } : { duration: 1.4 }) : scrollTo({ top: y, behavior: 'auto' });

  /* kepala, menu, tombol ke atas */
  const kepala = $('#kepala'), menu = $('#menu'), garis = $('.garis'), bawah = $('#bawah'), naik = $('#naik'), daftar = $('#daftar');
  const saatGulir = () => {
    const y = scrollY, h = innerHeight, d = daftar.getBoundingClientRect();
    kepala.classList.toggle('turun-gulir', y > 30);
    naik.classList.toggle('tampil', y > h * 1.5);
    bawah.classList.toggle('tampil', y > h * .8 && !(d.top < h * .7 && d.bottom > h * .3));
  };
  addEventListener('scroll', saatGulir, { passive: true }); saatGulir();
  naik.onclick = () => keY(0);
  const bukaMenu = b => {
    menu.classList.toggle('buka-menu', b); garis.setAttribute('aria-expanded', b); garis.setAttribute('aria-label', b ? 'Tutup menu' : 'Buka menu');
    kepala.style.backgroundColor = b ? '#fff' : ''; document.documentElement.style.overflow = b ? 'hidden' : '';
    if (lenis) b ? lenis.stop() : lenis.start();
  };
  garis.onclick = () => bukaMenu(!menu.classList.contains('buka-menu'));
  const tblTurun = $('.turun>button'), turun = $('.turun'), setTurun = b => tblTurun.setAttribute('aria-expanded', b);
  tblTurun.onclick = e => { if (!tetikus || e.detail === 0) setTurun(tblTurun.getAttribute('aria-expanded') !== 'true'); };
  if (tetikus) { turun.onmouseenter = () => setTurun(true); turun.onmouseleave = () => setTurun(false); }
  turun.addEventListener('focusout', e => { if (!turun.contains(e.relatedTarget)) setTurun(false); });
  document.addEventListener('click', e => { if (!turun.contains(e.target)) setTurun(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { setTurun(false); if (menu.classList.contains('buka-menu')) { bukaMenu(false); garis.focus(); } } });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { setTurun(false); if (menu.classList.contains('buka-menu')) bukaMenu(false); } }, true);
  matchMedia('(min-width:1001px)').addEventListener('change', () => bukaMenu(false));

  /* gelombang pendaftaran, dihitung menurut tanggal WIB */
  const wib = new Date(Date.now() + 7 * 36e5), hari = wib.toISOString().slice(0, 10);
  $('#tahun').textContent = hari.slice(0, 4);
  let kini = null;
  $$('.gelombang li').forEach(li => {
    const { start, end } = li.dataset, em = $('em', li);
    if (end && hari > end) { li.classList.add('lewat'); em.textContent = 'Sudah ditutup'; }
    else if (hari >= start) {
      li.classList.add('kini'); kini = $('b', li).textContent;
      const sisa = end ? Math.round((Date.parse(end) - Date.parse(hari)) / 864e5) : null;
      em.textContent = sisa === 0 ? 'Hari terakhir' : sisa ? `Sedang dibuka, ${sisa} hari lagi` : 'Sedang dibuka';
      $('#status').textContent = `${kini} tahun ajaran 2027/2028 ${sisa === 0 ? 'ditutup hari ini' : 'sedang dibuka'}`;
    } else em.textContent = 'Belum dibuka';
  });

  /* pilih SMP atau SMA */
  const pilihTingkat = t => {
    $$('[data-tingkat]').forEach(e => e.textContent = t);
    $('#ke-formulir').href = $('#ke-formulir').dataset[t.toLowerCase()];
    $('#ke-wa').href = 'https://wa.me/6281244254425?text=' + encodeURIComponent(`Assalamu'alaikum, saya sudah mengisi formulir pendaftaran ${t} Kampung Qur'an Al Muawanah 2027/2028. Berikut bukti transfernya.`);
  };
  $$('input[name=tingkat]').forEach(i => i.onchange = () => pilihTingkat(i.value));
  pilihTingkat($('input[name=tingkat]:checked').value);

  /* salin nomor rekening */
  const kabar = $('.kabar'); let tKabar;
  const beri = t => { kabar.textContent = t; kabar.classList.add('tampil'); clearTimeout(tKabar); tKabar = setTimeout(() => kabar.classList.remove('tampil'), 2400); };
  $$('[data-salin]').forEach(b => b.onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.salin) : Promise.reject())
    .then(() => beri('Nomor rekening disalin'), () => beri('Belum tersalin, tekan lama nomornya')));

  /* galeri: seret dan perbesar */
  const rel = $('.rel'), lihat = $('.lihat'), kursor = $('.kursor'); let sx = null, awal = 0, geser = 0;
  if (tetikus) {
    rel.addEventListener('pointerdown', e => { sx = e.clientX; awal = rel.scrollLeft; geser = 0; });
    addEventListener('pointermove', e => { if (sx === null) return; geser = Math.abs(e.clientX - sx); if (geser > 4) { rel.classList.add('seret'); rel.scrollLeft = awal - (e.clientX - sx); } });
    addEventListener('pointerup', () => { sx = null; rel.classList.remove('seret'); });
    if (!diam) {
      rel.addEventListener('pointermove', e => { kursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
      rel.onmouseenter = () => kursor.classList.add('tampil'); rel.onmouseleave = () => kursor.classList.remove('tampil');
      addEventListener('scroll', () => kursor.classList.remove('tampil'), { passive: true });
    }
  }
  $$('.foto').forEach(f => f.onclick = () => {
    if (geser > 4) return; const g = $('img', lihat);
    g.src = f.dataset.src; g.alt = $('img', f).alt; $('p', lihat).textContent = $('span', f).textContent; kursor.classList.remove('tampil'); lihat.showModal(); if (lenis) lenis.stop();
  });
  lihat.onclick = e => { if (e.target.tagName !== 'IMG') lihat.close(); };
  lihat.onclose = () => { if (lenis) lenis.start(); };

  /* gerbang: jendela lengkung membesar sampai menjadi seluruh layar */
  const gerbang = $('.gerbang'), foto = $('.gerbang-foto'), teksG = $('.gerbang-teks');
  const progres = e => { const r = e.getBoundingClientRect(); return jepit(-r.top / (r.height - innerHeight || 1)); };
  const gambarGerbang = () => {
    const p = jepit(progres(gerbang) / .72), W = foto.clientWidth, H = foto.clientHeight, m = p * p * (3 - 2 * p), L = (a, b) => a + (b - a) * m;
    const hw = L(Math.min(W * .4, H * .33), W * .52), top = L(H * .14, -H * .75), bot = L(H * .94, H * 1.02), bahu = L(H * .5, -H * .02), c = W / 2;
    foto.style.clipPath = p >= 1 ? 'none' : `path("M${c - hw} ${bot}V${bahu}C${c - hw} ${top + (bahu - top) * .48} ${c - hw * .52} ${top + (bahu - top) * .2} ${c} ${top}C${c + hw * .52} ${top + (bahu - top) * .2} ${c + hw} ${top + (bahu - top) * .48} ${c + hw} ${bahu}V${bot}Z")`;
    const t = jepit((p - .72) / .28); foto.style.setProperty('--gelap', t); teksG.style.opacity = t; teksG.style.transform = `translateY(${(1 - t) * 40}px)`;
  };
  if (!diam) { addEventListener('scroll', gambarGerbang, { passive: true }); addEventListener('resize', gambarGerbang); gambarGerbang(); }

  /* sehari di pondok: langit berubah menurut jam */
  const sehari = $('.sehari'), tetap = $('.sehari-tetap'), jadwal = $$('.jadwal li').map(li => ({ m: +li.dataset.m, t: $('time', li).textContent, a: $('span', li).textContent }));
  const rak = document.createElement('div'); rak.className = 'sehari-gulir'; tetap.before(rak); rak.append(tetap);
  if (diam) rak.style.height = 'auto';
  const N = jadwal.length, langit = $('.langit'), surya = $('.surya'), bulan = $('.bulan'), jam = $('.jam'), giat = $('.giat'), lalu = $('.lalu'), geserJam = $('.geser-jam input');
  $('#asrama').innerHTML = [[250, 62], [372, 78], [520, 96]].map(([x, w]) => {
    const h = w * 2.05, y = 280 - h, b = (k) => `M${x - w * k} 280V${y + h * .46}C${x - w * k} ${y + h * .24} ${x - w * k * .5} ${y + h * .1} ${x} ${y + (1 - k) * h * .5}C${x + w * k * .5} ${y + h * .1} ${x + w * k} ${y + h * .24} ${x + w * k} ${y + h * .46}V280Z`;
    return `<path class="at" d="${b(1)}"/><path class="dd" d="${b(.86)}"/><path class="jd" d="M${x - w * .38} ${y + h * .62}V${y + h * .4}L${x} ${y + h * .25}L${x + w * .38} ${y + h * .4}V${y + h * .62}Z"/><path class="at" d="M${x - w} ${y + h * .64}h${w * 2}v${h * .045}h${-w * 2}ZM${x - w * .06} ${y + h * .25}h${w * .12}v${h * .38}h${-w * .12}Z"/><path class="jd" d="M${x - w * .5} 280V${y + h * .76}h${w * .55}V280Z"/>`;
  }).join('');
  const warna = { a: 0, b: 1, jauh: 2, rumput: 3, dinding: 4, atap: 5, jendela: 6 };
  const kunci = [
    [3.5, '#07142b', '#14294a', '#0c1b30', '#0b2a1c', '#4a1a16', '#0f151a', '#ffd88a'], [4.7, '#1b2c5a', '#d98a5a', '#26304f', '#12402a', '#6a2620', '#141c22', '#ffd88a'],
    [6.1, '#6fb0e0', '#fbe3b5', '#7d93a6', '#3b8a45', '#a5382a', '#28333a', '#e9dcb8'], [9, '#3f97dd', '#cfe9fb', '#6c869b', '#3f9a48', '#b43f2f', '#2b373f', '#c4dcea'],
    [12.5, '#2f8ad8', '#d8eefc', '#6c869b', '#46a44d', '#bb4432', '#2d3a42', '#d2e6f1'], [15.7, '#4a9bdc', '#f4e6c4', '#74889a', '#3f9446', '#b03d2d', '#2a363e', '#dcdcc8'],
    [17.7, '#3d4f8e', '#f39a4a', '#4c4664', '#21573a', '#7e2c24', '#1a2228', '#ffd08a'], [18.6, '#1b2550', '#8a4a5e', '#252a48', '#123b28', '#56201b', '#12181d', '#ffd88a'],
    [20, '#0a1733', '#1a2c52', '#101f38', '#0c2e1e', '#4a1a16', '#0f151a', '#ffd88a'], [22, '#050d20', '#0e1c38', '#0a1628', '#08241a', '#33120f', '#0a0f13', '#3a3428']];
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), campur = (a, b, t) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t))})`; };
  let iLama = -1;
  const setJam = f => {                                    /* f: 0..N-1, boleh pecahan */
    const i = Math.min(N - 1, Math.floor(f)), n = jadwal[Math.min(N - 1, i + 1)], h = (jadwal[i].m + (n.m - jadwal[i].m) * (f - i)) / 60;
    let k = 0; while (k < kunci.length - 2 && h > kunci[k + 1][0]) k++;
    const A = kunci[k], B = kunci[k + 1], t = jepit((h - A[0]) / (B[0] - A[0]));
    for (const w in warna) langit.style.setProperty('--' + w, campur(A[warna[w] + 1], B[warna[w] + 1], t));
    langit.style.setProperty('--bt', jepit(h < 12 ? (5.4 - h) / 1 : (h - 18) / 1.2));
    const s = (h - 5.6) / 12.5, sudut = Math.sin(Math.PI * s); surya.style.left = 12 + 76 * s + '%'; surya.style.top = 72 - 50 * sudut + '%'; surya.style.opacity = s > -.03 && s < 1.03 ? 1 : 0;
    const bl = h < 12 ? jepit((h + 5) / 10.4) : jepit((h - 18.3) / 10); bulan.style.left = 24 + 50 * bl + '%'; bulan.style.top = 34 - 12 * Math.sin(Math.PI * bl) + '%'; bulan.style.opacity = h < 5.2 || h > 18.4 ? 1 : 0;
    if (i !== iLama) {
      iLama = i; jam.textContent = jadwal[i].t.split(' ')[0]; giat.textContent = jadwal[i].a; geserJam.value = i; geserJam.setAttribute('aria-valuetext', `${jadwal[i].t}, ${jadwal[i].a}`);
      lalu.textContent = i < N - 1 ? `Berikutnya pukul ${n.t.split(' ')[0]}: ${n.a}` : 'Sampai bertemu lagi saat tahajud.';
      if (adaGsap && !diam) gsap.fromTo([jam, giat], { yPercent: 12, opacity: .25 }, { yPercent: 0, opacity: 1, duration: .35, stagger: .04, ease: 'power2.out', overwrite: true });
    }
  };
  const dariGulir = () => setJam(progres(rak) * (N - .02));
  const keJam = (i, langsung) => { if (diam) return setJam(i); const r = rak.getBoundingClientRect(); keY(scrollY + r.top + (r.height - innerHeight) * ((i + .3) / (N - .02)), langsung); };
  setJam(0); if (!diam) addEventListener('scroll', dariGulir, { passive: true });
  geserJam.oninput = () => keJam(+geserJam.value, true);
  $('#jam-kini').onclick = () => { const m = wib.getUTCHours() * 60 + wib.getUTCMinutes(); let i = N - 1; if (m >= jadwal[0].m) jadwal.forEach((j, x) => { if (m >= j.m) i = x; }); keJam(i); };

  /* tetikus: tombol magnet, sorot kartu, kartu miring */
  if (tetikus && !diam && adaGsap) {
    $$('[data-magnet]').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
      b.onmousemove = e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .28); y((e.clientY - r.top - r.height / 2) * .38); };
      b.onmouseleave = () => { x(0); y(0); };
    });
    $$('[data-sorot]').forEach(k => k.onmousemove = e => {
      const r = k.getBoundingClientRect(); k.style.setProperty('--x', e.clientX - r.left + 'px'); k.style.setProperty('--y', e.clientY - r.top + 'px');
      $$('.ket', k).forEach(c => { const q = c.getBoundingClientRect(); c.style.setProperty('--kx', e.clientX - q.left + 'px'); c.style.setProperty('--ky', e.clientY - q.top + 'px'); });
    });
    $$('[data-miring]').forEach(k => {
      gsap.set(k, { transformPerspective: 700 }); const rx = gsap.quickTo(k, 'rotationX', { duration: .5 }), ry = gsap.quickTo(k, 'rotationY', { duration: .5 });
      k.onmousemove = e => { const r = k.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 18); rx((.5 - (e.clientY - r.top) / r.height) * 18); }; k.onmouseleave = () => { rx(0); ry(0); };
    });
  }

  /* gerakan masuk, sekali saja */
  if (!adaGsap || diam) return;
  const siap = () => {
    const pecah = (e, o) => window.SplitText ? new SplitText(e, { type: 'words', mask: 'words', aria: 'auto', ...o }) : { words: [e], revert() {} };
    const h1 = pecah($('h1'));                              /* sesudah muncul, pecahannya dilepas supaya ekor huruf tidak terpotong */
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from(h1.words, { yPercent: 110, duration: 1, stagger: .09, onComplete: () => h1.revert() })
      .from('.hero-nama,.hero .aksi,.hero-status', { y: 18, opacity: 0, duration: .7, stagger: .08 }, .45)
      .from('.hero .jendela', { yPercent: 14, opacity: 0, duration: 1.1 }, .1)
      .from('.hero .santri', { yPercent: 16, opacity: 0, duration: 1.1 }, .35);
    gsap.to('.hero .jendela img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from(pecah($('.visi'), { mask: false }).words, { opacity: .14, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.visi', start: 'top 82%', end: 'bottom 48%', scrub: true } });
    ['#h-unggul', '#h-next', '#h-program', '#h-galeri', '#h-biaya', '#h-daftar', '#h-tanya', '#h-kunjung'].forEach(s => { const h = pecah($(s)); gsap.from(h.words, { yPercent: 110, onComplete: () => h.revert(), duration: .8, stagger: .06, ease: 'power4.out', scrollTrigger: { trigger: s, start: 'top 88%', once: true } }); });
    ScrollTrigger.batch('.unggul-daftar li,.ket,.biaya-k,.langkah li', { start: 'top 90%', once: true, onEnter: b => gsap.fromTo(b, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, stagger: .07, ease: 'power2.out', clearProps: 'transform' }) });
    const t = $('[data-hitung]'), n = +t.dataset.hitung, o = { v: 0 };
    ScrollTrigger.create({ trigger: t, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.3, ease: 'power3.out', onUpdate: () => t.textContent = 'Rp ' + Math.round(o.v).toLocaleString('id-ID') }) });
    $$('details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
  };
  (document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve()).then(siap);
})();
