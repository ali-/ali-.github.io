/*
	Get vertical scroll position:  document.body.scrollTop
	Set vertical scroll position: document.documentElement.scrollTop = document.body.scrollTop = 1000
*/

let lastKnownScrollPosition = 0;
let ticking = false;

function doSomething(scrollPos) {
	const element = document.querySelector("#navbg");
	if (scrollPos < 75) {
		element.classList.remove("fade-in");
		element.classList.add("fade-out");
	}
	else {
		element.classList.remove("fade-out");
		element.classList.add("fade-in");
	}
}

document.addEventListener('scroll', function(e) {
	lastKnownScrollPosition = window.scrollY;
	if (!ticking) {
		window.requestAnimationFrame(function() {
			doSomething(lastKnownScrollPosition);
			ticking = false;
		});
		ticking = true;
	}
});
