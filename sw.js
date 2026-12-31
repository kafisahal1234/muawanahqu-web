// Pembersih, bukan simpanan luring. 27-31 Des 2026 aplikasi MuawanahQu sempat terbuka di muawanahqu.com dan
// meninggalkan service worker yang terus menampilkan aplikasi dari simpanan HP. Peramban mengambil berkas ini
// sebagai versi barunya: simpanan lama dihapus, pendaftarannya dicabut, lalu halaman dimuat ulang ke website pondok.
// Jangan dihapus dan jangan didaftarkan dari index.html.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  const l = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  await self.registration.unregister();
  await Promise.all(l.map(c => c.navigate(c.url).catch(() => {})));
})()));
