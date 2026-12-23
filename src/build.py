# Builds /home/user/site/index.html from the data below.
# Sources: PSB 2027/2028 site (kampungquran-almuawanah.github.io/Penerimaan-Santri-Baru),
# PSB posters, and the older brochure in Drive (visi, misi, NSP) where marked.
import html, sys

OUT = sys.argv[1]
E = html.escape
NAME = "Pondok Tahfidz Modern Kampung Qur’an Al Muawanah"
WA = "https://wa.me/6281244254425?text=Assalamu%27alaikum%2C%20saya%20ingin%20info%20pendaftaran%20santri%20baru%202027%2F2028%20di%20Kampung%20Qur%E2%80%99an%20Al%20Muawanah."
MAPS = "https://maps.app.goo.gl/Yxapsngdo9kkM5Si6"
LOGIN = "https://login.muawanahqu.com"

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
assert sum(int(f[1].replace('.', '')) for f in fees) == 13350000

waves = [
 ("Gelombang 1", "1 Oktober – 31 Desember 2026", "2026-10-01", "2026-12-31"),
 ("Gelombang 2", "1 Januari – 31 Maret 2027", "2027-01-01", "2027-03-31"),
 ("Gelombang 3", "Mulai 1 April 2027 sampai kuota terpenuhi", "2027-04-01", ""),
]

gallery = [
 ("asrama-900.jpg", "Asrama dua lantai dan halaman rumput pondok", "Asrama dan halaman pondok", "big"),
 ("foto-gedung.jpg", "Gedung berbentuk segitiga dengan dinding bata", "Gedung pondok", ""),
 ("foto-halaqah.jpg", "Santri halaqah Al Qur’an bersama ustadz", "Halaqah Qur’an", ""),
 ("foto-santri.jpg", "Foto bersama santri di halaman pondok", "Kebersamaan santri", ""),
 ("foto-tadarus.jpg", "Santri tadarus bersama di aula", "Tadarus bersama", ""),
]

misi = [
 "Menumbuhkan kecintaan kepada Al Qur’an melalui interaksi, membaca, menghafal, dan mentadabburi dengan metode dan suasana yang menyenangkan.",
 "Menanamkan keimanan yang kokoh melalui kajian, diskusi, dan praktik keseharian.",
 "Mendidik akhlak Qur’ani melalui pendidikan dan pembiasaan adab Islami.",
 "Mengajarkan kemandirian dan keterampilan hidup, sehingga santri siap berperan dan berkontribusi bagi kehidupan.",
]

CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.4z"/></svg>'

why_html = "".join(f'<li><h3>{E(t)}</h3><p>{E(d)}</p></li>' for t, d in why)
skills_html = "".join(
  f'<article class="skill"><span class="sn">{i+1}</span><h3>{E(a)}</h3><p class="st">{E(b)}</p><p>{E(c)}</p><p class="hl">{E(d)}</p></article>'
  for i, (a, b, c, d) in enumerate(skills))
progs_html = "".join(
  f'<article class="pg"><h3>{E(a)}</h3><p>{E(b)}</p>' + (f'<p class="tg">{E(c)}</p>' if c else '') + '</article>'
  for a, b, c in progs)
daily_html = "".join(f'<li><time>{E(t)}</time><span>{E(a)}</span></li>' for t, a in daily)
fees_html = "".join(f'<tr><td>{E(n)}</td><td class="r">Rp {E(v)}</td><td>{E(k)}</td></tr>' for n, v, k in fees)
waves_html = "".join(
  f'<li data-start="{s}" data-end="{e}"><p class="n">{E(n)}</p><p class="d">{E(d)}</p><span class="s">Akan dibuka</span></li>'
  for n, d, s, e in waves)
gal_html = "".join(
  f'<figure class="{c}"><img src="assets/{f}" alt="{E(a)}" loading="lazy"><figcaption>{E(cap)}</figcaption></figure>'
  for f, a, cap, c in gallery)
misi_html = "".join(f'<li>{E(m)}</li>' for m in misi)

tpl = open(sys.argv[2], encoding='utf-8').read()
for k, v in dict(WHY=why_html, SKILLS=skills_html, PROGS=progs_html, DAILY=daily_html, FEES=fees_html,
                 WAVES=waves_html, GALLERY=gal_html, MISI=misi_html, NAME=NAME, WA=WA, MAPS=MAPS,
                 LOGIN=LOGIN, CHECK=CHECK, WA_ICON=WA_ICON).items():
    tpl = tpl.replace('{{' + k + '}}', v)
assert '{{' not in tpl
open(OUT, 'w', encoding='utf-8').write(tpl)
print('ok', len(tpl))
