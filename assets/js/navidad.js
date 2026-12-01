(() => {
  const preferenceKey = 'intranet.christmas.enabled';
  const preview = new URLSearchParams(location.search).get('christmas');
  const readPreference = () => {
    try { return localStorage.getItem(preferenceKey) !== 'off'; }
    catch { return true; }
  };
  let enabled = preview === 'on' || (preview !== 'off' && readPreference());
  const login = document.querySelector('.archive-shell');
  const host = login || document.querySelector('.hero');
  const content = host?.querySelector(login ? '.archive-manifesto' : '.hero-content');
  const title = content?.querySelector('h1');
  const description = content?.querySelector('p');
  const originalTitle = title?.innerHTML;
  const originalDescription = description?.textContent;
  const ornaments = `<div class="season-art" aria-hidden="true"><svg viewBox="0 0 680 720" fill="none"><defs><radialGradient id="gold" cx=".3" cy=".25" r=".8"><stop stop-color="#fff2bd"/><stop offset=".3" stop-color="#e9c171"/><stop offset=".7" stop-color="#a47125"/><stop offset="1" stop-color="#684514"/></radialGradient><radialGradient id="blue" cx=".3" cy=".2" r=".8"><stop stop-color="#418599"/><stop offset=".5" stop-color="#124958"/><stop offset="1" stop-color="#052b38"/></radialGradient><filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5"/></filter><linearGradient id="leaf"><stop stop-color="#0d443d"/><stop offset=".5" stop-color="#43745a"/><stop offset="1" stop-color="#123e35"/></linearGradient><g id="leafsprig"><path d="M0 0Q55 75 82 205" stroke="#ae985d" stroke-width="2"/><path d="M20 37Q-65 12-28 84Q-9 106 39 83Q22 77 20 37ZM38 78Q100 9 115 68Q118 108 54 119Q58 99 38 78ZM52 116Q-32 83-12 151Q3 181 68 162Q58 143 52 116ZM67 156Q133 98 139 155Q142 188 79 194Q78 173 67 156Z" fill="url(#leaf)" stroke="#a6b97a" stroke-opacity=".18"/></g></defs><use href="#leafsprig" transform="translate(520 -75) rotate(48) scale(1.9)"/><use href="#leafsprig" transform="translate(700 100) rotate(105) scale(1.35)"/><use href="#leafsprig" transform="translate(380 -130) rotate(24) scale(1.2)"/><path d="M110 0Q255 185 450 115T710 180" stroke="#a28c4f" stroke-width="1.5"/><g fill="#ffdf94" filter="url(#glow)" opacity=".8"><circle cx="175" cy="59" r="10"/><circle cx="252" cy="103" r="10"/><circle cx="335" cy="125" r="10"/><circle cx="422" cy="122" r="10"/><circle cx="516" cy="106" r="10"/><circle cx="610" cy="123" r="10"/></g><g fill="#ffe8b0"><circle cx="175" cy="59" r="3.5"/><circle cx="252" cy="103" r="3.5"/><circle cx="335" cy="125" r="3.5"/><circle cx="422" cy="122" r="3.5"/><circle cx="516" cy="106" r="3.5"/><circle cx="610" cy="123" r="3.5"/></g><path d="M505 108V246M613 130V355M402 126V193" stroke="#e4c380" stroke-width="1"/><rect x="495" y="243" width="20" height="12" rx="3" fill="#c9a458"/><circle cx="505" cy="294" r="43" fill="url(#gold)"/><ellipse cx="493" cy="276" rx="9" ry="15" fill="#fff5d2" opacity=".3" transform="rotate(30 493 276)"/><path d="M467 294Q505 321 544 294M470 280Q505 307 541 280" stroke="#fff0bc" stroke-opacity=".35"/><rect x="604" y="350" width="18" height="11" rx="3" fill="#d8b66a"/><circle cx="613" cy="393" r="38" fill="url(#blue)"/><path d="M613 367V419M587 393H639M595 375L631 411M595 411L631 375" stroke="#c9ae67" stroke-width="1" opacity=".7"/><path d="M402 192l6 16 18 1-14 11 4 18-14-10-15 10 5-18-15-11 19-1Z" fill="#edce87"/><g fill="#f8df9e"><path d="M570 480l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><path d="M442 370l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><circle cx="649" cy="530" r="2"/><circle cx="535" cy="555" r="1.5"/></g><use href="#leafsprig" transform="translate(720 725) rotate(143) scale(1.2)"/></svg></div>`;
  if (host) host.insertAdjacentHTML('beforeend', ornaments);

  function ornament(variant) {
    const decoration = document.createElement('span');
    decoration.className = `season-piece season-piece--${variant}`;
    decoration.setAttribute('aria-hidden', 'true');
    decoration.innerHTML = `<svg viewBox="0 0 180 200" fill="none" focusable="false">
      <path d="M177 14Q124 28 37 96" stroke="#52664a" stroke-width="3"/>
      <g fill="#315e49"><path d="M151 29Q109-7 96 14Q99 39 151 29Z"/><path d="M131 40Q170 37 170 74Q140 78 131 40Z"/><path d="M107 57Q62 20 54 45Q63 70 107 57Z"/><path d="M82 75Q119 73 116 108Q89 112 82 75Z"/><path d="M58 91Q15 58 12 84Q21 105 58 91Z"/></g>
      <g fill="#57806a"><path d="M151 29Q126 21 108 18Q125 32 151 29Z"/><path d="M107 57Q83 46 64 47Q83 61 107 57Z"/></g>
      <path d="M132 48V119" stroke="#a88c53" stroke-width="1.2"/>
      <path d="M126 115h12v9h-12z" fill="#9a7b42"/>
      <circle cx="132" cy="147" r="25" fill="#b49252"/>
      <path d="M112 132a25 25 0 0 1 37 29 25 25 0 0 1-37-29Z" fill="#caaa68"/>
      <ellipse cx="122" cy="137" rx="6" ry="9" fill="#f3dfac" opacity=".7" transform="rotate(28 122 137)"/>
      <path d="M113 151q20 14 39-1" stroke="#e1c389" stroke-width="1.5"/>
      <path d="M105 52q-12-16-20-6 2 13 20 6Zm0 0q17-13 19-1-5 10-19 1Z" fill="#7b3541"/>
      <path d="m104 51-8 23 12-5 6 6-7-24" fill="#8d414a"/>
    </svg>`;
    return decoration;
  }
  const placements = [
    ['.lead-story', 'hanging'],
    ['.quick-section', 'buried'],
    ['.jobs-section', 'buried'],
    ['.site-footer', 'buried'],
    ['.profile-identity', 'tucked'],
  ];
  placements.forEach(([selector, variant]) => {
    document.querySelectorAll(selector).forEach(surface => {
      surface.classList.add('season-surface');
      surface.append(ornament(variant));
    });
  });
  const seasonalDetail = `<svg class="season-detail" aria-hidden="true" viewBox="0 0 240 140" fill="none"><path d="M228 14Q157 25 58 99" stroke="#b39758" stroke-width="1.5"/><g fill="#356556"><path d="M200 25Q160-8 145 7Q145 30 200 25Z"/><path d="M182 36Q213 40 214 72Q185 74 182 36Z"/><path d="M155 51Q110 20 104 39Q113 63 155 51Z"/><path d="M134 64Q163 68 160 98Q133 98 134 64Z"/><path d="M107 80Q64 51 60 71Q66 90 107 80Z"/><path d="M83 93Q106 104 98 126Q76 121 83 93Z"/></g><path d="M181 38V83" stroke="#b39758"/><circle cx="181" cy="99" r="16" fill="#c9a456"/><path d="M169 96Q180 108 194 97" stroke="#f6de9e"/><path d="M141 12l3 7 8 2-6 5 1 8-6-4-7 4 2-8-6-5 8-2Z" fill="#c9a456"/><g fill="#e7c16f"><circle cx="221" cy="16" r="2.5"/><circle cx="164" cy="43" r="2.5"/><circle cx="120" cy="71" r="2.5"/><circle cx="66" cy="95" r="2.5"/></g></svg>`;
  document.querySelectorAll('.quick-section,.news-section,.jobs-section,.site-footer,.archive-access')
    .forEach(section => section.insertAdjacentHTML('beforeend', seasonalDetail));
  if (!host) {
    document.body.classList.add('season-interior');
    const main = document.querySelector('main');
    if (main) {
      const ribbon = document.createElement('div');
      ribbon.className = 'season-ribbon';
      ribbon.setAttribute('aria-hidden', 'true');
      ribbon.innerHTML = '<span class="season-thread"></span>' + seasonalDetail;
      main.prepend(ribbon);
    }
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hats = new Set();
  const snowEffects = new Set();
  const snowHosts = new WeakSet();
  const primarySelector = '.ui-action--primary,.primary-cta,.submit-button,button[type="submit"],input[type="submit"],form button:not([type])';
  let snowReady;
  function getSnowRenderer() {
    if (!snowReady) {
      snowReady = import('./seasonal-snow.js?v=9').then(({ createSeasonalSnow }) => {
        const effect = createSeasonalSnow(() => enabled && !reducedMotion.matches && !document.hidden);
        snowEffects.add(effect);
        return effect;
      }).catch(error => { snowReady = undefined; throw error; });
    }
    return snowReady;
  }
  const snowUnavailable = error => console.warn('No se pudo cargar la ambientación de nieve.', error);
  function prepareSnow(hub) {
    if (!enabled || snowHosts.has(hub)) return;
    snowHosts.add(hub);
    getSnowRenderer().then(effect => {
      hub.addEventListener('platformhubmotion', effect.trail);
      hub.addEventListener('platformhubsnowburst', effect.burst);
    }).catch(error => { snowHosts.delete(hub); snowUnavailable(error); });
  }
  let buttonContacts = new WeakMap();
  const buttonAnimations = new Set();
  function stopButtonMotion() {
    buttonAnimations.forEach(animation => animation.cancel());
    buttonAnimations.clear();
    buttonContacts = new WeakMap();
  }
  function trackButtonAnimation(animation) {
    buttonAnimations.add(animation);
    const done = () => buttonAnimations.delete(animation);
    animation.addEventListener('finish', done, {once: true});
    animation.addEventListener('cancel', done, {once: true});
  }
  function buttonCap(button) {
    if (button.matches('input')) return null;
    button.classList.add('season-button-bearing');
    let cap = button.querySelector('.season-button-snow');
    if (cap) return cap;
    if (getComputedStyle(button).position === 'static') button.classList.add('season-button-relative');
    cap = document.createElement('span');
    cap.className = 'season-button-snow';
    cap.setAttribute('aria-hidden', 'true');
    cap.setAttribute('data-christmas-decoration', '');
    cap.innerHTML = `<svg viewBox="0 0 240 20" preserveAspectRatio="none" focusable="false" fill="none">
      <path d="M8 16C10 13 13 14 14 11C14 7 19 6 22 9C25 3 33 4 35 8C39 5 44 9 44 12C47 11 50 14 53 16C45 18 38 16 31 17C23 16 16 19 8 16ZM78 16C82 13 84 14 85 10C86 7 90 6 93 8C95 1 104 1 107 5C112 2 118 5 119 9C125 6 130 10 130 13C133 12 137 14 139 16C127 19 116 16 107 17C96 16 87 19 78 16ZM169 16C173 13 176 15 177 11C178 8 182 7 185 9C188 3 195 4 198 7C202 4 207 8 209 10C214 7 220 10 220 13C226 11 230 13 233 16C224 19 214 16 205 18C193 16 182 19 169 16Z" fill="#fffefa"/>
      <path d="M12 16Q24 18 32 16Q43 18 50 16M83 16Q95 18 107 16Q122 18 135 16M174 16Q189 18 202 17Q218 18 229 16" stroke="#dce9ef" stroke-width="1" stroke-linecap="round" opacity=".8"/>
    </svg>`;
    button.append(cap);
    return cap;
  }
  function buttonSnow(event) {
    if (!enabled || reducedMotion.matches || document.hidden) return;
    if (event.type === 'pointerdown' && (event.button !== 0 || event.isPrimary === false)) return;
    if (event.type === 'pointerover' && event.pointerType === 'touch') return;
    if (event.type === 'keydown' && (!['Enter', ' '].includes(event.key) || event.repeat)) return;
    const button = event.target.closest?.(primarySelector);
    if (!button || !button.matches('button,a,input,[role="button"]') || button.matches(':disabled') || button.closest('[aria-disabled="true"],[inert]')) return;
    if (event.type === 'pointerover' && event.relatedTarget && button.contains(event.relatedTarget)) return;
    const now = performance.now();
    if (now - (buttonContacts.get(button) ?? -Infinity) < 1200) return;
    buttonContacts.set(button, now);
    const cap = buttonCap(button);
    const rect = button.getBoundingClientRect();
    trackButtonAnimation(button.animate([
      {translate:'0px 0px',rotate:'0deg'},
      {translate:'-1.2px .3px',rotate:'-.65deg',offset:.2},
      {translate:'1.1px -.2px',rotate:'.55deg',offset:.42},
      {translate:'-.45px 0px',rotate:'-.2deg',offset:.7},
      {translate:'0px 0px',rotate:'0deg'}
    ], {duration:260,easing:'ease-out'}));
    if (cap) trackButtonAnimation(cap.animate([
      {opacity:1,offset:0},{opacity:0,offset:.07},{opacity:0,offset:.65},{opacity:1,offset:1}
    ], {duration:1300,easing:'ease-out'}));
    getSnowRenderer().then(effect => effect.buttonShed({x:rect.x,y:rect.y,width:rect.width,height:rect.height})).catch(snowUnavailable);
  }
  document.addEventListener('pointerover', buttonSnow, {capture: true, passive: true});
  document.addEventListener('pointerdown', buttonSnow, {capture: true, passive: true});
  document.addEventListener('keydown', buttonSnow, {capture: true, passive: true});
  const decorationSelector = '.season-art,.season-detail,.season-piece,.season-ribbon,.season-label,.season-signature,.season-hat-anchor,.season-snow,.season-button-snow';
  function syncDecorations() {
    document.querySelectorAll(decorationSelector).forEach(decoration => {
      decoration.setAttribute('data-christmas-decoration', '');
      decoration.toggleAttribute('hidden', !enabled);
    });
  }
  function attachHat(hub) {
    prepareSnow(hub);
    const mark = hub.querySelector('.platform-hub__mark');
    if (!mark || mark.querySelector('.season-hat-anchor')) return;
    const anchor = document.createElement('span');
    anchor.className = 'season-hat-anchor';
    anchor.setAttribute('aria-hidden', 'true');
    anchor.innerHTML = `<span class="season-hat">
      <svg viewBox="0 0 100 90" fill="none" focusable="false">
        <defs>
          <linearGradient id="season-hat-red" x1="27" y1="25" x2="82" y2="65" gradientUnits="userSpaceOnUse"><stop stop-color="#f45c51"/><stop offset=".48" stop-color="#ce303c"/><stop offset="1" stop-color="#831b2b"/></linearGradient>
          <linearGradient id="season-hat-fur" x1="24" y1="57" x2="67" y2="80" gradientUnits="userSpaceOnUse"><stop stop-color="#fffef8"/><stop offset=".5" stop-color="#f1eadd"/><stop offset="1" stop-color="#bdb1a0"/></linearGradient>
        </defs>
        <ellipse cx="49" cy="74" rx="29" ry="5" fill="#39200e" opacity=".28"/>
        <path class="season-hat__cloth" fill="url(#season-hat-red)"/>
        <path class="season-hat__highlight" fill="#ffb29a" opacity=".22"/>
        <path class="season-hat__fold" stroke="#8e1e2c" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
        <g class="season-hat__pom">
          <path d="M76 38Q79 33 84 35Q90 33 93 39Q99 42 96 48Q97 54 90 55Q84 60 79 55Q72 54 74 47Q70 42 76 38Z" fill="url(#season-hat-fur)"/>
          <circle cx="83" cy="41" r="5" fill="#fffdf7" opacity=".8"/>
        </g>
        <g class="season-hat__brim">
          <path d="M18 62Q49 70 80 62L79 72Q49 85 19 72Z" fill="url(#season-hat-fur)"/>
          <path d="M21 65Q49 73 77 65" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
          <path d="M22 73Q49 81 76 73" stroke="#b8a996" stroke-width="1.3" opacity=".7"/>
        </g>
      </svg>
    </span>`;
    const rear = document.createElement('span');
    rear.className = 'season-hat-anchor season-hat-anchor--back';
    rear.setAttribute('aria-hidden', 'true');
    rear.innerHTML = `<span class="season-hat"><svg viewBox="0 0 100 90" fill="none" focusable="false">
      <ellipse cx="49" cy="64" rx="31" ry="10" fill="#ebe1d2"/>
      <ellipse cx="49" cy="64" rx="25" ry="6" fill="#60202a"/>
      <path d="M21 61Q49 50 77 61" stroke="#fff9ef" stroke-width="3" stroke-linecap="round"/>
    </svg></span>`;
    mark.prepend(rear);
    mark.append(anchor);
    const cloth = anchor.querySelector('.season-hat__cloth');
    const highlight = anchor.querySelector('.season-hat__highlight');
    const fold = anchor.querySelector('.season-hat__fold');
    const pom = anchor.querySelector('.season-hat__pom');
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    let bend = 0;
    let bendVelocity = 0;
    let target = 0;
    let pomAngle = 0;
    let pomVelocity = 0;
    let frame = 0;
    let previous = 0;
    let lastMotion;
    // Only the upper cloth deforms; the sewn edge stays fixed inside the brim.
    const draw = () => {
      const x = bend * .65;
      cloth.setAttribute('d', `M21 65C${27+x*.15} 41 ${44+x*.7} 7 ${65+x} 12C${82+x} 16 ${88+x} 31 ${87+x} 43L${77+x} 46C${73+x} 28 ${65+x*.7} 28 ${63+x*.5} 33C${61+x*.3} 40 68 49 77 65Z`);
      highlight.setAttribute('d', `M28 57C${34+x*.2} 39 ${44+x*.65} 20 ${58+x*.85} 16C${47+x*.5} 35 44 47 43 62Z`);
      fold.setAttribute('d', `M${63+x*.5} 32Q${53+x*.3} 47 66 65`);
      pom.setAttribute('transform', `translate(${x.toFixed(3)} 0) rotate(${pomAngle.toFixed(3)} 82 38)`);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      bend = bendVelocity = target = pomAngle = pomVelocity = 0;
      lastMotion = undefined;
      draw();
    };
    const step = now => {
      if (!enabled || reducedMotion.matches || document.hidden) { stop(); return; }
      const dt = Math.min(.025, Math.max(.001, (now - previous) / 1000));
      previous = now;
      bendVelocity += ((target - bend) * 185 - bendVelocity * 20) * dt;
      bend = clamp(bend + bendVelocity * dt, -11, 11);
      pomVelocity += ((bend * 1.3 - pomAngle) * 100 - pomVelocity * 12) * dt;
      pomAngle = clamp(pomAngle + pomVelocity * dt, -16, 16);
      target *= Math.exp(-dt * 7);
      draw();
      if (Math.abs(bend) < .015 && Math.abs(bendVelocity) < .08 && Math.abs(target) < .015 && Math.abs(pomAngle) < .03 && Math.abs(pomVelocity) < .1) { stop(); return; }
      frame = requestAnimationFrame(step);
    };
    hub.addEventListener('platformhubmotion', event => {
      if (!enabled || reducedMotion.matches || document.hidden) return;
      const motion = event.detail;
      const dt = lastMotion ? Math.max(.008, (motion.time - lastMotion.time) / 1000) : 0;
      const ax = dt ? clamp((motion.vx - lastMotion.vx) / dt, -12000, 12000) : 0;
      const ay = dt ? clamp((motion.vy - lastMotion.vy) / dt, -12000, 12000) : 0;
      target = clamp(-motion.vx * .004 + motion.vy * .0015 - ax * .00035 + ay * .00012, -10, 10);
      lastMotion = motion;
      if (!frame && Math.abs(target) > .015) {
        previous = performance.now();
        frame = requestAnimationFrame(step);
      }
    });
    draw();
    hats.add({ stop });
    syncDecorations();
  }
  document.querySelectorAll('[data-platform-hub]').forEach(attachHat);
  document.addEventListener('platformhubready', event => attachHat(event.detail.hub));
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { hats.forEach(hat => hat.stop()); snowEffects.forEach(effect => effect.stop()); stopButtonMotion(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hats.forEach(hat => hat.stop()); snowEffects.forEach(effect => effect.stop()); stopButtonMotion(); } });
  window.addEventListener('pagehide', () => { snowEffects.forEach(effect => effect.stop()); stopButtonMotion(); });

  const toggle = document.querySelector('[data-christmas-preference]');
  const feedback = document.querySelector('[data-christmas-status]');
  function render() {
    document.body.classList.toggle('season-on', enabled);
    document.body.classList.toggle('season-off', !enabled);
    syncDecorations();
    if (!enabled) { hats.forEach(hat => hat.stop()); snowEffects.forEach(effect => effect.stop()); stopButtonMotion(); }
    document.dispatchEvent(new CustomEvent('christmaschange', { detail: { enabled } }));
    if (enabled && !reducedMotion.matches) {
      document.querySelectorAll('[data-platform-hub]').forEach(prepareSnow);
      document.querySelectorAll(primarySelector).forEach(button => {
        if (button.matches('button,a,[role="button"]') && !button.matches(':disabled')) buttonCap(button);
      });
      if (document.querySelector(primarySelector)) getSnowRenderer().catch(snowUnavailable);
    }
    if (title && description) {
      title.innerHTML = enabled
        ? (login ? 'Celebramos lo que<br>construimos juntos.' : 'La Navidad<br>crece aquí.')
        : originalTitle;
      description.textContent = enabled
        ? (login ? 'Gracias por ser parte de Banasan. Que esta temporada nos encuentre más unidos.' : 'Celebramos nuestra gente y todo lo que construimos juntos. Tus herramientas de siempre, aquí.')
        : originalDescription;
    }
    if (toggle) toggle.checked = enabled;
  }
  toggle?.addEventListener('change', () => {
    enabled = toggle.checked;
    render();
    try {
      localStorage.setItem(preferenceKey, enabled ? 'on' : 'off');
      const url = new URL(location.href);
      url.searchParams.delete('christmas');
      history.replaceState(history.state, '', url);
      feedback.textContent = enabled ? 'Ambientación navideña activada.' : 'Ambientación navideña desactivada.';
    } catch {
      feedback.textContent = 'El cambio se aplicó a esta vista. No fue posible guardar la preferencia en este navegador.';
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) {
      enabled = readPreference();
      render();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { enabled = readPreference(); render(); }
  });
  render();
})();
