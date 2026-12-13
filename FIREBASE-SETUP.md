# Ücretsiz Firebase kurulumu
1. https://console.firebase.google.com/ — proje oluştur, Spark planında kal, Analytics isteğe bağlı.
2. Web uygulaması ekle (</>), firebaseConfig nesnesini game-engine/firebase-config.js dosyasında null yerine koy.
3. Authentication > Sign-in method > Google > Enable. Settings > Authorized domains > mbicerist-dev.github.io ekle.
4. Firestore Database oluştur (production mode). Rules sekmesinde bu repodaki firestore.rules içeriğini yayınla.
5. İki ayrı test hesabıyla giriş, skor kaydı, sıralama ve yetkisiz yazma testi yap.
Sıralamada e-posta ve ad gösterilmez; oturum açan kullanıcılar skorları ve belge kimliklerini okuyabilir. Öğrenci kullanımı öncesinde okul izinleri, veli bilgilendirmesi ve veri saklama/silme politikasını belirle. Google girişi tek başına okul üyeliğini doğrulamaz. Tarayıcı tarafından bildirilen skor değiştirilebilir, kurallar yalnızca sahiplik ve puan aralığını denetler. Resmi not veya ödüllü yarışma için güvenilir sunucu doğrulaması gerekir. Spark kotalarını aşmamak için izleme yap; Blaze planına geçme.
