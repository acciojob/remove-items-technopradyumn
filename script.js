//your JS code here. If required.

const removeButton = document.querySelector("input[type='button']");

removeButton.addEventListener("click", function () {
    const colorSelect = document.getElementById("colorSelect");

    if (colorSelect.selectedIndex !== -1) {
        colorSelect.remove(colorSelect.selectedIndex);
    }
});
