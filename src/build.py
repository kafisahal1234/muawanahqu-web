# Membuat semua halaman dari data di bawah: python3 src/build.py
# Sources: PSB 2027/2028 site (kampungquran-almuawanah.github.io/Penerimaan-Santri-Baru),
# PSB posters, and the older brochure in Drive (visi, misi, NSP) where marked.
import html

E = html.escape
NAME = "Pondok Tahfidz Modern Kampung Qur’an Al Muawanah"
WA = "https://wa.me/6281244254425?text=Assalamu%27alaikum%2C%20saya%20ingin%20info%20pendaftaran%20santri%20baru%202027%2F2028%20di%20Kampung%20Qur%E2%80%99an%20Al%20Muawanah."
MAPS = "https://maps.app.goo.gl/Yxapsngdo9kkM5Si6"
LOGIN = "https://login.muawanahqu.com"
# Formulir pendaftaran. Setelah daftarsma.muawanahqu.com dan daftarsmp.muawanahqu.com tayang, ganti di sini saja.
DAFTAR_SMP = "https://daftarsmp-muawanahqu.web.app"
DAFTAR_SMA = "https://daftarsma-muawanahqu.web.app"

why = [
 ("Fokus pembelajaran Al Qur’an", "Halaqah Al Qur’an 3x sehari, diawali tahsinut tilawah dilanjutkan tahfizhul Qur’an dengan target bertahap sesuai kemampuan."),
 ("Pembiasaan ibadah dan pembinaan akhlak Islami", "Menanamkan adab mulia, kemandirian, dan tanggung jawab sehari-hari."),
 ("Pembelajaran diniyah", "Melalui kelas diniyah, ta’lim/kajian kitab, dan mentoring pekanan Bina Pribadi Qur’ani."),
 ("IT, Bahasa Inggris, dan Bahasa Arab", "Menumbuhkan kecerdasan, kreativitas, serta bekal keterampilan santri di masa depan."),
 ("Pendampingan maksimal", "Rasio 1 musyrif mendampingi 10 santri untuk pembelajaran dan pembinaan yang lebih berkualitas."),
 ("Lingkungan asri, bersih, dan religius", "Menumbuhkan suasana belajar yang nyaman dan penuh berkah."),
 ("Pendidikan dan ijazah formal", "Persiapan intensif ujian TKA dan persiapan melanjutkan pendidikan ke perguruan tinggi terbaik."),
]

skills = [
 ("Qur’anic Habit", "Dekat dan tumbuh bersama Al Qur’an", "Program pembinaan Al Qur’an yang sistematis untuk membangun santri yang baik dan benar bacaannya, kuat hafalannya, serta baik dan terpuji adabnya.", "Tahsin tilawah, tahfizhul Qur’an, murajaah terstruktur, tadabbur, ta’lim penghafal Qur’an, mentoring Bina Pribadi Qur’ani (BPQ)"),
 ("IT & Digital Skill", "Cakap teknologi, kreatif berkarya", "Santri dikenalkan pada teknologi bukan sekadar sebagai pengguna, tetapi sebagai pembelajar dan kreator digital.", "Computer & digital literacy, desain grafis, multimedia, coding, AI, digital creativity"),
 ("Global Language", "Bahasa Inggris dan Bahasa Arab", "Diarahkan pada kemampuan komunikasi praktis dan percaya diri.", "Daily conversation, public speaking, vocabulary"),
 ("Social Impact", "Empathy & solidarity", "Santri belajar bahwa ilmu bukan hanya untuk diri sendiri, tapi juga kemanfaatan bagi sesama.", "Social project, bakti sosial, peduli lingkungan, teamwork"),
 ("Life Skills", "Kemandirian & life skill", "Santri dibekali keterampilan praktis agar mampu mengurus diri, menyelesaikan masalah, dan bertanggung jawab atas tugasnya.", "Personal discipline, time management, literasi"),
 ("Leadership Character", "Karakter dan kepemimpinan", "Menumbuhkan santri yang disiplin, bertanggung jawab, percaya diri, mampu bekerja sama, dan siap memimpin.", "Leadership camp, public speaking, teamwork"),
]

