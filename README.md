# 🎰 Bakan Kapmaca — CTP–TDP Koalisyon Çekilişi

🔗 **Canlı:** [bakan-kapmaca.vercel.app](https://bakan-kapmaca.vercel.app)

KKTC'de kurulacak CTP–TDP koalisyon hükümeti için hazırlanmış, **eğlence amaçlı** bir
rastgele bakanlık dağıtım oyunu. Kura çekilir; 10 bakanlık CTP ve TDP milletvekilleri
arasında paylaştırılır. Tek kural: **TDP tam 2 bakanlık alabilir.** Kartlarda, başbakan
kartında ve açılır vekil listesinde milletvekillerinin **gerçek fotoğrafları** yer alır.

![Bakan Kapmaca ekran görüntüsü](ekran-goruntusu.png)

## Nasıl çalıştırılır?

Kurulum, derleme veya sunucu gerekmez. `index.html` dosyasına çift tıklaman yeterli.
Yazı tipleri Google Fonts'tan gelir; internet yoksa sistem yazı tipine düşer ve oyun
çalışmaya devam eder.

## Kurallar

- **10 bakanlık** dağıtılır: CTP **8**, TDP **2** bakanlık alır (toplam 28 vekillik koalisyon).
- **Başbakanlık pazarlık dışı:** Sıla Usar İncirli (CTP) sabittir, kuraya girmez.
- CTP'nin bakanlık havuzu 24 vekil (Sıla Usar İncirli hariç), TDP'nin havuzu 3 vekildir.
- TDP'nin 3 vekilinden rastgele 2'si bakan olur; biri Meclis'te kalır.
- Her vekil en fazla **1 bakanlık** alır, her bakanlık mutlaka dağıtılır.
- Rastgelelik tarayıcıdaki `crypto.getRandomValues` ile üretilir.

## Özellikler

- 🖼️ Gerçek vekil fotoğrafları: Başbakan kartı, kilitlenen bakanlık kartları, TDP'de koltuk kaptıramayan vekil ve 28 kişilik vekil listesi
- 🎰 Sırayla dönen slot animasyonu; her kilitlenen bakanlıkta konfeti ve mini kutlama
- ⏩ Çekiliş sırasında "Hızlı Bitir" ile animasyonu atlama
- 🔊 WebAudio ile üretilen ses efektleri (aç/kapat düğmesi)
- 📊 CTP (0/8) ve TDP (0/2) kontenjan göstergeleri
- 📋 "Kabineyi Kopyala" ile sonucu panoya alma (panoya erişilemezse kopyalama penceresi açılır)
- 📱 Mobil, tablet ve masaüstüne uyumlu; klavye erişilebilir; `prefers-reduced-motion` desteği
- 📜 28 vekilin fotoğrafıyla listelendiği açılır bölüm (Sıla Usar İncirli “Başbakan” rozetiyle)

## Veri kaynağı

- **Milletvekilleri:** 6 Aralık 2026 KKTC Milletvekilliği Erken Genel Seçimi resmi
  sonuçları (YSK) — CTP 25, UBP 18, TDP 3, YDP 3, DP 1.
- **Bakanlıklar:** KKTC Bakanlar Kurulu yapısındaki 10 bakanlık ve güncel görev alanları.
- **Fotoğraflar:** CTP milletvekilleri için resmî CTP aday/vekil sitesi
  ([milletvekili.ctpkibris.org](https://milletvekili.ctpkibris.org/)), TDP milletvekilleri
  için resmî TDP sitesi ([tdpkibris.org/milletvekillerimiz](https://www.tdpkibris.org/milletvekillerimiz/)).
  Görseller 480 px genişliğinde JPEG olarak `foto/` klasörüne kaydedildi; uygulama çevrimdışı
  da fotoğrafları gösterebilir.

> Bu uygulama tamamen mizah/eğlence amaçlıdır; gerçek kabine atamalarıyla veya
> partilerin koalisyon görüşmeleriyle ilgisi yoktur.

## Dosyalar

| Dosya | Açıklama |
| --- | --- |
| `index.html` | Sayfa yapısı |
| `styles.css` | Tüm stiller, animasyonlar, duyarlı tasarım |
| `app.js` | Vekil/bakanlık verileri, kura mantığı, ses ve konfeti |
| `foto/` | 28 milletvekilinin 480 px genişliğinde JPEG portre fotoğrafı (25 CTP + 3 TDP) |
| `ekran-goruntusu.png` | Tamamlanmış bir çekilişin ekran görüntüsü |
