const siteContent = {
  penName: "Normad Writing",
  authorSubtitle: "Fantasy Author",
  nav: [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Books", href: "books.html", page: "books" },
    { label: "About", href: "about.html", page: "about" },
    { label: "Journal", href: "news.html", page: "journal" },
    { label: "Contact", href: "contact.html", page: "contact" }
  ],
  buttons: {
    joinCircle: "Join the Circle",
    exploreWorlds: "Explore the Worlds",
    viewBook: "View Book",
    learnMore: "Learn More",
    joinNow: "Join Now",
    submit: "Submit"
  },
  hero: {
    heading: "Mystical Stories.\nMagical Worlds.",
    subtitle: "Epic fantasy tales of power, purpose, and the unseen forces that shape our world-and the ones beyond."
  },
  booksIntro: {
    heading: "Books",
    subtitle: "Every book is a doorway into another world."
  },
  books: [
    {
      id: "shadow-of-the-celestial",
      title: "Shadow of the Celestial",
      series: "The Veil Chronicles",
      description: "A star-marked exile follows a forbidden omen into a realm where prophecy demands a price.",
      coverImage: "assets/covers/shadow-of-the-celestial.svg",
      detailLink: "book-detail.html?book=shadow-of-the-celestial"
    },
    {
      id: "blood-of-the-ancestors",
      title: "Blood of the Ancestors",
      series: "The Veil Chronicles",
      description: "Ancient bloodlines awaken when a buried oath calls the living and the dead to war.",
      coverImage: "assets/covers/blood-of-the-ancestors.svg",
      detailLink: "book-detail.html?book=blood-of-the-ancestors"
    },
    {
      id: "dawn-of-the-starborn",
      title: "Dawn of the Starborn",
      series: "The Veil Chronicles",
      description: "At the edge of the final dawn, a chosen heir must decide what kind of world survives.",
      coverImage: "assets/covers/dawn-of-the-starborn.svg",
      detailLink: "book-detail.html?book=dawn-of-the-starborn"
    }
  ],
  about: {
    heading: "About the Author",
    pageHeading: "About Normad Writing",
    bio: "I write stories born from wonder, shadow, and truth. Inspired by myth, history, and the mysteries we carry within, I craft worlds where magic is real, and choices echo across time.",
    whyHeading: "Why I Write",
    whyText: "Fantasy lets ordinary questions become mythic ones: who we are, what we owe, and what we dare to become when the door opens."
  },
  newsletter: {
    heading: "Join the Circle",
    text: "Be the first to discover new worlds, exclusive content, and behind-the-scenes magic.",
    placeholder: "Enter your email address",
    note: "No spam. Unsubscribe anytime."
  },
  journal: {
    heading: "Journal",
    subtitle: "Notes, updates, and thoughts from the writing desk.",
    articles: [
      {
        title: "Opening the First Door",
        date: "May 2026",
        excerpt: "A brief note on beginnings, old maps, and the first spark of a fantasy world."
      },
      {
        title: "On Magic and Memory",
        date: "April 2026",
        excerpt: "Thoughts on building magic systems that feel ancient, personal, and costly."
      },
      {
        title: "Writing by Candlelight",
        date: "March 2026",
        excerpt: "A quiet update from the desk, with progress notes and a glimpse at what comes next."
      }
    ]
  },
  contact: {
    heading: "Contact",
    intro: "For reader notes, event invitations, interviews, and professional inquiries, send a message below.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message"
  },
  footer: {
    copyright: "© 2025 Normad Writing. All Rights Reserved.",
    socialLinks: [
      { label: "Instagram", href: "#", icon: "◎" },
      { label: "TikTok", href: "#", icon: "♪" },
      { label: "YouTube", href: "#", icon: "▶" }
    ]
  }
};

function textToLines(text) {
  return text.split("\n").map((line) => `<span>${line}</span>`).join("");
}

