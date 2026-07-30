const menuDatabase = {
  'artisan-coffee': {
    name: 'Artisan Coffee Roasters',
    logo: '☕',
    coverImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    theme: 'dark',
    categories: [
      {
        title: 'Nitelikli Kahveler (Pour Over & Espresso)',
        items: [
          { name: 'V60 Pour Over (Etiyopya)', price: '120 TL', description: 'Yıkanmış çekirdek, yasemin, bergamot ve narenciye notaları.' },
          { name: 'Chemex (Kolombiya)', price: '130 TL', description: 'Dengeli gövde, karamel ve tatlı kırmızı meyve aromaları.' },
          { name: 'Flat White', price: '105 TL', description: 'Çift shot espresso ve kadifemsi mikro köpük süt.' },
          { name: 'Cortado', price: '95 TL', description: 'Eşit oranlı espresso ve sıcak süt dengesi.' },
          { name: 'Caffe Latte', price: '100 TL', description: 'İpeksi süt ve özel harman espresso.' }
        ]
      },
      {
        title: 'Soğuk İçecekler & Cold Brew',
        items: [
          { name: 'Cold Brew (Klasik)', price: '110 TL', description: '18 saat soğuk demleme, buzlu servis.' },
          { name: 'Nitro Cold Brew', price: '125 TL', description: 'Azot gazı ile kremsi köpüklü, fıçıdan servis soğuk kahve.' },
          { name: 'Iced Americano', price: '95 TL', description: 'Çift shot espresso, soğuk su ve buz.' },
          { name: 'Iced Latte', price: '105 TL', description: 'Soğuk süt, espresso ve buz.' },
          { name: 'Ev Yapımı Soğuk Çay (Hibiskus)', price: '85 TL', description: 'Taze nane ve taze limon dilimleri ile.' }
        ]
      },
      {
        title: 'Yiyecek & Aperatifler',
        items: [
          { name: 'Avokadolu Ekşi Mayalı Tost', price: '160 TL', description: 'Ezilmiş avokado, poşe yumurta ve çeri domates eşliğinde.' },
          { name: 'Mozzarella & Pesto Sandviç', price: '150 TL', description: 'Taze mozzarella, ev yapımı fesleğen pesto ve domates.' },
          { name: 'Granola Bowl', price: '135 TL', description: 'Süzme yoğurt, taze mevsim meyveleri, bal ve ev yapımı granola.' }
        ]
      },
      {
        title: 'Tatlılar',
        items: [
          { name: 'San Sebastian Cheesecake', price: '150 TL', description: 'Akan Belçika çikolata sosu ile.' },
          { name: 'Limonlu Tart', price: '130 TL', description: 'Ekşi limon kreması ve kıtır tereyağlı taban.' },
          { name: 'Parça Çikolatalı Cookie', price: '75 TL', description: 'Deniz tuzlu ve içi yumuşak kurabiye.' }
        ]
      }
    ]
  },
  'daniel-coffee': {
    name: 'Daniel Coffee & Lounge',
    logo: '🥃',
    coverImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
    theme: 'amber',
    categories: [
      {
        title: 'Sıcak İçecekler',
        items: [
          { name: 'Türk Kahvesi (Geleneksel)', price: '50 TL', description: 'Bol köpüklü, su ve lokum eşliğinde.' },
          { name: 'Double Türk Kahvesi', price: '80 TL', description: 'İki kat keyif, çifte kavrulmuş.' },
          { name: 'Fincan Demleme Çay', price: '30 TL', description: 'Taze demlenmiş Rize çayı.' },
          { name: 'Sıcak Çikolata', price: '110 TL', description: 'Yoğun kıvamlı Belçika çikolatalı.' }
        ]
      },
      {
        title: 'Soğuk İçecekler & Softlar',
        items: [
          { name: 'Taze Sıkma Portakal Suyu', price: '90 TL', description: 'Günlük taze meyvelerden.' },
          { name: 'Limonata (Ev Yapımı)', price: '80 TL', description: 'Nane ve taze zencefil aromalı.' },
          { name: 'Ice Mocha', price: '120 TL', description: 'Çikolata sosu, espresso, süt ve buz.' },
          { name: 'Milkshake (Çikolatalı/Çilekli)', price: '130 TL', description: 'Gerçek dondurma ile hazırlanır.' },
          { name: 'Meşrubatlar (Kola/Gazoz)', price: '60 TL', description: 'Soğuk kutu içecekler.' }
        ]
      },
      {
        title: 'Atıştırmalıklar & Fast Food',
        items: [
          { name: 'Kaşarlı & Sucuklu Bazlama Tost', price: '110 TL', description: 'Özel domates sosu ve patates kızartması ile.' },
          { name: 'Üç Peynirli Jumbo Tost', price: '100 TL', description: 'Taze kaşar, beyaz peynir ve cheddar.' },
          { name: 'Crispy Tavuk Sepeti', price: '170 TL', description: 'Baharatlı patates kızartması veözel soslar ile.' },
          { name: 'Daniel Special Burger', price: '220 TL', description: '180gr dana köfte, cheddar, karamelize soğan ve patates.' }
        ]
      },
      {
        title: 'Tatlılar',
        items: [
          { name: 'Frambuazlı Pasta', price: '140 TL', description: 'Günlük taze pasta dilimi.' },
          { name: 'Waffle (Zengin Süslemeli)', price: '160 TL', description: 'Mevsim meyveleri, fındık parçacıkları ve çikolata sos.' }
        ]
      }
    ]
  }
};