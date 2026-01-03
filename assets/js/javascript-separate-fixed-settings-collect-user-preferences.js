/*

Sabit Ayarları Ayır, Kullanıcı Tercihlerini Topla (Object + Rest)

Aşağıda bir uygulamanın yapılandırma bilgileri bulunmaktadır.

let config = {
  appName: "FrontendApp",
  version: "1.2.0",
  theme: "dark",
  language: "tr",
  autoSave: true
};

    appName ve version bilgilerini ayrı değişkenlere alınız

Geri kalan tüm ayarları:

    userPreferences adında tek bir object altında toplayınız

Sonuçları console'a yazdırınız.

*/

let config = {
  appName: "FrontendApp",
  version: "1.2.0",
  theme: "dark",
  language: "tr",
  autoSave: true
};

const {appName,version,...userPreferences} = config;
console.log(config);
console.log(userPreferences);