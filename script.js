// A tiny bit of client-side JavaScript: a light/dark theme toggle.
var button = document.getElementById('theme-toggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  button.textContent = isDark ? '☀ Light' : '☾ Dark';
}

var saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved === 'dark');

button.addEventListener('click', function () {
  var isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
});