progs = [
 ("Al Qur’an Excellence", "Program hafalan Al Qur’an dengan sistem pembinaan intensif: tahsin dan tahfidz terstruktur, halaqah Qur’an, murajaah, tasmi’ berkala, tadabbur dan adab bersama Al Qur’an.", "Target: hafal 15 juz, siap menjadi imam dan dai muda, memiliki karakter Qur’ani."),
 ("Arabic & English Immersion", "Pembiasaan Bahasa Arab dan Bahasa Inggris dalam kehidupan sehari-hari: Muhadatsah Yaumiyah, Arabic & English Day, speech contest, public speaking.", ""),
 ("IT & Digital Skill", "Santri belajar teknologi untuk menjadi pengguna sekaligus pencipta teknologi: Microsoft Office, Canva, video editing, artificial intelligence (AI), prompt engineering, website development.", ""),
 ("Scholarship & University Preparation", "Persiapan melanjutkan studi di perguruan tinggi terbaik: TKA dan akademik intensif, TOEFL dan IELTS, interview preparation, penjajakan beasiswa dalam dan luar negeri.", ""),
 ("Santri Entrepreneur Academy", "Belajar bisnis sejak dini melalui praktik langsung: mindset entrepreneur, financial literacy, business planning, digital business, marketing & sales.", "Target: mampu membuat dan mengelola usaha sederhana, punya pengalaman bisnis nyata sebelum lulus, menjadi generasi mandiri dan produktif."),
 ("Leadership & Life Skill", "Membentuk karakter pemimpin yang tangguh, memiliki daya juang, dan bertanggung jawab: leadership and survival camp, public speaking, team building, community service, project based learning, backpacker.", ""),
]

daily = [
 ("03.30 – 05.00", "Sholat tahajud, sholat subuh, dzikir pagi"), ("05.00 – 06.15", "Halaqah Qur’an I"),
 ("06.15 – 07.30", "Bersih-bersih asrama, olahraga, mandi pagi"), ("07.30 – 08.00", "Morning spirit, sholat dhuha"),
 ("08.00 – 08.30", "Sarapan pagi"), ("08.30 – 09.00", "Program literasi"), ("09.30 – 10.00", "Halaqah Qur’an II"),
 ("10.15 – 11.45", "Pembelajaran kelas"), ("12.00 – 13.00", "Sholat dhuhur, tadarus jama’i, makan siang"),
 ("13.00 – 15.00", "Pembelajaran kelas"), ("15.15 – 16.00", "Sholat asar, dzikir petang"),
 ("16.00 – 17.45", "Olahraga sore, mandi sore"), ("18.00 – 18.30", "Sholat maghrib"), ("18.30 – 19.00", "Makan malam"),
 ("19.15 – 20.00", "Sholat isya, kultum hikmah santri"), ("20.00 – 21.00", "Halaqah Qur’an III"),
 ("21.00 – 21.45", "Program literasi, evaluasi ibadah, baca surat Al Mulk, doa bersama"), ("22.00", "Istirahat"),
]

fees = [
 ("Program pengembangan pendidikan", "1.000.000", "1 tahun"), ("Kegiatan siswa", "750.000", "1 tahun"),
 ("UKS", "300.000", "1 tahun"), ("Masa Pengenalan Lingkungan Pondok (MPLP)", "300.000", "3 tahun"),
 ("Buku pembelajaran dan literasi", "500.000", "1 tahun"), ("Rapor dan kartu pelajar", "150.000", "3 tahun"),
 ("Perlengkapan asrama", "1.500.000", "3 tahun"), ("Seragam", "1.400.000", "3 tahun"),
 ("Pemeliharaan sarana asrama dan lingkungan pondok", "1.000.000", "1 tahun"), ("Pembelajaran IT", "1.000.000", "1 tahun"),
 ("Bangunan", "4.000.000", "3 tahun"), ("SPP", "1.450.000", "Per bulan"),
]
# Pengaman salah ketik: bila biaya di atas diubah, tulis juga jumlah barunya di sini.
JUMLAH_BIAYA = 13350000
assert sum(int(f[1].replace('.', '')) for f in fees) == JUMLAH_BIAYA, "Jumlah biaya tidak sama dengan JUMLAH_BIAYA di src/build.py"

waves = [
 ("Gelombang 1", "1 Oktober – 31 Desember 2026", "2026-10-01", "2026-12-31"),
 ("Gelombang 2", "1 Januari – 31 Maret 2027", "2027-01-01", "2027-03-31"),
 ("Gelombang 3", "Mulai 1 April 2027 sampai kuota terpenuhi", "2027-04-01", ""),
]

# Pengumuman gelombang yang sedang dibuka: tampil di antara dua tanggal ini (WIB), sesudahnya hilang sendiri (assets/situs.js).
PROMO = ("Gelombang 2", "1 Januari – 31 Maret 2027", "2027-01-01", "2027-03-31")

