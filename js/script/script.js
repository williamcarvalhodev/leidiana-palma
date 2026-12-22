document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(
        ".mobile-menu-toggle"
    );
    const navigation = document.querySelector(
        ".main-navigation"
    );

    if (!header || !menuToggle || !navigation) {
        return;
    }

    header.classList.add("is-enhanced");
    const desktop = window.matchMedia(
        "(min-width: 1025px)"
    );

    /* Menu State */
    function setMenuState(isOpen) {
        navigation.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );
    }

    /* Toggle Menu */
    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });

    /* Close on Navigation */
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });

    });

    /* Keyboard Accessibility */
    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    /* Reset on Desktop */
    desktop.addEventListener("change", event => {
        if (event.matches) {
            setMenuState(false);
        }
    });

});