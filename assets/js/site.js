/* Farah Adam portfolio.
   The "API" in the hero is simulated in the browser: no request leaves the page.
   Everything a visitor types is written to the page with textContent, so it can never run as markup. */
(function () {
  'use strict';

  var BASE = '/api/v1/researchers/farah-adam';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ data */
  var routes = {};

  routes[BASE] = {
    name: 'Farah Adam',
    role: 'Penetration tester and security researcher',
    focus: ['web application security', 'API security', 'IDOR and BOLA'],
    location: 'Jalandhar, India',
    open_to: 'roles in the GCC',
    proof: {
      client_assessment_findings: 35,
      tryhackme_rank: 'top 3% worldwide, #1 in Sudan',
      cyber_arena_2026: '6th place',
      portswigger_labs: 'about 70',
      bug_bounty: ['HackerOne', 'YesWeHack']
    },
    more: '#experience'
  };

  routes[BASE + '/experience'] = {
    experience: [
      {
        when: '2026',
        title: 'Security Consultant, Web & API Penetration Testing',
        org: 'RiverCare, client engagement',
        result: '35 findings documented, then retested after remediation'
      },
      {
        when: 'Jun 2026 to Jul 2026',
        title: 'Network Security Intern, Web Application Security',
        org: 'Lovely Professional University',
        result: 'Tested three web applications and identified XSS'
      },
      {
        when: 'Jun 2024 to Jul 2024',
        title: 'Cybersecurity Intern, Vulnerability Assessment & Security Testing',
        org: 'Allsoft Solutions & Services',
        result: 'Nmap, Metasploit, Kali Linux, and SOC Tier 1 concepts'
      }
    ],
    more: '#experience'
  };

  routes[BASE + '/projects'] = {
    projects: [
      {
        name: 'IAM Sentinel',
        what: 'Audits an AWS IAM export for excessive permissions, risky trust, and privilege-escalation paths',
        stack: ['Python', 'FastAPI', 'AWS IAM', 'NetworkX', 'JavaScript'],
        repo: 'https://github.com/Farah-Adam/IAM-Sentinel'
      },
      {
        name: 'SOC Threat Investigation Platform',
        what: 'Log analysis, port scanning, packet inspection, and threat intelligence correlation into incident reports',
        stack: ['Python', 'Flask', 'SQLite'],
        repo: 'https://github.com/Farah-Adam/soc-threat-investigation-platform'
      },
      {
        name: 'HTTP Security Headers Hardener',
        what: 'Scans HTTP security headers, scores them, and explains each fix',
        stack: ['Python', 'Flask', 'Bootstrap', 'SQLite', 'OWASP'],
        repo: 'https://github.com/Farah-Adam/HTTP-Security-Header-Hardener'
      },
      {
        name: 'Secure File Sharing System',
        what: 'File sharing with signed URLs, encrypted links, and expiring access',
        stack: ['Laravel', 'PHP', 'MySQL']
      }
    ],
    code: 'https://github.com/Farah-Adam',
    more: '#projects'
  };

  routes[BASE + '/credentials'] = {
    certifications: [
      'Quick Heal Certified Secure Web Application Professional (QH-SWAP)',
      'Certified Associate Penetration Tester (CAPT), Hackviser'
    ],
    recognition: [
      'Cyber Arena 2026, 6th place',
      'TryHackMe, top 3% worldwide and #1 in Sudan'
    ],
    training: ['PortSwigger Web Security Academy', 'TryHackMe', 'Hack The Box'],
    education: 'MCA in Cybersecurity, Lovely Professional University (expected 2027)',
    more: '#credentials'
  };

  routes[BASE + '/contact'] = {
    email: 'mailto:farahdam446@gmail.com',
    linkedin: 'https://www.linkedin.com/in/farah-ad0m/',
    github: 'https://github.com/Farah-Adam',
    cv: 'assets/Farah-Adam_CV.pdf',
    languages: ['Arabic', 'English'],
    more: '#contact'
  };

  var routeList = Object.keys(routes);

  function reply(code, text, body, type) {
    return { code: code, text: text, body: body, type: type || 'application/json' };
  }

  /* ------------------------------------------------------------------ the simulated server */
  function respond(method, raw) {
    var path = String(raw || '').trim() || '/';
    if (path.charAt(0) !== '/') { path = '/' + path; }

    if (path.length > 200) {
      return reply(414, 'URI Too Long', { error: 'uri_too_long', detail: 'That path is longer than this API accepts.' });
    }

    var decoded = path.toLowerCase();
    try { decoded = decodeURIComponent(decoded); } catch (e) { /* keep the raw form */ }

    if (/\.\.[\/\\]|\.\.$|etc\/passwd|win\.ini/.test(decoded)) {
      return reply(400, 'Bad Request', {
        error: 'bad_request',
        detail: 'Path traversal sequence rejected. The path is resolved before it is used.'
      });
    }
    if (/[<>]|javascript:|\bon\w+\s*=/.test(decoded)) {
      return reply(400, 'Bad Request', {
        error: 'bad_request',
        detail: 'Markup is encoded on output, so it prints as text and never runs.',
        you_sent: path
      });
    }
    if (/['"`;]|--|\bunion\b[\s\S]*\bselect\b|\bor\b\s+\d+\s*=\s*\d+|\bdrop\s+table\b/.test(decoded)) {
      return reply(400, 'Bad Request', {
        error: 'bad_request',
        detail: 'Input is treated as data, never as part of a query.'
      });
    }

    var q = decoded.indexOf('?');
    var query = q >= 0 ? decoded.slice(q + 1) : '';
    var p = (q >= 0 ? decoded.slice(0, q) : decoded).replace(/\/+$/, '') || '/';

    if (p === '/robots.txt') {
      return reply(200, 'OK',
        'User-agent: *\nAllow: /\n\n# Nothing is hidden here.\n# Checking robots.txt first is a good habit, though.',
        'text/plain');
    }
    if (/^\/flag(\.txt)?$/.test(p)) {
      return reply(200, 'OK', {
        flag: 'FA{you_enumerate_like_a_tester}',
        detail: 'You looked where most visitors do not. Say hello.',
        email: 'mailto:farahdam446@gmail.com'
      });
    }
    if (/^\/(\.env|\.git(\/.*)?|\.htaccess|backup(\.zip|\.sql)?|config(\.php|\.json)?|phpinfo\.php|wp-admin(\/.*)?|wp-login\.php|id_rsa|server-status)$/.test(p)) {
      return reply(404, 'Not Found', {
        error: 'not_found',
        detail: 'Nothing sensitive is served from the web root. Good instinct to check.'
      });
    }
    if (/admin|root|internal|debug|superuser/.test(p) || /(^|&)(admin|role|is_admin|debug|access)=/.test(query)) {
      return reply(403, 'Forbidden', {
        error: 'forbidden',
        detail: 'Admin access needs an admin role. Asking for one in the URL does not grant it.'
      });
    }

    if (Object.prototype.hasOwnProperty.call(routes, p)) {
      if (method !== 'GET') {
        return reply(405, 'Method Not Allowed', {
          error: 'method_not_allowed',
          allow: ['GET'],
          detail: 'This API is read-only. A visitor cannot change or delete anything here.'
        });
      }
      return reply(200, 'OK', routes[p]);
    }

    if (p === '/api/v1/researchers') {
      return reply(403, 'Forbidden', {
        error: 'forbidden',
        detail: 'A visitor token cannot list every researcher.'
      });
    }

    var m = p.match(/^\/api\/v1\/researchers\/([^\/]+)(\/.*)?$/);
    if (m && m[1] !== 'farah-adam') {
      return reply(403, 'Forbidden', {
        error: 'forbidden',
        detail: 'Your token can read one record: farah-adam. Changing the ID does not change that.',
        why_it_matters: 'When this check is missing, anyone can read anyone’s data. That flaw is called IDOR, or BOLA, and it is the first thing I test for.'
      });
    }

    if (p === '/' || p === '/api' || p === '/api/v1') {
      if (method !== 'GET') {
        return reply(405, 'Method Not Allowed', { error: 'method_not_allowed', allow: ['GET'] });
      }
      return reply(200, 'OK', { service: 'farah-adam portfolio API (simulated)', routes: routeList });
    }

    return reply(404, 'Not Found', {
      error: 'not_found',
      detail: 'No such route. These exist:',
      routes: routeList
    });
  }

  /* ------------------------------------------------------------------ JSON printer (DOM only, no innerHTML) */
  function isLink(s) {
    return /^(#[a-z][a-z0-9-]*|https:\/\/|mailto:|assets\/)/.test(s);
  }

  function token(cls, text, href) {
    return { cls: cls, text: text, href: href || null };
  }

  function scalar(v) {
    if (typeof v === 'string') {
      if (isLink(v)) {
        var shown = v.indexOf('mailto:') === 0 ? v.slice(7) : v;
        return token('s', JSON.stringify(shown), v);
      }
      return token('s', JSON.stringify(v));
    }
    return token('n', String(v));
  }

  function isFlat(arr) {
    return arr.every(function (x) { return x === null || typeof x !== 'object'; }) &&
      JSON.stringify(arr).length <= 58;
  }

  /* returns an array of lines; each line is an array of tokens */
  function lines(value, indent, key, last) {
    var pad = new Array(indent + 1).join('  ');
    var head = [token('p', pad)];
    if (key !== null) { head.push(token('k', JSON.stringify(key)), token('p', ': ')); }
    var comma = last ? [] : [token('p', ',')];
    var out = [];
    var i, keys;

    if (Array.isArray(value)) {
      if (isFlat(value)) {
        var row = head.concat([token('p', '[')]);
        for (i = 0; i < value.length; i++) {
          row.push(scalar(value[i]));
          if (i < value.length - 1) { row.push(token('p', ', ')); }
        }
        row.push(token('p', ']'));
        return [row.concat(comma)];
      }
      out.push(head.concat([token('p', '[')]));
      for (i = 0; i < value.length; i++) {
        out = out.concat(lines(value[i], indent + 1, null, i === value.length - 1));
      }
      out.push([token('p', pad + ']')].concat(comma));
      return out;
    }

    if (value !== null && typeof value === 'object') {
      keys = Object.keys(value);
      out.push(head.concat([token('p', '{')]));
      for (i = 0; i < keys.length; i++) {
        out = out.concat(lines(value[keys[i]], indent + 1, keys[i], i === keys.length - 1));
      }
      out.push([token('p', pad + '}')].concat(comma));
      return out;
    }

    return [head.concat([scalar(value)]).concat(comma)];
  }

  function paint(target, body, animate) {
    var rows = typeof body === 'string'
      ? body.split('\n').map(function (t) { return [token('', t || ' ')]; })
      : lines(body, 0, null, true);

    var frag = document.createDocumentFragment();
    rows.forEach(function (row, n) {
      var ln = document.createElement('span');
      ln.className = 'ln';
      if (animate) { ln.style.animationDelay = Math.min(n * 20, 420) + 'ms'; }
      row.forEach(function (t) {
        var el;
        if (t.href) {
          el = document.createElement('a');
          el.setAttribute('href', t.href);
          if (t.href.indexOf('https://') === 0) { el.setAttribute('rel', 'noopener'); }
        } else {
          el = document.createElement('span');
        }
        if (t.cls) { el.className = t.cls; }
        el.textContent = t.text;
        ln.appendChild(el);
      });
      frag.appendChild(ln);
    });

    target.textContent = '';
    target.classList.toggle('reveal', !!animate);
    target.appendChild(frag);
    target.scrollTop = 0;
  }

  /* ------------------------------------------------------------------ console wiring */
  var form = document.getElementById('reqForm');
  if (form) {
    var methodEl = document.getElementById('method');
    var pathEl = document.getElementById('path');
    var statusEl = document.getElementById('status');
    var typeEl = document.getElementById('resType');
    var bodyEl = document.getElementById('resBody');
    var presets = Array.prototype.slice.call(document.querySelectorAll('.presets button'));
    var timer = null;

    var markPreset = function (method, path) {
      presets.forEach(function (b) {
        var on = b.getAttribute('data-path') === path && (b.getAttribute('data-method') || 'GET') === method;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    };

    var send = function (method, path, animate) {
      window.clearTimeout(timer);
      methodEl.setAttribute('data-method', method);
      markPreset(method, path.trim());
      statusEl.className = 'status pending caret';
      statusEl.textContent = 'Sending';
      typeEl.textContent = '';

      var finish = function () {
        var r = respond(method, path);
        statusEl.className = 'status s' + String(r.code).charAt(0);
        statusEl.textContent = r.code + ' ' + r.text;
        typeEl.textContent = r.type;
        paint(bodyEl, r.body, animate && !reduceMotion);
      };

      if (reduceMotion || !animate) { finish(); } else { timer = window.setTimeout(finish, 240); }
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      send(methodEl.value, pathEl.value, true);
    });

    methodEl.addEventListener('change', function () { methodEl.setAttribute('data-method', methodEl.value); });

    presets.forEach(function (b) {
      b.addEventListener('click', function () {
        var method = b.getAttribute('data-method') || 'GET';
        var path = b.getAttribute('data-path');
        methodEl.value = method;
        pathEl.value = path;
        send(method, path, true);
      });
    });

    /* one opening moment: the default request answers itself on load */
    send('GET', BASE, true);
  }

  /* ------------------------------------------------------------------ navigation */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    var navEl = toggle.closest('.nav');
    var isOpen = function () { return links.classList.contains('open'); };
    var setOpen = function (open) {
      links.classList.toggle('open', open);
      /* dims the page behind the menu and stops it scrolling (small screens only, see site.css) */
      document.documentElement.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!isOpen()); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) { setOpen(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !e.target.closest('.nav')) { setOpen(false); }
    });
    /* tabbing past the last item closes the menu rather than leaving it open over the page */
    navEl.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !navEl.contains(e.relatedTarget)) { setOpen(false); }
    });
    /* rotating or widening to the desktop layout must not leave the page locked */
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 62.0625rem)');
      if (wide.addEventListener) { wide.addEventListener('change', function (e) { if (e.matches) { setOpen(false); } }); }
    }
  }

  /* ------------------------------------------------------------------ theme */
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var themeTimer = null;

  function savedTheme() {
    try {
      var t = window.localStorage.getItem('theme');
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) { return null; }
  }

  function applyTheme(theme, animate) {
    if (animate && !reduceMotion) {
      root.classList.add('theme-anim');
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(function () { root.classList.remove('theme-anim'); }, 320);
    }
    root.setAttribute('data-theme', theme);
    if (themeMeta) { themeMeta.setAttribute('content', theme === 'dark' ? '#07111F' : '#F2F5FA'); }
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.setAttribute('title', theme === 'dark' ? 'Light theme' : 'Dark theme');
    }
  }

  if (themeBtn) {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
    themeBtn.hidden = false;
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { window.localStorage.setItem('theme', next); } catch (e) { /* still switches for this visit */ }
      applyTheme(next, true);
    });
    /* follow the system setting until the visitor picks a theme */
    if (systemDark && systemDark.addEventListener) {
      systemDark.addEventListener('change', function (e) {
        if (!savedTheme()) { applyTheme(e.matches ? 'dark' : 'light', true); }
      });
    }
  }

  /* ------------------------------------------------------------------ sections ease in on scroll */
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealItems = Array.prototype.slice.call(document.querySelectorAll('.band .content, .band-contact .wrap'));
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('in');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach(function (el) { el.classList.add('fade-up'); revealer.observe(el); });
    root.classList.add('reveal-ready');
  }

  /* ------------------------------------------------------------------ active section in the navigation */
  if ('IntersectionObserver' in window) {
    var navItems = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navItems.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) { a.setAttribute('aria-current', 'true'); }
          else { a.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('main section[id]'), function (s) { watcher.observe(s); });
  }

  /* ------------------------------------------------------------------ certificate viewer */
  var viewer = document.getElementById('viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var viewerImg = document.getElementById('viewerImg');
    var viewerTitle = document.getElementById('viewerTitle');
    Array.prototype.forEach.call(document.querySelectorAll('a[data-view]'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        viewerImg.setAttribute('src', a.getAttribute('href'));
        viewerImg.setAttribute('alt', a.textContent);
        viewerTitle.textContent = a.textContent;
        viewer.showModal();
      });
    });
    document.getElementById('viewerClose').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) { viewer.close(); } });
  }

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
