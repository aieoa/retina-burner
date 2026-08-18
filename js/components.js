/*
 * RETINA BURNER — Lit 3 components
 * Modernized from the original Polymer 1.0 theme.
 * Lit is loaded from CDN as an ES module; no build step required.
 */
import {
  LitElement,
  html,
  css,
} from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

/* ------------------------------------------------------------------ */
/* <glitch-pages> — replaces <neon-animated-pages>                     */
/* Shows exactly one child page at a time, with CSS animations.        */
/* ------------------------------------------------------------------ */
class GlitchPages extends LitElement {
  static properties = {
    selected: { type: Number, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }
    ::slotted(*) {
      display: none;
    }
    ::slotted(.page-active) {
      display: block;
      animation: page-in 0.4s ease-out;
    }
    @keyframes page-in {
      from {
        opacity: 0;
        transform: translateY(6vh) scale(0.96);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
  `;

  constructor() {
    super();
    this.selected = 0;
    // Any child page can dispatch a 'navigate' event with {detail: pageIndex}
    this.addEventListener('navigate', (e) => {
      this.selected = e.detail;
    });
  }

  render() {
    return html`<slot></slot>`;
  }

  updated() {
    Array.from(this.children).forEach((child, i) => {
      child.classList.toggle('page-active', i === this.selected);
    });
  }
}
customElements.define('glitch-pages', GlitchPages);

/* ------------------------------------------------------------------ */
/* Shared bits for section pages                                       */
/* ------------------------------------------------------------------ */
const sectionStyles = css`
  :host {
    display: block;
  }
  .header {
    font-size: 36px;
    cursor: pointer;
  }
  .header .title-bar {
    width: 100%;
    background: #000;
    color: #fff;
  }
  .body {
    text-align: center;
    padding: 8px;
  }
`;

const goHome = (el) =>
  el.dispatchEvent(
    new CustomEvent('navigate', { detail: 0, bubbles: true, composed: true })
  );

/* ------------------------------------------------------------------ */
/* <main-page>                                                         */
/* ------------------------------------------------------------------ */
class MainPage extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
    .main_button {
      display: inline-block;
      box-sizing: border-box;
      margin: 8px;
      padding: 4px 12px;
      background: #ff00f0;
      color: #eee;
      font-size: 32px;
      text-align: center;
      cursor: pointer;
      transition: all 0.4s ease-out;
    }
    .main_button:hover {
      color: #000;
      background: #fff;
    }
    .main_body {
      box-sizing: border-box;
      width: 100%;
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      align-items: center;
      text-align: center;
      overflow: hidden; /* keep drop-in/rise-in transforms from creating scroll space */
    }
    .lodsb_header {
      width: 100%;
      text-align: center;
      animation: drop-in 0.5s ease-out;
    }
    .lodsb_header img {
      height: auto;
      width: 100%;
      max-width: min(419px, 80vw);
      max-height: 30vh;
      object-fit: contain;
    }
    .lodsb_footer {
      width: 100%;
      font-size: 30px;
      color: #aaa;
      text-align: center;
      animation: rise-in 0.5s ease-out;
    }
    .aieoa_footer_elem {
      display: inline-block;
      background: #1d5f62;
      width: 50px;
    }
    a.main {
      color: #aaa;
    }
    a.main:visited {
      color: #00ff00;
    }
    a.main:hover {
      color: #ff00ff;
    }
    @keyframes drop-in {
      from { transform: translateY(-100vh); }
      to { transform: none; }
    }
    @keyframes rise-in {
      from { transform: translateY(100vh); }
      to { transform: none; }
    }
  `;

  _go(page) {
    this.dispatchEvent(
      new CustomEvent('navigate', { detail: page, bubbles: true, composed: true })
    );
  }

  render() {
    return html`
      <link rel="stylesheet" href="/css/font-awesome.min.css" />
      <div class="main_body">
        <div class="lodsb_header">
          <img src="img/v4nt4bl4ck.png" alt="v4nt4bl4ck" />
        </div>

        <div class="main_button" @click=${() => this._go(1)}>music</div>
        <!-- dev + pub temporarily disabled; to restore, re-add:
        <div class="main_button" @click="..." -> this._go(2)>dev</div>
        <div class="main_button" @click="..." -> this._go(3)>pub</div>
        -->
        <div class="main_button" @click=${() => this._go(4)}>blog</div>

        <div class="lodsb_footer">
          <div class="aieoa_footer_elem">
            <a href="https://soundcloud.com/v4nt4bl4ck" class="main" target="_blank" rel="noopener"><i class="fa fa-soundcloud"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://v4nt4bl4ck.bandcamp.com/" class="main" title="bandcamp" target="_blank" rel="noopener"><i class="fa fa-bandcamp"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://www.instagram.com/v4nt4.bl4ck/" class="main" target="_blank" rel="noopener"><i class="fa fa-instagram"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="mailto:v4nt4bl4ckout@gmail.com" class="main"><i class="fa fa-envelope"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://github.com/aieoa" class="main" target="_blank" rel="noopener"><i class="fa fa-github"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://open.spotify.com/artist/5IyvBSadF1fWljDY0MMkJe?si=YlCS94hZSqKiF_QAsEdrnA" class="main" target="_blank" rel="noopener"><i class="fa fa-spotify"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://music.apple.com/us/artist/v4nt4bl4ck/1639125976" class="main" target="_blank" rel="noopener"><i class="fa fa-apple"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://www.youtube.com/@v4nt4" class="main" target="_blank" rel="noopener"><i class="fa fa-youtube-play"></i></a>
          </div>
          <div class="aieoa_footer_elem">
            <a href="https://x.com/bl4ckv4nt4" class="main" target="_blank" rel="noopener"><i class="fa fa-twitter"></i></a>
          </div>
          <br />
          <span style="font-size: 16px; background: #000;"
            ><a href="/about/" class="main">OS</a> ►
            <span style="color:#f20">R</span>
            <span style="color:#fF5">E</span>
            <span style="color:#f0F">T</span>
            <span style="color:#5f0">I</span>
            <span style="color:#F22">N</span>░ ▒ ▓
            <span style="color:#F2F">A</span>
            BURNER 2.0-lit</span
          >
        </div>
      </div>
    `;
  }
}
customElements.define('main-page', MainPage);

/* ------------------------------------------------------------------ */
/* Section pages: music / dev / pub / blog                             */
/* Each renders its glitchy header + a <slot> for Jekyll content.      */
/* Clicking the header returns to the main page.                       */
/* ------------------------------------------------------------------ */
class MusicPage extends LitElement {
  static styles = sectionStyles;
  render() {
    return html`
      <div class="header" @click=${() => goHome(this)} title="back">
        <div class="title-bar">≫ proj.music NONSTOP</div>
        <br />
        <span style="background: #FE4512;">ANNO<br />2024</span><br />
        <span style="background: #4512FE;"
          >>>>>> VINYL + DIGITAL, *=compilation<br />CC-BY-SA 3.0</span
        ><br />
      </div>
      <div class="body"><slot></slot></div>
    `;
  }
}
customElements.define('music-page', MusicPage);

class DevPage extends LitElement {
  static styles = sectionStyles;
  render() {
    return html`
      <div class="header" @click=${() => goHome(this)} title="back">
        <div class="title-bar">≫ proj.dev</div>
        <br />
        <span style="background: #FE4512;">⊑⊏ ☷ ⊐⊒ ⊰code⊱ <br />2015</span><br />
        <span style="background: #4512FE;">*=ext, #=hack|proto|test<br />GPL</span><br />
      </div>
      <div class="body"><slot></slot></div>
    `;
  }
}
customElements.define('dev-page', DevPage);

class PubPage extends LitElement {
  static styles = sectionStyles;
  render() {
    return html`
      <div class="header" @click=${() => goHome(this)} title="back">
        <div class="title-bar">≫ proj.pub</div>
        <br />
        <span style="background: #FE4512;">publications<br />2010-2015</span>
      </div>
      <div class="body"><slot></slot></div>
    `;
  }
}
customElements.define('pub-page', PubPage);

class BlogPage extends LitElement {
  static styles = sectionStyles;
  render() {
    return html`
      <div class="header" @click=${() => goHome(this)} title="back">
        <div class="title-bar" style="background: #123; color: #FC0;">≫ .blargh</div>
        <br />
      </div>
      <div class="body"><slot></slot></div>
    `;
  }
}
customElements.define('blog-page', BlogPage);
