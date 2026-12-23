/* Consentimiento para recibir correos: línea bajo el email de la ficha.
   Sin aceptar → rojo y clicable; abre un pop-up para confirmarlo; después sale en verde con la fecha. */
(function () {
  var K = 'ficha-cons';
  var q = new URLSearchParams(location.search);
  if (q.get('cons') === 'no') sessionStorage.removeItem(K);
  if (q.get('cons') === 'si') sessionStorage.setItem(K, '1');
  var st = document.createElement('style');
  st.textContent = '.cc-l{display:block;margin-top:2px;font-size:12px;line-height:1.35}' +
    '.cc-no{color:var(--rojo);font-weight:600;background:none;border:0;padding:0;font-family:inherit;cursor:pointer;text-align:left}' +
    '.cc-no u{text-underline-offset:2px}.cc-no:hover{color:#7d2a20}' +
    '.cc-si{color:var(--verde-tinta)}.cc-ch{display:flex;gap:10px;align-items:flex-start;background:var(--papel2);border-radius:14px;padding:12px 14px;font-size:14.5px;line-height:1.5;cursor:pointer;margin:0}' +
    '.cc-ch input{margin-top:3px;width:18px;height:18px;accent-color:var(--cobalto);flex:none}';
  document.head.appendChild(st);
  function hoy() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  var dato = null;
  document.querySelectorAll('.dato').forEach(function (d) { var s = d.querySelector('small'); if (s && s.textContent.trim() === 'Email') dato = d; });
  if (!dato) return;
  var lin = document.createElement('span'); lin.className = 'cc-l'; dato.querySelector('div').appendChild(lin);
  function pinta() {
    var f = sessionStorage.getItem(K);
    if (f) { lin.innerHTML = '<span class="cc-si">✓ Acepta los correos de su test · ' + (f === '1' ? hoy() : f) + '</span>'; }
    else { lin.innerHTML = '<button type="button" class="cc-no" id="ccAbre">No ha aceptado los correos de su test · <u>Confirmar consentimiento</u></button>'; document.getElementById('ccAbre').onclick = abre; }
  }
  var velo = document.createElement('div'); velo.className = 'velo'; velo.hidden = true;
  var m = document.createElement('div'); m.className = 'modal sm'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<div class="m-cab"><span class="ico ve">✉</span><div><h2>Consentimiento para recibir correos</h2><p>El usuario recibirá correos de BIOTASMART sobre su test: el formulario, la etiqueta, el aviso de que su muestra está en el laboratorio y el informe con su profesional.</p></div><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>' +
    '<div class="m-cuerpo"><label class="cc-ch"><input type="checkbox" id="ccCk"><span>Confirmo que el usuario me ha dado su consentimiento para recibir estos correos. Se guardará con mi nombre y la hora.</span></label></div>' +
    '<div class="m-pie"><span class="res"></span><div class="bots"><button type="button" class="btn borde" id="ccNo">Cancelar</button><button type="button" class="btn negro" id="ccSi" disabled>Confirmar consentimiento</button></div></div>';
  document.body.appendChild(velo); document.body.appendChild(m);
  function abre() { m.querySelector('#ccCk').checked = false; m.querySelector('#ccSi').disabled = true; velo.hidden = false; m.hidden = false; }
  function cierra() { velo.hidden = true; m.hidden = true; }
  m.querySelector('#ccCk').onchange = function () { m.querySelector('#ccSi').disabled = !this.checked; };
  m.querySelector('#ccNo').onclick = cierra; m.querySelector('.cerrar').onclick = cierra; velo.onclick = cierra;
  m.querySelector('#ccSi').onclick = function () { sessionStorage.setItem(K, hoy()); cierra(); pinta(); };
  pinta();
})();
