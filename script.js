const textPicker = document.querySelector("#text-picker");
const backgroundPicker = document.querySelector("#background-picker");
const textHex = document.querySelector("#text-hex");
const backgroundHex = document.querySelector("#background-hex");
const preview = document.querySelector("#preview");
const ratioOutput = document.querySelector("#ratio");
const normalResult = document.querySelector("#normal-result");
const largeResult = document.querySelector("#large-result");
const error = document.querySelector("#error");

function normalizeHex(value) {
  const digits = value.trim().replace(/^#/, "");
  return /^[0-9a-f]{6}$/i.test(digits) ? `#${digits.toLowerCase()}` : null;
}

function relativeLuminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((pair) => {
    const sRGB = Number.parseInt(pair, 16) / 255;
    return sRGB <= 0.04045
      ? sRGB / 12.92
      : ((sRGB + 0.055) / 1.055) ** 2.4;
  });

  const [red, green, blue] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first, second) {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function showResult(element, passes) {
  element.textContent = passes ? "Pass" : "Fail";
  element.className = passes ? "pass" : "fail";
}

function update() {
  const text = normalizeHex(textHex.value);
  const background = normalizeHex(backgroundHex.value);

  textHex.setAttribute("aria-invalid", String(!text));
  backgroundHex.setAttribute("aria-invalid", String(!background));

  if (text) textPicker.value = text;
  if (background) backgroundPicker.value = background;

  if (!text || !background) {
    error.hidden = false;
    error.textContent =
      "Enter valid hex codes to update the results. The preview shows the last valid color pair.";

    for (const output of [ratioOutput, normalResult, largeResult]) {
      output.textContent = "—";
      output.className = "";
    }
    return;
  }

  error.hidden = true;
  preview.style.color = text;
  preview.style.backgroundColor = background;

  const ratio = contrastRatio(text, background);
  ratioOutput.textContent = `${ratio.toFixed(2)}:1`;

  // Use the unrounded ratio so a near miss doesn't become a pass.
  showResult(normalResult, ratio >= 4.5);
  showResult(largeResult, ratio >= 3);
}

for (const [picker, input] of [
  [textPicker, textHex],
  [backgroundPicker, backgroundHex],
]) {
  picker.addEventListener("input", () => {
    input.value = picker.value.toUpperCase();
    update();
  });
  input.addEventListener("input", update);
}

update();
