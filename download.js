// Points the main Download button at the file for the visitor's system. Without a guess, or
// without JavaScript, the button just scrolls to the list of downloads.
(async function () {
  const button = document.getElementById("download-button");
  const ua = navigator.userAgent;
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";

  // Phones and tablets cannot run it: keep the list.
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return;

  let os = null;
  let label = null;
  if (/Win/i.test(platform) || /Windows/i.test(ua)) {
    os = "windows-x64";
    label = "Download for Windows";
    // Only Chromium tells the architecture; other browsers get x64, which also runs on ARM.
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      try {
        const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
        if (architecture === "arm") {
          os = "windows-arm64";
          label = "Download for Windows on ARM";
        }
      } catch (_) { /* keep x64 */ }
    }
  } else if (/Mac/i.test(platform) || /Mac OS X/i.test(ua)) {
    os = "macos";
    label = "Download for macOS";
  } else if (/Linux/i.test(platform) || /Linux/i.test(ua)) {
    os = "linux";
    label = "Download for Linux";
  }
  if (!os) return;

  const link = document.querySelector('.download[data-os="' + os + '"]');
  if (!link) return;
  button.href = link.href;
  button.textContent = label;
  link.classList.add("current");

  const note = document.getElementById("download-note");
  const other = document.createElement("a");
  other.href = "#download";
  other.textContent = "Other systems";
  note.prepend(other, " · ");
})();