function renderHeader() {
  const page = document.body.dataset.page;
  const header = document.querySelector("#site-header");
  if (!header) return;

  header.innerHTML = `
    <header class="site-header">
      <a class="brand" href="index.html" aria-label="${siteContent.penName} home">
        <span class="brand__mark" aria-hidden="true">✦</span>
        <span>
          <span class="brand__name">${siteContent.penName}</span>
          <span class="brand__subtitle">${siteContent.authorSubtitle}</span>
        </span>
      </a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" aria-label="Main navigation">
        ${siteContent.nav.map((item) => `<a href="${item.href}" ${item.page === page ? 'aria-current="page"' : ""}>${item.label}</a>`).join("")}
      </nav>
      <a class="header-cta" href="#join">${siteContent.buttons.joinCircle}</a>
    </header>
  `;
}

function bookCard(book, includeDescription = false) {
  return `
    <article class="book-card">
      <a class="book-cover-link" href="${book.detailLink}" aria-label="${siteContent.buttons.viewBook}: ${book.title}">
        <img class="book-cover" src="${book.coverImage}" alt="${book.title} book cover">
      </a>
      <div class="book-card__body">
        <p class="series-label">${book.series}</p>
        <h3>${book.title}</h3>
        ${includeDescription ? `<p>${book.description}</p>` : ""}
        <a class="button button--outline" href="${book.detailLink}">${siteContent.buttons.viewBook}</a>
      </div>
    </article>
  `;
}

function newsletterMarkup() {
  return `
    <section class="newsletter" id="join" aria-labelledby="newsletter-title">
      <div class="newsletter__ornament" aria-hidden="true">✦</div>
      <div>
        <h2 id="newsletter-title">${siteContent.newsletter.heading}</h2>
        <p>${siteContent.newsletter.text}</p>
      </div>
      <form class="signup-form">
        <label for="newsletter-email">Email</label>
        <div class="signup-form__row">
          <input id="newsletter-email" type="email" name="email" placeholder="${siteContent.newsletter.placeholder}" required>
          <button class="button button--primary" type="submit">${siteContent.buttons.joinNow}</button>
        </div>
        <p class="form-note">${siteContent.newsletter.note}</p>
      </form>
    </section>
  `;
}

