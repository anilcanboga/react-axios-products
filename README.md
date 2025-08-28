# React Axios Products Template

## Proje Hakkında

Bu proje React ve Axios kullanarak oluşturulmuş bir web uygulamasıdır. Kullanıcı kimlik doğrulama, ürün listeleme, ürün detayı görüntüleme, ürün ekleme ve silme gibi temel işlevleri içerir. Proje, modern web geliştirme pratiklerini ve React ekosistemindeki popüler kütüphaneleri kullanmaktadır.

## Özellikler

- **Kullanıcı Kimlik Doğrulama**: Login ve Logout işlemleri
- **Ürün İşlemleri**:
  - Ürün listeleme (pagination desteği ile)
  - Ürün detaylarını görüntüleme
  - Yeni ürün ekleme
  - Ürün silme
- **Pagination**: Ürün listesinde sayfalama kontrolü
- **Protected Routes**: Kimlik doğrulaması gerektiren sayfalar için koruma
- **Notification**: İşlem sonuçları için toast bildirimleri

## Kullanılan Teknolojiler

- **React**: UI geliştirme için JavaScript kütüphanesi
- **Vite**: Hızlı geliştirme ve derleme için build aracı
- **React Router**: Sayfa yönlendirme ve navigasyon için
- **Axios**: HTTP istekleri için Promise tabanlı HTTP istemcisi
- **React Toastify**: Kullanıcı bildirimleri için
- **Context API**: Uygulama genelinde durum yönetimi için

## Proje Yapısı

```
src/
├── assets/         # Statik dosyalar (resimler, fontlar vb.)
├── components/     # React componentleri
│   ├── AddProduct.jsx    # Ürün ekleme formu
│   ├── Home.jsx          # Ana sayfa componenti
│   ├── Login.jsx         # Giriş formu
│   ├── Navbar.jsx        # Navigasyon çubuğu
│   ├── ProductDetail.jsx # Ürün detay sayfası
│   ├── Products.jsx      # Ürün listesi
│   └── index.js          # Component export
├── contexts/       # Context API tanımlamaları
│   └── AuthContext.jsx   # Kimlik doğrulama context'i
├── services/       # API servisleri
│   ├── authService.js    # Kimlik doğrulama servisi
│   ├── productService.js # Ürün servisi
│   └── index.js          # Component export
├── utils/          # Yardımcı fonksiyonlar ve araçlar
│   ├── authUtils.js      # Kimlik doğrulama yardımcıları
│   └── axiosInstance.js  # Axios yapılandırması
├── App.css         # Main Application stilleri
├── App.jsx         # Main Application componenti
├── index.css       # Global styles
└── main.jsx        # Uygulama giriş noktası
```

## Kurulum

1. Projeyi klonlayın:
   ```bash
   git clone https://github.com/anilcanboga/react-axios.git
   cd react-axios
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   # veya
   yarn install
   ```

3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   # veya
   yarn dev
   ```

4. Tarayıcınızda açın: `http://localhost:5173`

## API Kullanımı

Bu proje [Fake Store API](https://api.escuelajs.co/api/v1) kullanmaktadır. API endpoint'leri:

- **Ürünler**: `GET /products?offset=0&limit=10`
- **Ürün Detayı**: `GET /products/{id}`
- **Ürün Ekleme**: `POST /products`
- **Ürün Silme**: `DELETE /products/{id}`
- **Login**: `POST /auth/login`

## Pagination

Ürün listesi, sayfalama kontrolü ile gelir. Her sayfada gösterilecek ürün sayısını değiştirebilir ve sayfalar arasında gezinebilirsiniz.

## Kimlik Doğrulama

Uygulama, JWT tabanlı kimlik doğrulama kullanır. Giriş yaptıktan sonra, token local storage'da saklanır ve sonraki API isteklerinde kullanılır. Protected routes, kimlik doğrulaması olmadan erişilemez.

## Build

Projeyi production build:

```bash
npm run build
# veya
yarn build
```

Derlenen dosyalar `dist/` dizininde oluşturulacaktır.