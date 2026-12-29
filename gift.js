// A card link with ?g=CODE comes with a copy to keep. The app checks the code; this page only passes it on.
const gift = (new URLSearchParams(location.search).get('g') || '').toUpperCase();
if (/^[0-9A-F]{8}$/.test(gift)) {
  document.querySelector('.gift').hidden = false;
  document.querySelector('.gift .code').textContent = gift;
  document.querySelector('.gift .keep').href = 'youcan://cards/gift?code=' + gift;
}
