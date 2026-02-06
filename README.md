# 🍳 Yemek Defteri

Modern bir yemek tarifi defteri uygulaması. React + Vite + Tailwind CSS ile geliştirilmiştir.

## 📸 Ekran Görüntüleri

![Yemek Defteri Ana Sayfa](./screenshots/screenshot-1.png)

## 🚀 Özellikler

- ✅ **CRUD İşlemleri**: Yemek tariflerini ekleyin, görüntüleyin, güncelleyin ve silin
- 🎨 **Modern Tasarım**: Tailwind CSS ile responsive ve kullanıcı dostu arayüz
- 🗂️ **Kategori Filtreleme**: 8 farklı yemek kategorisi
- 🔍 **Arama**: Tarif isimlerine göre anlık arama
- 💾 **LocalStorage**: Verileriniz tarayıcınızda güvenle saklanır
- 📱 **Responsive**: Mobil, tablet ve masaüstü cihazlarda mükemmel çalışır
- 🎭 **Emoji Görseller**: Her tarif için görsel emoji seçimi

## 🛠️ Kullanılan Teknolojiler

- **React 18.3**: Modern JavaScript kütüphanesi
- **Vite 6.0**: Hızlı build tool
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **LocalStorage**: Veri saklama

## 📦 Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Production build oluşturun
npm run build

# Build'i önizleyin
npm run preview
```

## 🌐 Canlı Demo

[Netlify'da Görüntüle](#) (Proje yayınlandıktan sonra link eklenecek)

## 📂 Proje Yapısı

```
yemek-defteri/
├── src/
│   ├── Components/
│   │   ├── RecipeCard.jsx       # Tarif kartı bileşeni
│   │   ├── RecipeForm.jsx       # Tarif ekleme/düzenleme formu
│   │   ├── RecipeModal.jsx      # Tarif detay modal
│   │   └── CategoryFilter.jsx   # Kategori filtre bileşeni
│   ├── Pages/
│   │   └── HomePage.jsx         # Ana sayfa
│   ├── Interfaces/
│   │   └── recipeData.js        # Veri yapıları ve örnek tarifler
│   ├── App.jsx                  # Ana uygulama
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global stiller
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── netlify.toml                 # Netlify yapılandırması
```

## 🎯 CRUD İşlemleri

### Create (Ekle)
- "Yeni Tarif Ekle" butonuna tıklayın
- Formu doldurun (isim, kategori, malzemeler, yapılış, vb.)
- Emoji seçin
- "Kaydet" butonuna tıklayın

### Read (Listele/Görüntüle)
- Ana sayfada tüm tarifler listelenir
- Kategori filtreleme yapabilirsiniz
- Arama kutusuyla tarif arayabilirsiniz
- "Görüntüle" butonuyla detaylı bilgi alın

### Update (Güncelle)
- Tarif kartındaki "Düzenle" butonuna tıklayın
- Bilgileri güncelleyin
- "Kaydet" butonuna tıklayın

### Delete (Sil)
- Tarif kartındaki "Sil" butonuna tıklayın
- Onay verin
- Tarif silinir

## 🍽️ Kategoriler

1. 🍲 Çorbalar
2. 🍖 Ana Yemekler
3. 🥗 Salata & Mezeler
4. 🍰 Tatlılar
5. 🥤 İçecekler
6. 🍝 Makarna & Pilav
7. 🥐 Börek & Hamur İşi
8. 🦐 Deniz Ürünleri

## 📝 Örnek Tarifler

Uygulama 25 adet örnek tarif ile gelir:
- Mercimek Çorbası
- İzmir Köfte
- Çoban Salata
- Sütlaç
- Ayran
- Mantarlı Makarna
- Su Böreği
- Balık Tava
- ve daha fazlası...

## 🚢 Netlify'a Deploy

```bash
# Build oluştur
npm run build

# Netlify CLI ile deploy
netlify deploy --prod
```

Veya GitHub reponuzu Netlify'a bağlayarak otomatik deploy yapabilirsiniz.

## 👨‍💻 Geliştirici

Bu proje Modern Web Geliştirme eğitimi kapsamında geliştirilmiştir.

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

💜 React + Vite + Tailwind CSS ile ❤️ ile yapıldı
