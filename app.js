/* بحث السور + إيقاف بقية المشغلات عند التشغيل */
(function () {
  var input = document.getElementById('surah-search');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.row'));
  var empty = document.getElementById('search-empty');
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function toArabicDigits(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }

  function normalize(value) {
    return String(value)
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[ًٌٍَُِّْـ]/g, '')
      .replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); })
      .replace(/\s+/g, ' ')
      .trim();
  }

  function filter() {
    var q = normalize(input.value);
    var shown = 0;
    rows.forEach(function (row) {
      var hit = !q || normalize(row.getAttribute('data-name')).indexOf(q) !== -1 || row.getAttribute('data-n') === q;
      row.classList.toggle('is-hidden', !hit);
      if (hit) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  if (input) {
    input.addEventListener('input', filter);
    input.addEventListener('search', filter);
  }

  // مشغل واحد في كل مرة
  var audios = Array.prototype.slice.call(document.querySelectorAll('audio'));
  audios.forEach(function (audio) {
    audio.addEventListener('play', function () {
      audios.forEach(function (other) {
        if (other !== audio && !other.paused) other.pause();
      });
    });
  });

  // أرقام السور بالعربية في العناوين الجانبية إن لزم
  document.querySelectorAll('[data-num]').forEach(function (el) {
    el.textContent = toArabicDigits(el.getAttribute('data-num'));
  });
})();
