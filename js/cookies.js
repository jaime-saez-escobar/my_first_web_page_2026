// Cookies panel: it is only a demonstration, nothing is stored.
// The panel is removed from the page when the user clicks "Accept".
// Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/remove
function acceptCookies() {
    document.getElementById("cookie-overlay").remove();
}
