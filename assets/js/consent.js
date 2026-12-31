// Cookie consent banner. Consent defaults to "denied" in the page <head>;
// it is granted only when the visitor clicks "Accept".
(function () {
  var KEY = 'df_cookie_consent';
  var TEXTS = {
    en: ['We use technical storage and, only if you accept, Google Ads cookies to measure our ads.', 'Accept', 'Reject', 'Cookie Policy'],
    it: ['Usiamo memorizzazioni tecniche e, solo se accetti, i cookie di Google Ads per misurare la nostra pubblicità.', 'Accetta', 'Rifiuta', 'Cookie Policy'],
    es: ['Usamos almacenamiento técnico y, solo si aceptas, cookies de Google Ads para medir nuestros anuncios.', 'Aceptar', 'Rechazar', 'Política de cookies'],
    pt: ['Usamos armazenamento técnico e, só se aceitar, cookies do Google Ads para medir os nossos anúncios.', 'Aceitar', 'Rejeitar', 'Política de cookies'],
    pl: ['Używamy technicznej pamięci przeglądarki i, tylko za Twoją zgodą, plików cookie Google Ads do pomiaru reklam.', 'Akceptuję', 'Odrzucam', 'Polityka cookies'],
    bg: ['Използваме техническо съхранение и само ако приемете, бисквитки на Google Ads за измерване на рекламите ни.', 'Приемам', 'Отхвърлям', 'Политика за бисквитки'],
    cs: ['Používáme technické úložiště a jen s vaším souhlasem soubory cookie Google Ads k měření naší reklamy.', 'Přijmout', 'Odmítnout', 'Zásady cookies'],
    sk: ['Používame technické úložisko a len s vaším súhlasom súbory cookie Google Ads na meranie našej reklamy.', 'Prijať', 'Odmietnuť', 'Zásady cookies'],
    ro: ['Folosim stocare tehnică și, numai dacă acceptați, cookie-uri Google Ads pentru măsurarea reclamelor.', 'Accept', 'Refuz', 'Politica de cookie-uri'],
    sl: ['Uporabljamo tehnično shranjevanje in le z vašim soglasjem piškotke Google Ads za merjenje oglasov.', 'Sprejmem', 'Zavrnem', 'Pravilnik o piškotkih'],
    hu: ['Technikai tárolást használunk, és csak az Ön hozzájárulásával Google Ads sütiket a hirdetéseink méréséhez.', 'Elfogadom', 'Elutasítom', 'Süti szabályzat'],
    lt: ['Naudojame techninę saugyklą ir, tik jums sutikus, „Google Ads“ slapukus reklamai matuoti.', 'Sutinku', 'Nesutinku', 'Slapukų politika'],
    hr: ['Koristimo tehničku pohranu i, samo uz vašu privolu, kolačiće Google Adsa za mjerenje oglasa.', 'Prihvaćam', 'Odbijam', 'Pravila o kolačićima'],
    el: ['Χρησιμοποιούμε τεχνική αποθήκευση και, μόνο αν αποδεχτείτε, cookies του Google Ads για τη μέτρηση των διαφημίσεών μας.', 'Αποδοχή', 'Απόρριψη', 'Πολιτική cookies']
  };
  var DIRS = { cs: 'cz', sl: 'si', el: 'gr' };

  function init() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'granted' || saved === 'denied') return;

    var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    if (!TEXTS[lang]) lang = 'en';
    var t = TEXTS[lang];

    var banner = document.createElement('div');
    banner.id = 'df-cookie-banner';
    banner.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#0f172a;color:#fff;padding:1rem;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;font-size:0.875rem;line-height:1.4;box-shadow:0 -4px 12px rgba(0,0,0,0.2)';

    var text = document.createElement('span');
    text.textContent = t[0];
    var link = document.createElement('a');
    link.href = '/' + (DIRS[lang] || lang) + '/cookie-policy.html';
    link.textContent = t[3];
    link.style.cssText = 'color:#86efac;text-decoration:underline';
    banner.appendChild(text);
    banner.appendChild(link);

    [['granted', t[1]], ['denied', t[2]]].forEach(function (choice) {
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice[1];
      button.style.cssText = 'width:auto;margin:0;background:#fff;color:#0f172a;border:none;padding:0.5rem 1.25rem;border-radius:0.375rem;cursor:pointer;font-weight:700';
      button.addEventListener('click', function () {
        try { localStorage.setItem(KEY, choice[0]); } catch (e) {}
        if (choice[0] === 'granted' && window.gtag) {
          window.gtag('consent', 'update', {
            ad_storage: 'granted', ad_user_data: 'granted',
            ad_personalization: 'granted', analytics_storage: 'granted'
          });
        }
        banner.remove();
      });
      banner.appendChild(button);
    });

    document.body.appendChild(banner);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
