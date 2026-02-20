document.addEventListener("DOMContentLoaded", () => {
    const splain_shadow = document.querySelector("spline-viewer");
    const shadow_container = splain_shadow.shadowRoot;
    const splain_logo = shadow_container.getElementById("logo");
    splain_logo.style.zIndex = "-1";
});
