/* Christmas decoration layer - gentle falling snow (added 21.12.2026).
   Temporary: delete with christmas.css after the holidays.
   Respects prefers-reduced-motion and pauses while the tab is hidden.
   The canvas persists across View Transitions, so init runs once. */
(function () {
	var canvas = document.getElementById('xmasSnow');
	if (!canvas || canvas.dataset.xmasInit) return;
	canvas.dataset.xmasInit = '1';

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	var ctx = canvas.getContext('2d');
	var flakes = [];
	var raf = null;

	function resize() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		var count = Math.max(55, Math.min(150, Math.round(canvas.width / 11)));
		flakes = [];
		for (var i = 0; i < count; i++) {
			flakes.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				r: 1 + Math.random() * 2.2,
				speed: 0.25 + Math.random() * 0.55,
				sway: Math.random() * Math.PI * 2,
				swaySpeed: 0.004 + Math.random() * 0.008,
				alpha: 0.35 + Math.random() * 0.5
			});
		}
	}

	function tick() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = '#ffffff';
		for (var i = 0; i < flakes.length; i++) {
			var f = flakes[i];
			f.y += f.speed;
			f.sway += f.swaySpeed;
			f.x += Math.sin(f.sway) * 0.35;
			if (f.y > canvas.height + 4) {
				f.y = -4;
				f.x = Math.random() * canvas.width;
			}
			if (f.x > canvas.width + 4) f.x = -4;
			if (f.x < -4) f.x = canvas.width + 4;
			ctx.globalAlpha = f.alpha;
			ctx.beginPath();
			ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
		raf = requestAnimationFrame(tick);
	}

	function start() {
		if (raf === null && !document.hidden) raf = requestAnimationFrame(tick);
	}
	function stop() {
		if (raf !== null) {
			cancelAnimationFrame(raf);
			raf = null;
		}
	}

	resize();
	start();
	window.addEventListener('resize', resize);
	document.addEventListener('visibilitychange', function () {
		if (document.hidden) stop();
		else start();
	});
})();
