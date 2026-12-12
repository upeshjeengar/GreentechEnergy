const stages = [
  [
    "Survey",
    "We inspect your roof or land and discuss how much electricity you use.",
  ],
  [
    "Design",
    "Our team draws a panel layout around the available space and your power needs.",
  ],
  [
    "Installation",
    "We supply the materials, mount the panels and commission the electrical system.",
  ],
  [
    "Net Metering",
    "We guide you through the local policy for exporting surplus power to the grid.",
  ],
  [
    "Monitoring",
    "We track performance and maintain the equipment after installation.",
  ],
];
export const journey = `<section class="journey"><div class="wrap"><div class="label">Your solar journey</div><h2>From survey to switch-on</h2>
<div class="track" tabindex="0" role="group" aria-label="Installation steps"><div class="stages"><i aria-hidden="true"></i>${stages.map(([t, p], i) => `<button aria-pressed="${!i}" data-copy="${p}">0${i + 1} / ${t}</button>`).join("")}</div></div>
<div class="readout"><div aria-live="polite"><h3>${stages[0][0]}</h3><p>${stages[0][1]}</p></div>
<svg viewBox="0 0 430 160" role="img" aria-label="Sunlight powers solar panels, sending electricity to a home" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
<g class="float"><circle cx="73" cy="31" r="15" fill="#e9b949"/><circle cx="73" cy="31" r="25" stroke-width="6" stroke-dasharray="2 8"/></g>
<path d="M30 71h86l17 54H13zM24 89h97M19 107h108M59 71l-7 54M87 71l7 54M73 125v18m-30 0h60M298 92l61-55 61 55M311 81v62h96V81M347 143v-39h24v39"/>
<path stroke="#e9b949" d="M133 123H302"/><path class="current" stroke="#fff" stroke-linecap="round" stroke-width="4" stroke-dasharray="1 35" d="M133 123H302"/>
<path fill="#e9b949" stroke="none" d="M222 59l-21 29h14l-6 21 24-32h-15z"/></svg></div></div></section>`;
const strip =
  "Lower electricity bills   ✳   Renewable power   ✳   Reduced carbon emissions   ✳   Energy for remote villages   ✳   ";
export const marquee =
  '<div class="marquee" aria-hidden="true"><div>' +
  strip.repeat(6) +
  "</div></div>";
export const sky = `<div class="sky" aria-hidden="true"><div class="cloud"></div><div class="orbit"><div class="sun"><i></i></div></div><div class="glare"></div></div>`;
export const previews =
  '<div class="previews">' +
  ["2p", "7", "14", "6", "3"]
    .map(
      (id, i) =>
        `<button aria-label="Show photo ${i + 1}" aria-pressed="${!i}"><img src="assets/${id}.webp" alt=""></button>`,
    )
    .join("") +
  "</div>";