misi = [
 ("Cinta Al Qur’an", "Menumbuhkan kecintaan kepada Al Qur’an melalui interaksi, membaca, menghafal, dan mentadabburi dengan metode dan suasana yang menyenangkan."),
 ("Iman yang kokoh", "Menanamkan keimanan yang kokoh melalui kajian, diskusi, dan praktik keseharian."),
 ("Akhlak Qur’ani", "Mendidik akhlak Qur’ani melalui pendidikan dan pembiasaan adab Islami."),
 ("Mandiri dan terampil", "Mengajarkan kemandirian dan keterampilan hidup, sehingga santri siap berperan dan berkontribusi bagi kehidupan."),
]

# Layar terkunci: foto berganti, isinya diambil dari daftar "why" (nomor urutnya).
alasan = [
 ("Dekat dengan Al Qur’an, tiga kali sehari", [0], "foto-halaqah.jpg", "Santri halaqah Al Qur’an bersama ustadz"),
 ("Adab dan ibadah yang jadi kebiasaan", [1, 2], "foto-tadarus.jpg", "Santri tadarus bersama di aula"),
 ("Satu musyrif untuk sepuluh santri", [4], "foto-santri.jpg", "Foto bersama santri di halaman pondok"),
 ("Rumah yang asri dan menenangkan", [5], "foto-gedung.jpg", "Gedung pondok beratap segitiga"),
]

# Sorotan dari Instagram: isi (berkas di assets/ig/, keterangan, tautan postingan). Kosong = bagiannya tidak tampil.
sorotan = []

faq = [
 ("Apakah pondok menerima santri putri?", "Belum. Kampung Qur’an Al Muawanah khusus putra, untuk tingkat SMP dan SMA."),
 ("SPP sudah termasuk apa saja?", "SPP Rp 1.450.000 per bulan sudah mencakup biaya pendidikan, asrama, makan 3x sehari, dan laundry full service."),
 ("Berapa target hafalannya?", "Program Al Qur’an Excellence di tingkat SMA menargetkan hafal 15 juz, dengan target bertahap sesuai kemampuan santri. Santri yang menyelesaikan 30 juz mendapat reward umroh gratis."),
 ("Apakah santri mendapat ijazah formal?", "Ya. Santri mengikuti pendidikan formal dan mendapat ijazah, dengan persiapan intensif ujian TKA."),
 ("Bolehkah berkunjung dulu sebelum mendaftar?", "Silakan. Hubungi panitia lewat WhatsApp 0812 4425 4425 untuk mengatur rencana kunjungan."),
]

WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.4z"/></svg>'

def rp(v): return int(v.replace('.', ''))
def titik(n): return f"{n:,}".replace(',', '.')

alasan_html = "".join(
  f'<article class="als"><div class="als-foto"><img src="assets/{f}" alt="{E(alt)}" loading="lazy"></div><div class="als-teks"><h3>{E(j)}</h3>'
  + "".join(f'<p>{E(why[i][1])}</p>' for i in idx) + '</div></article>' for j, idx, f, alt in alasan)
def media(f, ket, url):
    isi = (f'<video src="assets/ig/{f}" muted loop playsinline preload="none"></video>' if f.endswith('.mp4') else f'<img src="assets/ig/{f}" alt="{E(ket)}" loading="lazy">')
    return f'<a class="srt" href="{url}" target="_blank" rel="noopener">{isi}<span>{E(ket)}</span></a>'
sorotan_html = ('<section class="sorotan" id="sorotan"><h2>Dari Instagram pondok</h2><div class="srt-rel">' + "".join(media(*x) for x in sorotan) + '</div></section>') if sorotan else ''
klip_skill = ["quran", "it", "bahasa", "sosial", "mandiri", "pemimpin"]  # cuplikan di assets/video/, urut seperti "skills"
skills_html = "".join(
  f'<article class="ket"><video poster="assets/video/{v}.webp" data-klip="assets/video/{v}.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>'
  f'<div class="ket-teks"><h3>{E(a)}</h3><p class="ket-sub">{E(b)}</p><p class="ket-isi">{E(d)}</p></div></article>'
  for (a, b, c, d), v in zip(skills, klip_skill))

foto_program = ["quran", "bahasa", "it", "kuliah", "usaha", "pemimpin"]  # assets/program/, dari brosur PSB, urut seperti "progs"

def program(i, a, b, c):
    ket, _, isi = b.partition(': ')
    butir = "".join(f'<li>{E(x[:1].upper() + x[1:])}</li>' for x in isi.rstrip('.').split(', '))
    t = f'<p class="target">{E(c)}</p>' if c else ''
    return (f'<details{" open" if i == 0 else ""}><summary><h3>{E(a)}</h3><i aria-hidden="true"></i></summary>'
            f'<div class="isi"><div><p>{E(ket)}.</p><ul>{butir}</ul>{t}</div><img src="assets/program/{foto_program[i]}.webp" alt="" loading="lazy"></div></details>')
