/* عدّاد الزيارات — خدمة عدّ مجانية بلا حساب: abacus.jasoncameron.dev */
(function () {
  var API = 'https://abacus.jasoncameron.dev';
  var NS = 'mohamed5566775.github.io';
  var KEY = 'visits';
  var box = document.getElementById('visits');
  var out = document.getElementById('visits-count');
  if (!box || !out || !window.fetch) return;

  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arabic(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }

  // زيارة واحدة لكل جلسة تصفح، حتى لا يزيد العدد مع كل تحديث للصفحة
  var counted = false;
  try {
    counted = sessionStorage.getItem('aziza-visit') === '1';
    sessionStorage.setItem('aziza-visit', '1');
  } catch (e) {}

  fetch(API + (counted ? '/get/' : '/hit/') + NS + '/' + KEY, { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || typeof data.value !== 'number') return;
      out.textContent = arabic(data.value);
      box.hidden = false;
    })
    .catch(function () {});
})();
