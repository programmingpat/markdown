// Light / dark ("Homebrew") theme toggle.
// The saved theme is applied in the <head> of _layouts/default.html before the
// page paints; this file wires up the nav bar button and remembers the choice.
(function () {
	var root = document.documentElement;

	function currentTheme() {
		return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
	}

	function syncButtons() {
		var isDark = currentTheme() === 'dark';
		var buttons = document.querySelectorAll('.js-theme-toggle');
		for (var i = 0; i < buttons.length; i++) {
			buttons[i].setAttribute('aria-pressed', isDark ? 'true' : 'false');
			buttons[i].setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
		}
	}

	function setTheme(theme) {
		root.setAttribute('data-theme', theme);
		try { localStorage.setItem('theme', theme); } catch (e) {}
		syncButtons();
	}

	document.addEventListener('click', function (event) {
		var button = event.target.closest && event.target.closest('.js-theme-toggle');
		if (!button) return;
		event.preventDefault();
		setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
	});

	syncButtons();
})();
