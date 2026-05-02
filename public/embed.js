(function () {
  'use strict';

  // Find the script tag (supports both <script src> and deferred loading)
  var scripts = document.querySelectorAll('script[src*="cedarform"]');
  var scriptTag = scripts[scripts.length - 1];

  var directorEmail = (scriptTag && scriptTag.getAttribute('data-director-email')) || '';
  var homeName = (scriptTag && scriptTag.getAttribute('data-home-name')) || '';

  // Find mount target: explicit div or auto-create inline
  var container = document.getElementById('cedarform-embed');
  if (!container) {
    container = document.createElement('div');
    container.id = 'cedarform-embed';
    // Append after script tag if possible, else to body
    if (scriptTag && scriptTag.parentNode) {
      scriptTag.parentNode.insertBefore(container, scriptTag.nextSibling);
    } else {
      document.body.appendChild(container);
    }
  }

  // Build iframe URL
  var base = 'https://cedarform.vercel.app/embed';
  var params = [];
  if (homeName) params.push('home=' + encodeURIComponent(homeName));
  if (directorEmail) params.push('email=' + encodeURIComponent(directorEmail));
  var src = base + (params.length ? '?' + params.join('&') : '');

  // Create iframe
  var iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = 'Preneed Planning Inquiry Form';
  iframe.setAttribute('allowtransparency', 'true');
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  iframe.style.cssText = [
    'width:100%',
    'min-height:620px',
    'height:620px',
    'border:none',
    'display:block',
    'overflow:hidden',
    'border-radius:12px',
    'box-shadow:0 2px 16px rgba(28,43,34,0.10)',
  ].join(';');

  // Listen for height resize messages from iframe
  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://cedarform.vercel.app') return;
    if (event.data && event.data.type === 'cedarform:resize') {
      iframe.style.height = event.data.height + 'px';
    }
    if (event.data && event.data.type === 'cedarform:success') {
      iframe.style.height = '420px';
    }
  });

  container.appendChild(iframe);
})();