progs_html = "".join(program(i, *p) for i, p in enumerate(progs))

def menit(t):
    j, m = t.split(' ')[0].split('.'); return int(j) * 60 + int(m)
daily_html = "".join(f'<li data-m="{menit(t)}"><time>{E(t)}</time><span>{E(a)}</span></li>' for t, a in daily)

# Poster PSB dari Kafi (1 Jan 2027), di halaman Daftar. Yang memuat tanggal gelombang (True) hilang sendiri bersama pengumumannya.
poster = [("pendaftaran", "Pendaftaran santri baru", True), ("visi-misi", "Visi dan misi pondok", False), ("alasan", "Mengapa memilih pondok", False), ("daftar-sekarang", "Daftar sekarang", True)]
masa_promo = f' data-dari="{PROMO[2]}" data-sampai="{PROMO[3]}" hidden'
poster_html = "".join(
  f'<a href="assets/poster/{k}.jpg" data-poster{masa_promo if gel else ""}><img src="assets/poster/{k}-kecil.webp" width="1080" height="1350" alt="Poster {j.lower()}" loading="lazy"><b>{j}</b></a>'
  for k, j, gel in poster)

# Halaman Biaya: tabelnya mengikuti brosur (permintaan Kafi 1 Jan 2027): komponen, biaya, keterangan, lalu satu total. Jangan dikelompokkan.
fees_html = ('<table class="by-t"><caption class="sr">Rincian biaya pendidikan</caption><thead><tr><th scope="col">Komponen biaya</th><th scope="col">Biaya</th><th scope="col">Keterangan</th></tr></thead><tbody>'
  + "".join(f'<tr><th scope="row">{E(n)}</th><td>{E(v)}</td><td>{k}</td></tr>' for n, v, k in fees)
  + f'</tbody><tfoot><tr><th scope="row">Total biaya</th><td colspan="2">Rp&nbsp;{titik(sum(rp(f[1]) for f in fees))}</td></tr></tfoot></table>')
TOTAL = sum(rp(f[1]) for f in fees)

# Beranda: isi yang dicari orang tua langsung terlihat (racikan website PSB lama dan baru, pilihan Kafi 1 Jan 2027)
mengapa_html = "".join(f'<li><h3>{E(j)}</h3><p>{E(t)}</p></li>' for j, t in why)
next_ringkas = "".join(f'<li>{E(x[0])}</li>' for x in skills)
progs_ringkas = "".join(f'<li>{E(x[0])}</li>' for x in progs)

waves_html = "".join(
  f'<li data-start="{s}" data-end="{e}"><b>{E(n)}</b><span>{E(d)}</span><em></em></li>' for n, d, s, e in waves)
misi_html = "".join(f'<li><h3>{E(j)}</h3><p>{E(m)}</p></li>' for j, m in misi)
faq_html = "".join(f'<details><summary><h3>{E(q)}</h3><i aria-hidden="true"></i></summary><div class="isi"><p>{E(a)}</p></div></details>' for q, a in faq)

brosur = [("smp", "Brosur SMP", 2, 1600, 1131), ("sma", "Brosur SMA", 2, 1600, 1130), ("biaya", "Rincian biaya", 1, 1130, 1600)]
brosur_html = lambda *mau: "".join(
  f'<a href="assets/brosur/brosur-{k}.pdf" data-brosur="{k}" data-hal="{n}"><img src="assets/brosur/{k}-kecil.webp" width="{w}" height="{h}" alt="" loading="lazy"><b>{j}</b></a>'
  for k, j, n, w, h in brosur if not mau or k in mau)

import hashlib, os
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def versi(f): return f + '?v=' + hashlib.md5(open(os.path.join(AKAR, f), 'rb').read()).hexdigest()[:8]

