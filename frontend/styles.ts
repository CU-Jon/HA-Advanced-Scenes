import { css } from "lit";
export const styles = css`
  :host {
    --accent: color-mix(in srgb, var(--primary-color, #007ca7) 72%, var(--ink));
    --ink: var(--primary-text-color, #1e3039);
    --muted: var(--secondary-text-color, #526770);
    --paper: var(--card-background-color, #fff);
    --line: var(--divider-color, #d9e1e5);
    --wash: color-mix(in srgb, var(--accent) 10%, var(--paper));
    --edge: color-mix(in srgb, var(--ink) 18%, var(--paper));
    --radius: var(--ha-card-border-radius, 16px);
    display: block;
    height: 100%;
    overflow: auto;
    scroll-padding: 115px 0 130px;
    background: var(--primary-background-color, #f4f7f9);
    color: var(--ink);
    font: 400 15px/1.5 var(--ha-font-family-body, Roboto, system-ui, sans-serif);
    overflow-wrap: anywhere;
    accent-color: var(--accent);
  }
  * {
    box-sizing: border-box;
  }
  header {
    background: var(--paper);
    border-bottom: 1px solid var(--line);
    position: sticky;
    top: 0;
    z-index: 2;
  }
  .bar,
  .actions,
  .line,
  nav,
  footer,
  .heading,
  .target,
  .message,
  .check,
  .channels {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar {
    height: 58px;
    font-size: 19px;
    padding: 0 18px 0 10px;
  }
  .bar strong {
    font-weight: 500;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  nav,
  main {
    max-width: 1150px;
    margin: auto;
    padding: 0 clamp(14px, 3vw, 36px);
  }
  nav {
    gap: 20px;
  }
  nav button {
    border-radius: 0;
    padding: 0 6px;
    min-height: 46px;
    border-bottom: 3px solid transparent;
    color: var(--muted);
  }
  nav [aria-current="page"] {
    color: var(--accent);
    border-color: currentColor;
  }
  main {
    padding-bottom: 48px;
  }
  progress {
    width: 72px;
    height: 5px;
  }
  .heading {
    margin: 30px 0 22px;
    flex-wrap: wrap;
    gap: 18px;
  }
  .heading .grow {
    min-width: min(100%, 290px);
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  h1 {
    font-size: 27px;
    letter-spacing: -0.6px;
    font-weight: 600;
  }
  h2 {
    font-size: 19px;
    font-weight: 550;
    line-height: 1.32;
  }
  h3 {
    font-size: 16px;
    margin-top: 16px;
  }
  p {
    color: var(--muted);
    margin: 7px 0 12px;
  }
  .heading p {
    margin: 3px 0 0;
  }
  small {
    display: block;
    font-size: 13px;
    line-height: 1.4;
    font-weight: 400;
    color: var(--muted);
    margin-top: 3px;
  }
  button,
  input,
  select {
    font: inherit;
    color: inherit;
    min-width: 0;
  }
  button,
  summary,
  label.check,
  input[type="checkbox"],
  input[type="range"],
  input[type="color"],
  select {
    cursor: pointer;
  }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 42px;
    background: transparent;
    border: 0;
    border-radius: 22px;
    padding: 6px 14px;
    font-size: 14px;
    color: var(--accent);
    font-weight: 600;
  }
  button:not(:disabled):hover,
  .picker label:hover,
  summary:hover {
    background: var(--wash);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  button.primary {
    background: var(--accent);
    color: var(--text-primary-color, #fff);
    padding-inline: 19px;
  }
  button.primary:not(:disabled):hover {
    background: var(--accent);
    filter: brightness(0.9);
  }
  button.soft {
    background: var(--wash);
  }
  button.tool {
    width: 40px;
    padding: 4px;
    color: var(--muted);
    flex-shrink: 0;
  }
  button.tool:hover {
    color: var(--accent);
  }
  :focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
  ha-icon {
    --mdc-icon-size: 20px;
    display: inline-flex;
    width: var(--mdc-icon-size);
    height: var(--mdc-icon-size);
    flex-shrink: 0;
  }
  .grid,
  .editor,
  .identity {
    display: grid;
    gap: 16px;
    align-items: start;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 325px), 1fr));
  }
  .grid {
    margin-top: 18px;
    align-items: stretch;
  }
  .editor {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  }
  .identity {
    grid-template-columns: 2fr 1fr 1fr;
    gap: 8px 16px;
  }
  .identity details {
    grid-column: 1/-1;
  }
  section,
  dialog {
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: var(--paper);
    padding: 22px;
    min-width: 0;
    color: var(--ink);
  }
  main > section {
    margin-bottom: 16px;
  }
  .empty {
    padding: clamp(30px, 7vw, 78px) 20px;
    text-align: center;
  }
  .empty p {
    max-width: 430px;
    margin: 10px auto 22px;
  }
  .actions {
    flex-wrap: wrap;
  }
  .empty .actions {
    justify-content: center;
  }
  .art,
  .tile {
    display: grid;
    place-items: center;
    background: var(--wash);
    color: var(--accent);
    flex-shrink: 0;
    border-radius: 15px;
    width: 48px;
    height: 48px;
  }
  .art {
    margin: 0 auto 20px;
    border-radius: 50%;
    width: 88px;
    height: 88px;
    box-shadow:
      12px -4px 0 -4px color-mix(in srgb, #eead50 24%, transparent),
      -12px 7px 0 -4px color-mix(in srgb, #8396f9 24%, transparent);
  }
  .art ha-icon {
    --mdc-icon-size: 42px;
  }
  .tile ha-icon {
    --mdc-icon-size: 25px;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 24px 18px 14px;
  }
  .card p {
    margin: 16px 0;
  }
  .bottom {
    margin-top: auto;
    padding-top: 11px;
    border-top: 1px solid var(--line);
    gap: 0;
  }
  .stripe {
    position: absolute;
    inset: 0 0 auto;
    display: flex;
    height: 5px;
  }
  .stripe i {
    flex: 1;
  }
  .line + .line {
    margin-top: 10px;
  }
  .message {
    position: sticky;
    top: 108px;
    z-index: 1;
    background: var(--wash);
    border-left: 4px solid var(--accent);
    padding: 8px 14px;
    border-radius: 8px;
    margin: 12px 0;
    justify-content: space-between;
  }
  .error {
    color: var(--error-color, #b62826);
    border-color: currentColor;
  }
  input:not([type="range"], [type="checkbox"]),
  select {
    display: block;
    background: var(--paper);
    border: 1px solid var(--edge);
    border-radius: 10px;
    padding: 10px 12px;
    width: 100%;
    font-size: 16px;
    height: 46px;
  }
  input[type="search"].search {
    max-width: 440px;
    width: 60%;
  }
  input::placeholder {
    color: var(--muted);
  }
  label {
    display: grid;
    gap: 6px;
    font-size: 14px;
    font-weight: 500;
    min-width: 0;
    margin: 10px 0;
  }
  option {
    background: var(--paper);
    color: var(--ink);
  }
  .check {
    display: flex;
  }
  input[type="checkbox"] {
    width: 19px;
    height: 19px;
    flex-shrink: 0;
    margin: 4px;
  }
  input[type="range"] {
    width: 100%;
    margin: 10px 2px;
  }
  input[type="range"].kelvin {
    appearance: none;
    height: 10px;
    border-radius: 8px;
    background: linear-gradient(90deg, #fcaa4d, #fff1cb, #c5dcff, #93bfff);
  }
  .line input[type="number"] {
    width: 96px;
    flex-shrink: 0;
  }
  .channels {
    align-items: end;
    flex-wrap: wrap;
    gap: 6px;
  }
  .channels label {
    flex: 1;
    min-width: 58px;
    margin: 0;
  }
  .channels input[type="number"] {
    padding-inline: 6px;
  }
  .channels input[type="color"] {
    width: 56px;
    padding: 3px;
    flex-shrink: 0;
  }
  .control,
  section > details:not(:only-child) {
    margin-top: 14px;
    padding-top: 8px;
    border-top: 1px solid var(--line);
  }
  summary {
    padding: 12px 2px;
    font-weight: 500;
    min-height: 42px;
  }
  summary::marker {
    color: var(--accent);
  }
  .settings label {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(126px, 40%);
    align-items: center;
    gap: 12px;
    margin: 0;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }
  .settings label:last-child {
    border: 0;
  }
  .settings select {
    font-size: 14px;
  }
  .scroll {
    max-height: 52vh;
    overflow: auto;
    padding: 4px;
  }
  .target {
    padding: 5px 10px;
    border-radius: 12px;
    gap: 6px;
    border: 1px solid transparent;
  }
  .active {
    background: var(--wash);
    border-color: color-mix(in srgb, var(--accent) 30%, transparent);
  }
  .entity {
    width: 100%;
    text-align: left;
    border-radius: 9px;
    justify-content: space-between;
    font-weight: 500;
    color: var(--ink);
    padding: 6px;
    flex-wrap: wrap;
  }
  .entity span {
    min-width: 0;
  }
  .dot {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    border: 1px solid var(--edge);
    flex-shrink: 0;
  }
  footer {
    margin-top: 18px;
    position: sticky;
    bottom: 0;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    box-shadow: 0 -3px 18px #0001;
    padding: 12px;
    flex-wrap: wrap;
    z-index: 1;
  }
  dialog {
    width: min(550px, 94vw);
    max-height: 88dvh;
    box-shadow: 0 20px 50px #0003;
    color-scheme: inherit;
  }
  dialog::backdrop {
    background: #081c2c75;
  }
  dialog .message {
    top: 0;
  }
  dialog > .line {
    margin-bottom: 12px;
  }
  .picker label {
    padding: 8px;
    margin: 0;
    border-bottom: 1px solid var(--line);
  }
  .picker {
    margin: 10px 0;
    min-height: 140px;
  }
  code {
    display: block;
    white-space: pre-wrap;
    font-size: 13px;
    padding: 9px;
    background: var(--wash);
    border-radius: 8px;
    margin: 4px 0 10px;
    user-select: all;
  }
  ol {
    padding-left: 24px;
  }
  .result {
    border-top: 1px solid var(--line);
  }
  @media (max-width: 800px) {
    .editor,
    .identity {
      grid-template-columns: 1fr;
    }
    .editor .scroll {
      max-height: 32vh;
    }
    .identity label {
      margin: 4px 0;
    }
    .heading {
      margin: 18px 0;
    }
    section {
      padding: 16px;
    }
    nav {
      gap: 8px;
      justify-content: space-between;
    }
    nav button {
      font-size: 13px;
    }
    footer {
      gap: 5px;
    }
    .heading .grow {
      min-width: 100%;
    }
  }
  @media (max-width: 560px) {
    nav button ha-icon,
    footer button ha-icon,
    .bottom button.soft ha-icon {
      display: none;
    }
    nav {
      gap: 0;
    }
    nav button {
      padding-inline: 3px;
    }
    footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    footer .grow {
      display: none;
    }
    footer button,
    .actions button,
    .line button {
      padding-inline: 9px;
    }
    .bar {
      height: 52px;
    }
    h1 {
      font-size: 24px;
    }
    h2 {
      font-size: 17px;
    }
    .card {
      padding-inline: 12px;
    }
    .bottom .tool {
      width: 36px;
    }
    .settings label {
      grid-template-columns: 1fr;
    }
    .settings input,
    .settings select {
      width: 100%;
    }
    dialog {
      padding: 14px;
    }
    .message {
      top: 101px;
    }
    .line {
      gap: 6px;
    }
    .editor section {
      padding: 13px;
    }
    .line button {
      font-size: 13px;
    }
    .identity {
      gap: 4px;
    }
    .entity {
      flex-direction: column;
      align-items: start;
    }
    .bar strong {
      font-size: 17px;
    }
  }
`;