function renderHome() {
  document.querySelector("#page-content").innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero__copy">
        <p class="eyebrow">Stories. Magic. Destiny.</p>
        <h1 id="home-title">${textToLines(siteContent.hero.heading)}</h1>
        <p>${siteContent.hero.subtitle}</p>
        <a class="button button--primary" href="books.html">${siteContent.buttons.exploreWorlds}</a>
      </div>
      <div class="hero__visual" aria-hidden="true">
        <div class="moon"></div>
        <div class="window-arch">
          <div class="window-stars"></div>
        </div>
        <div class="still-life">
          <span class="candle candle--short"></span>
          <span class="candle"></span>
          <span class="book-stack"></span>
          <span class="quill"></span>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="featured-books-title">
      <div class="section-heading">
        <span></span>
        <h2 id="featured-books-title">Featured Books</h2>
        <span></span>
      </div>
      <div class="book-grid book-grid--featured">
        ${siteContent.books.map((book) => bookCard(book)).join("")}
      </div>
    </section>

    <section class="about-preview" aria-labelledby="about-title">
      <div class="decor-panel" aria-hidden="true">
        <div class="compass-large">✦</div>
      </div>
      <div class="about-preview__copy">
        <p class="eyebrow">The Pen Behind the Portal</p>
        <h2 id="about-title">${siteContent.about.heading}</h2>
        <p>${siteContent.about.bio}</p>
        <a class="button button--outline" href="about.html">${siteContent.buttons.learnMore}</a>
      </div>
    </section>

    ${newsletterMarkup()}
  `;
}

function renderBooksPage() {
  document.querySelector("#page-content").innerHTML = `
    <section class="page-hero page-hero--books">
      <p class="eyebrow">The Archive</p>
      <h1>${siteContent.booksIntro.heading}</h1>
      <p>${siteContent.booksIntro.subtitle}</p>
    </section>
    <section class="section">
      <div class="book-grid book-grid--all">
        ${siteContent.books.map((book) => bookCard(book, true)).join("")}
      </div>
    </section>
    ${newsletterMarkup()}
  `;
}

function renderAboutPage() {
  document.querySelector("#page-content").innerHTML = `
    <section class="page-hero">
      <p class="eyebrow">${siteContent.authorSubtitle}</p>
      <h1>${siteContent.about.pageHeading}</h1>
      <p>${siteContent.about.bio}</p>
    </section>
    <section class="content-section two-column">
      <div class="decor-panel" aria-hidden="true"><div class="compass-large">✦</div></div>
      <div>
        <h2>${siteContent.about.whyHeading}</h2>
        <p>${siteContent.about.whyText}</p>
        <a class="button button--outline" href="contact.html">${siteContent.nav.find((item) => item.page === "contact").label}</a>
      </div>
    </section>
    ${newsletterMarkup()}
  `;
}

function renderJournalPage() {
  document.querySelector("#page-content").innerHTML = `
    <section class="page-hero">
      <p class="eyebrow">From the Writing Desk</p>
      <h1>${siteContent.journal.heading}</h1>
      <p>${siteContent.journal.subtitle}</p>
    </section>
    <section class="section journal-grid">
      ${siteContent.journal.articles.map((article) => `
        <article class="journal-card">
          <time>${article.date}</time>
          <h2>${article.title}</h2>
          <p>${article.excerpt}</p>
        </article>
      `).join("")}
    </section>
  `;
}

function renderContactPage() {
  document.querySelector("#page-content").innerHTML = `
    <section class="page-hero">
      <p class="eyebrow">Send a Message</p>
      <h1>${siteContent.contact.heading}</h1>
      <p>${siteContent.contact.intro}</p>
    </section>
    <section class="content-section contact-layout">
      <div class="decor-panel" aria-hidden="true"><div class="compass-large">✦</div></div>
      <form class="contact-form">
        <label for="name">${siteContent.contact.nameLabel}</label>
        <input id="name" name="name" type="text" required>
        <label for="email">${siteContent.contact.emailLabel}</label>
        <input id="email" name="email" type="email" required>
        <label for="message">${siteContent.contact.messageLabel}</label>
        <textarea id="message" name="message" rows="6" required></textarea>
        <button class="button button--primary" type="submit">${siteContent.buttons.submit}</button>
      </form>
    </section>
  `;
}

function renderBookDetail() {
  const params = new URLSearchParams(window.location.search);
  const book = siteContent.books.find((item) => item.id === params.get("book")) || siteContent.books[0];
  document.title = `${book.title} | ${siteContent.penName}`;
  document.querySelector("#page-content").innerHTML = `
    <section class="book-detail">
      <img class="book-cover book-cover--detail" src="${book.coverImage}" alt="${book.title} book cover">
      <div>
        <p class="eyebrow">${book.series}</p>
        <h1>${book.title}</h1>
        <p>${book.description}</p>
        <a class="button button--outline" href="books.html">${siteContent.nav.find((item) => item.page === "books").label}</a>
      </div>
    </section>
  `;
}

function renderFooter() {
  const footer = document.querySelector("#site-footer");
  if (!footer) return;

  footer.innerHTML = `
    <footer class="site-footer">
      <p>${siteContent.footer.copyright}</p>
      <div class="social-links" aria-label="Social links">
        ${siteContent.footer.socialLinks.map((link) => `<a href="${link.href}" aria-label="${link.label}">${link.icon}</a>`).join("")}
      </div>
    </footer>
  `;
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupForms() {
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thanks. This form is ready to connect to your email or newsletter service.");
    });
  });
}

function renderPage() {
  renderHeader();
  const page = document.body.dataset.page;

  if (page === "home") renderHome();
  if (page === "books") renderBooksPage();
  if (page === "about") renderAboutPage();
  if (page === "journal") renderJournalPage();
  if (page === "contact") renderContactPage();
  if (page === "book-detail") renderBookDetail();

  renderFooter();
  setupNavigation();
  setupForms();
}

renderPage();
