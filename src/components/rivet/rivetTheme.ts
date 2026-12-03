// The Band Perry theme for the Rivet signup widget (see rivetBase.ts for the
// token list). Values are the original SubscribeForm's, as measured by the
// evaluation harness (client-sites/_rivet-eval, baseline/tbp*.json):
//   fields   transparent, 1px #FAFAFA/25 border, square, 46px, Arial 14px,
//            12px inset, #FAFAFA/50 placeholders, sky-blue (#AADCF8) on focus,
//            red-400 on error
//   layout   2 columns (first+last, zip+country), email + phone full width, 12px gaps
//   button   .corner-inverted: 12px notched sky-blue SVG frame, Arial 12px
//            uppercase 0.2em; fills sky-blue with dark text on hover
//   consent  #FAFAFA/55 11px (original 10px), underlined links, 12px under the button
//            (centered in the page section, left-aligned in the modal)

const WHITE = "#FAFAFA";
const SKY = "#AADCF8";
const RED_400 = "lab(63.7053 60.745 31.3109)"; // Tailwind v4 red-400

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: Arial, Helvetica, sans-serif;
  --dw-font-display: Arial, Helvetica, sans-serif;

  --dw-cols: repeat(2, minmax(0, 1fr));
  --dw-gap-x: 12px;
  --dw-gap-y: 12px;
  --dw-span-email: 1 / -1;
  --dw-span-phone: 1 / -1;

  --dw-field-height: 46px;
  --dw-field-bg: transparent;
  --dw-field-border: rgb(250 250 250 / 0.25);
  --dw-field-border-width: 1px;
  --dw-field-radius: 0;
  --dw-field-pad-x: 12px;
  --dw-field-size: 14px;
  --dw-field-weight: 400;
  --dw-field-text: ${WHITE};
  --dw-placeholder: rgb(250 250 250 / 0.5);
  --dw-dial-color: rgb(250 250 250 / 0.5);
  --dw-dial-size: 14px;
  --dw-focus-border: ${SKY};
  --dw-focus-outline: ${SKY};
  --dw-error: ${RED_400};
  --dw-error-size: 12px;

  --dw-actions-gap: 16px;
  --dw-btn-width: 100%;
  --dw-btn-height: 64px;
  --dw-btn-pad-x: 24px;
  --dw-btn-bg: transparent;
  --dw-btn-fg: ${WHITE};
  --dw-btn-border-width: 12px;
  --dw-btn-border: ${SKY};
  --dw-btn-font: var(--dw-font);
  --dw-btn-size: 12px;
  --dw-btn-weight: 400;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.2em;
  --dw-btn-lh: 16px;
  --dw-btn-hover-bg: transparent;
  --dw-btn-hover-fg: #292929;
  --dw-btn-hover-border: ${SKY};

  --dw-fine-gap: 12px;
  --dw-fine-color: rgb(250 250 250 / 0.55);
  --dw-fine-size: 11px; /* original 10px, raised to the 11px legibility floor for the SMS disclosure */
  --dw-fine-lh: 1.625;
  --dw-fine-align: center;
  --dw-fine-link: inherit;
  --dw-fine-link-hover: ${SKY};
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;

  --dw-menu-bg: #0A0A0A;
  --dw-menu-border: rgb(250 250 250 / 0.25);
  --dw-menu-text: ${WHITE};
  --dw-menu-hover-bg: rgb(170 220 248 / 0.12);

  --dw-subtitle-color: rgb(250 250 250 / 0.8);
  --dw-success-size: 18px;
  --dw-success-tracking: 0.2em;
  --dw-success-transform: uppercase;
  --dw-success-color: ${WHITE};
  --dw-success-sub-color: rgb(250 250 250 / 0.8);
}

/* .corner-inverted (globals.css): notched SVG frame, fill painted by ::before
   behind the label and masked to the same notched corners */
[data-dw=submit] {
  --corner-r: 9px;
  --corner-mask: radial-gradient(circle at top left, transparent calc(var(--corner-r) - 1px), black var(--corner-r)),
    radial-gradient(circle at top right, transparent calc(var(--corner-r) - 1px), black var(--corner-r)),
    radial-gradient(circle at bottom left, transparent calc(var(--corner-r) - 1px), black var(--corner-r)),
    radial-gradient(circle at bottom right, transparent calc(var(--corner-r) - 1px), black var(--corner-r));
  position: relative;
  z-index: 0;
  border-image-source: url("/images/corner-outline.svg") !important;
  border-image-slice: 12 !important;
  border-image-width: 12px !important;
  border-image-repeat: stretch !important;
}
[data-dw=submit]::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: -12px;
  background-color: transparent;
  -webkit-mask-image: var(--corner-mask);
  -webkit-mask-position: top left, top right, bottom left, bottom right;
  -webkit-mask-size: 51% 51%;
  -webkit-mask-repeat: no-repeat;
  mask-image: var(--corner-mask);
  mask-position: top left, top right, bottom left, bottom right;
  mask-size: 51% 51%;
  mask-repeat: no-repeat;
  transition: background-color 0.2s;
}
[data-dw=submit]:hover:not(:disabled)::before { background-color: ${SKY}; }
`;

/** The home-page modal sets its fine print left-aligned. */
export const RIVET_MODAL_CSS = ":host { --dw-fine-align: left; --dw-branding-justify: flex-start; }";
