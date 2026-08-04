# Author Website

This is a simple static author website. You can open it locally through the preview address shared by Codex, or upload the files to any static web host.

## Update Your Books

Edit `js/main.js` to update book titles, genres, descriptions, cover images, and links. Each book uses this shape:

```js
{
  id: "the-last-lantern",
  title: "The Last Lantern",
  genre: "Literary Mystery",
  description: "Short book-card description.",
  longDescription: "Longer detail-page description.",
  buyLink: "#",
  detailLink: "book-detail.html?book=the-last-lantern",
  coverImage: "assets/covers/the-last-lantern.svg"
}
```

## Replace Cover Images

Put new cover files in `assets/covers/`, then update the `coverImage` path in `js/main.js`.

## Connect Forms

The newsletter and contact forms are front-end layouts. Connect them to a service such as Formspree, Netlify Forms, Mailchimp, ConvertKit, or your own email handler when you are ready.