baca = lambda f: open(os.path.join(AKAR, 'src', f), encoding='utf-8').read()
# Halaman: berkas -> (judul, keterangan, bagian yang tampil berurutan, kaki dengan ajakan berkunjung)
NAMA = "Kampung Qur’an Al Muawanah"
halaman = {
 'index': (f"{NAMA} | MuawanahQu", "Website resmi Kampung Qur’an Al Muawanah (MuawanahQu), pondok tahfidz modern putra tingkat SMP dan SMA di Metro, Lampung. Visi misi, program, biaya, dan pendaftaran santri baru 2027/2028.",
           ['pembuka', 'dibuka', 'visi', 'tingkat', 'mengapa', 'film', 'galeri', 'biaya-ringkas'], True),
 'smp': (f"SMP Tahfidz | {NAMA}", "SMP tahfidz putra di Metro, Lampung, untuk lulusan SD atau MI: halaqah Al Qur’an tiga kali sehari, pendidikan formal, dan kurikulum Santri Next.", ['kepala-smp', 'next', 'bekal-smp', 'ajak-smp'], False),
 'sma': (f"SMA Tahfidz | {NAMA}", "SMA tahfidz putra di Metro, Lampung, untuk lulusan SMP atau MTs: enam program, target hafal 15 juz, dan persiapan kuliah.", ['kepala-sma', 'program', 'ajak-sma'], False),
 'kehidupan': (f"Kehidupan di pondok | {NAMA}", "Halaqah, adab, pendampingan musyrif, dan jadwal harian santri Kampung Qur’an Al Muawanah dari tahajud sampai istirahat.", ['kepala-kehidupan', 'alasan', 'sehari'], True),
 'biaya': (f"Biaya pendidikan 2027/2028 | {NAMA}", "Rincian biaya pendidikan Kampung Qur’an Al Muawanah tahun ajaran 2027/2028: SPP per bulan, seragam, perlengkapan asrama, bangunan, dan lainnya.", ['biaya', 'ajak-biaya'], False),
 'daftar': (f"Daftar santri baru 2027/2028 | {NAMA}", "Cara mendaftar santri baru SMP dan SMA Kampung Qur’an Al Muawanah 2027/2028, jadwal gelombang, brosur, dan tanya jawab.", ['daftar', 'tanya'], False),
}
# tautan lama ke bagian di beranda diarahkan ke halaman barunya
PINDAH = """<script>(h=>{h=({keterampilan:'smp',program:'sma',alasan:'kehidupan',sehari:'kehidupan#sehari',biaya:'biaya',daftar:'daftar',brosur:'daftar#brosur',tanya:'daftar#tanya'})[h];if(h)location.replace(h)})(location.hash.slice(1))</script>
"""
isi = dict(POSTER=poster_html, MENGAPA=mengapa_html, NEXT_RINGKAS=next_ringkas, PROGS_RINGKAS=progs_ringkas, TOTAL=titik(TOTAL), PROMO_NAMA=PROMO[0], PROMO_TGL=PROMO[1], PROMO_HARI=f'data-dari="{PROMO[2]}" data-sampai="{PROMO[3]}" hidden',
           ALASAN=alasan_html, SKILLS=skills_html, PROGS=progs_html, DAILY=daily_html, FEES=fees_html,
           WAVES=waves_html, MISI=misi_html, FAQ=faq_html, NAME=NAME, WA=WA, MAPS=MAPS,
           LOGIN=LOGIN, DAFTAR_SMP=DAFTAR_SMP, DAFTAR_SMA=DAFTAR_SMA, WA_ICON=WA_ICON,
           BROSUR=brosur_html(), BROSUR_SMP=brosur_html('smp'), BROSUR_SMA=brosur_html('sma'), BROSUR_BIAYA=brosur_html('biaya'),
           CSS=versi('assets/situs.css'), JS=versi('assets/situs.js'))
for nama, (judul, ket, bagian, ajak) in halaman.items():
    beranda = nama == 'index'
    badan = "\n".join(baca(f'bagian/{b}.html') for b in bagian) + (sorotan_html if nama == 'kehidupan' else '')
    t = baca('kerangka.html')
    for k, v in dict(ISI=badan, KAKI_AJAK=baca('bagian/kaki-ajak.html') if ajak else '', KAKI='' if ajak else ' kaki-ringkas', JUDUL=E(judul), KET=E(ket),
                     ALAMAT='' if beranda else nama, HAL='beranda' if beranda else nama, PADAT='' if beranda else ' turun-gulir padat', KHUSUS=PINDAH if beranda else '', **isi).items():
        t = t.replace('{{' + k + '}}', v)
    assert '{{' not in t, t[t.index('{{'):][:40]
    t = t.replace(f'data-hal="{"beranda" if beranda else nama}"', 'aria-current="page"')
    import re; t = re.sub(r' data-hal="\w+"', '', t)
    open(os.path.join(AKAR, nama + '.html'), 'w', encoding='utf-8').write(t)
    print(nama, len(t))
open(os.path.join(AKAR, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + "".join(f'  <url><loc>https://muawanahqu.com/{"" if n == "index" else n}</loc></url>\n' for n in halaman) + '</urlset>\n')
