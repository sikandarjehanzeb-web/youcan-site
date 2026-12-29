// Which store each phone gets. Set ANDROID_LIVE to true once the app is public on Google Play.
const ANDROID_LIVE = false;
const phone = /android/i.test(navigator.userAgent) ? 'android' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : null;
const store = (name) => document.querySelector('.get.' + name);
if (ANDROID_LIVE) {
  store('android').hidden = false;
  document.querySelector('.soon').hidden = true;
  // A phone needs only its own store; a computer shows both.
  if (phone) store(phone === 'android' ? 'iphone' : 'android').hidden = true;
} else if (phone === 'android') {
  document.querySelector('.soon').textContent = 'YouCan is on iPhone in the US today. Android is on the way.';
}
// get.html goes straight to the store. Card pages do not, so people see the card first.
if (document.documentElement.hasAttribute('data-go') && phone && (phone === 'iphone' || ANDROID_LIVE)) location.replace(store(phone).href);
