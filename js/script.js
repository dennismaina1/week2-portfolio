// get current page patch

const currentPath = window.location.pathname;

document.querySelectorAll("#navbarr a").forEach((link) => {

    const linkPath = new URL(link.href).pathname;

    if (linkPath === currentPath) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }

});