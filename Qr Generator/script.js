 var textEl = document.getElementById('text');
    var sizeEl = document.getElementById('size');
    var fgEl = document.getElementById('fg');
    var bgEl = document.getElementById('bg');
    var qrEl = document.getElementById('qr');
    var hintEl = document.getElementById('hint');
    var errEl = document.getElementById('error');

    function generate() {
      var value = textEl.value.trim();
      errEl.textContent = '';
      if (!value) {
        errEl.textContent = 'add link or URL first.';
        return;
      }
      if (typeof QRCode === 'undefined') {
        errEl.textContent = 'QR library are not loaded. please check your internet connection.';
        return;
      }
      var size = parseInt(sizeEl.value, 10);
      qrEl.innerHTML = '';
      qrEl.style.background = bgEl.value;
      new QRCode(qrEl, {
        text: value,
        width: size,
        height: size,
        colorDark: fgEl.value,
        colorLight: bgEl.value,
        correctLevel: QRCode.CorrectLevel.H
      });
      qrEl.hidden = false;
      hintEl.hidden = false;
    }

    function clearAll() {
      textEl.value = '';
      qrEl.innerHTML = '';
      qrEl.hidden = true;
      hintEl.hidden = true;
      errEl.textContent = '';
      textEl.focus();
    }

    document.getElementById('generate').addEventListener('click', generate);
    document.getElementById('clear').addEventListener('click', clearAll);
    textEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') generate();
    });