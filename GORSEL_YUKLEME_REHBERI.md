# Görsel ve Logo Yükleme Rehberi

Web sitenizin görsellerini ve logosunu güncellemek için aşağıdaki adımları takip edebilirsiniz.

## 1. Logo Yükleme
- Logonuzun dosya adını **mutlaka** `logo.png` yapın. (Şeffaf arka planlı PNG önerilir)
- Bu dosyayı projenizin `public/` klasörünün içine sürükleyip bırakın.
- Sayfayı yenilediğinizde logo otomatik olarak güncellenecektir.

## 2. Hero (Giriş) Bölümü Görselleri
Ana sayfadaki hareketli kartlarda görünecek fotoğraflar için `public/images/` klasörüne şu dosyaları yükleyin:

| Görsel | Dosya Adı | Açıklama |
|-----------|-----------|-----------------------|
| Ana Kart | `hero1.jpg` | En üstte duran büyük kartın ana görseli. |
| Alt Kart | `hero2.jpg` | Arka planda duran ikincil kartın görseli. |

**Önemli:** Hero bölümü için `.jpg` formatı kullanılmaktadır.

## 3. Galeri Fotoğrafları Yükleme
Galerideki fotoğrafların görünmesi için aşağıdaki isimlerdeki dosyaları `public/images/` klasörüne yüklemeniz gerekmektedir. Artık 7 adet görsel desteklenmektedir.

Aşağıdaki dosya isimlerini kullanarak görsellerinizi yükleyin:

| Görsel No | Dosya Adı | Şube | Önerilen Boyut / Oran |
|-----------|-----------|------|-----------------------|
| 1 | `foto1.webp` | Masadağı Merkez Şube | Yatay (16:9 veya Geniş) |
| 2 | `foto2.webp` | Masadağı Merkez Şube | Kare veya Yatay |
| 3 | `foto3.webp` | Masadağı Merkez Şube | Kare veya Yatay |
| 4 | `foto4.webp` | Masadağı Merkez Şube | Dikey (9:16 veya Uzun) |
| 5 | `foto5.webp` | Çankaya Şubesi | Kare veya Yatay |
| 6 | `foto6.webp` | Çankaya Şubesi | Yatay (16:9 veya Geniş) |
| 7 | `foto7.webp` | Çankaya Şubesi | Kare veya Yatay |

**Önemli:** Galeri bölümü için yüklediğiniz dosyaların `.webp` olduğundan emin olun. Fotoğraflara tıklandığında büyüyecek şekilde ayarlanmıştır.

## 4. Diğer Görseller (Hekim Kadrosu)
Hekim kadrosundaki görselleri değiştirmek isterseniz `public/images/` altına şu isimlerle ekleyin:
- `doctor1.webp`
- `doctor2.webp`

Herhangi bir sorunda bize ulaşabilirsiniz!
