(() => {
	const canvas = document.querySelector('#canvas');
	const controls = document.querySelector('.touch-controls');
	const touch = matchMedia('(any-pointer: coarse)');
	const heldInputs = new Map();

	// Godot uses the canvas backing size with canvasResizePolicy set to 0.
	function resizeCanvas() {
		const bounds = canvas.getBoundingClientRect();
		const width = Math.round(bounds.width * devicePixelRatio);
		const height = Math.round(bounds.height * devicePixelRatio);
		if (width && height && (canvas.width !== width || canvas.height !== height)) {
			canvas.width = width;
			canvas.height = height;
		}
	}

	new ResizeObserver(resizeCanvas).observe(canvas);
	window.addEventListener('resize', resizeCanvas);
	resizeCanvas();

	function sendKey(button, pressed) {
		const key = button.dataset.key;
		canvas.dispatchEvent(new KeyboardEvent(pressed ? 'keydown' : 'keyup', {
			key,
			code: key,
			bubbles: true,
			cancelable: true,
		}));
		button.toggleAttribute('data-held', pressed);
	}

	function press(button, inputId) {
		if (!button.hasAttribute('data-held')) sendKey(button, true);
		heldInputs.set(inputId, button);
	}

	function release(inputId) {
		const button = heldInputs.get(inputId);
		if (!button) return;
		heldInputs.delete(inputId);
		if (![...heldInputs.values()].includes(button)) sendKey(button, false);
	}

	function releaseAll() {
		for (const inputId of heldInputs.keys()) release(inputId);
	}

	controls.addEventListener('pointerdown', event => {
		const button = event.target.closest('button[data-key]');
		if (!button || event.button !== 0) return;
		event.preventDefault();
		button.setPointerCapture(event.pointerId);
		canvas.focus({ preventScroll: true });
		press(button, event.pointerId);
	});

	for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
		controls.addEventListener(eventName, event => release(event.pointerId));
	}

	controls.addEventListener('click', event => {
		const button = event.target.closest('button[data-key]');
		if (!button || event.detail !== 0) return;
		const inputId = Symbol();
		press(button, inputId);
		window.setTimeout(() => release(inputId), 100);
	});

	controls.addEventListener('contextmenu', event => event.preventDefault());
	window.addEventListener('blur', releaseAll);
	document.addEventListener('visibilitychange', () => {
		if (document.hidden) releaseAll();
	});
	touch.addEventListener('change', releaseAll);
})();
