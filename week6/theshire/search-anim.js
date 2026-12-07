/*
 * TheShire - Palantir search animation
 * Week 6 Linux Administrator project
 */

const searchForm = document.querySelector(".search-form");

if (searchForm) {
    let searching = false;

    const button = searchForm.querySelector('button[type="submit"]');

    // Reset the animation when returning to TheShire.
    function resetPalantir() {
        document.body.classList.remove("palantir-awakening");

        searching = false;

        if (button) {
            button.disabled = false;
        }
    }

    // Runs also when the browser restores the page from cache.
    window.addEventListener("pageshow", resetPalantir);

    searchForm.addEventListener("submit", (event) => {
        if (searching) {
            event.preventDefault();
            return;
        }

        // Skip animations if reduced motion is requested.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        event.preventDefault();
        searching = true;

        // Start the Palantir awakening animation.
        document.body.classList.add("palantir-awakening");

        if (button) {
            button.disabled = true;
        }

        // Continue to the search results.
        window.setTimeout(() => {
            // Tell the results page to play the arrival animation.
            try {
                sessionStorage.setItem("palantirDive", "1");
            } catch (error) {
                // Search works even if storage is unavailable.
            }

            HTMLFormElement.prototype.submit.call(searchForm);
        }, 800);
    });
}
