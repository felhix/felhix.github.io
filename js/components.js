class SiteHeader extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute('title') || 'Netrunner France';
    const subtitle = this.getAttribute('subtitle') || '';
    const image = this.getAttribute('image');
    const imageAlt = this.getAttribute('image-alt') || '';
    const imageCredit = this.getAttribute('image-credit');
    const imageSize = this.getAttribute('image-size');
    const imagePosition = this.getAttribute('image-position');
    const imageLink = this.getAttribute('image-link');
    const isSubpage = !!document.querySelector('link[href^="../css/"]');
    const homeHref = isSubpage ? '../index.html' : 'index.html';
    const blogHref = isSubpage ? 'blog.html' : 'html/blog.html';

    const bannerHero = `
      <div class="hero-image">
        <section class="py-5 text-center container">
          <div class="row py-lg-5">
            <div class="col-lg-6 col-md-8 mx-auto">
              <h1 class="text-white">${title}</h1>
              ${subtitle ? `<p class="lead text-white">${subtitle}</p>` : ''}
            </div>
          </div>
        </section>
      </div>
    `;

    const articleHero = `
      <div class="article-hero${imageSize ? ` article-hero-${imageSize}` : ''}">
        <img src="${image}" class="w-100 object-fit-cover d-block"${imagePosition ? ` style="object-position: ${imagePosition}"` : ''} alt="${imageAlt}">
        <div class="container-xl px-0 px-xl-3">
          <div class="article-sheet d-flex flex-column flex-md-row" data-bs-theme="light">
            <div class="article-title p-4">
              <h1>${title}</h1>
              ${subtitle ? `<p class="fs-4 lh-sm mb-0">${subtitle}</p>` : ''}
            </div>
            ${imageCredit ? `<p class="article-credit small text-body-secondary text-md-nowrap ms-md-auto mb-0 px-4 pt-3">Illustration : ${imageLink ? `<a href="${imageLink}" target="_blank">${imageCredit}</a>` : imageCredit}</p>` : ''}
          </div>
        </div>
      </div>
    `;

    this.innerHTML = `
      <nav class="navbar sticky-top navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="${homeHref}">Netrunner France</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Ouvrir la navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav">
              <li class="nav-item">
                <a class="nav-link" href="${blogHref}">Tous nos articles</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      ${image ? articleHero : bannerHero}
    `;
  }
}

customElements.define('site-header', SiteHeader);

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const isSubpage = !!document.querySelector('link[href^="../css/"]');
    const homeHref = isSubpage ? '../index.html' : 'index.html';
    const blogHref = isSubpage ? 'blog.html' : 'html/blog.html';

    this.innerHTML = `
      <div class="container-xl px-0 px-xl-3">
        <footer class="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-5">
          <p class="mb-0 text-body-secondary">&copy; Netrunner France</p>
          <ul class="nav gap-3">
            <li class="nav-item"><a href="${homeHref}" class="nav-link p-0 text-body-secondary">Accueil</a></li>
            <li class="nav-item"><a href="${blogHref}" class="nav-link p-0 text-body-secondary">Tous nos articles</a></li>
          </ul>
        </footer>
      </div>
    `;
  }
}

customElements.define('site-footer', SiteFooter);
