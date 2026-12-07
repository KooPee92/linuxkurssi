/*
 * Palantir - Smooth search results arrival
 */

(function () {
    const root = document.documentElement;

    function resetArrival() {
        root.classList.remove(
            "palantir-pending",
            "palantir-revealing"
        );
    }

    function revealResults() {
        if (!root.classList.contains("palantir-pending")) {
            return;
        }

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            resetArrival();
            return;
        }

        // Start revealing once HTML is ready.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                root.classList.add("palantir-revealing");
            });
        });

        // Reset after the transition.
        window.setTimeout(resetArrival, 900);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            revealResults,
            { once: true }
        );
    } else {
        revealResults();
    }

    // Reset when returning through browser history.
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
            resetArrival();
        }
    });
})();
