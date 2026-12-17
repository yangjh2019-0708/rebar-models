(() => {
  const selector = document.getElementById('variant');
  const current = [...selector.options].find(option => option.defaultSelected)?.value ?? '1';
  const pages = { '1': './', '2': 'type-2.html', '3': 'type-3.html' };

  selector.addEventListener('change', () => {
    const destination = pages[selector.value];
    if (!destination || selector.value === current) return;
    const url = new URL(destination, location.href);
    url.searchParams.set('lang', document.getElementById('language').value);
    location.href = url.href;
  });

  window.addEventListener('pageshow', () => { selector.value = current; });
})();
