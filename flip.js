// The emblem in the hero turns over to show Himeko, and back.
for (const button of document.querySelectorAll(".flip")) {
  button.addEventListener("click", () => {
    const turned = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!turned));
  });
}
