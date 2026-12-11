# My Library

A simple web app to keep track of the books and movies you want to read or watch, and to rate and review the ones you have finished.

Built with plain HTML, CSS and JavaScript (no libraries), with a dark cinema look.

## Live demo

Add your link here after publishing, for example:
`https://your-username.github.io/my-library/`

## Features

- Add books and movies to a **To do** list
- Mark an item as done to move it to the **Completed** list (and move it back if you change your mind)
- Give completed items a **rating** (1 to 5) and write **notes**
- **Filter** the To do list by type (All, Book, Movie)
- **Search** the To do list by title
- **Trash**: deleted items go to the trash, where you can restore them. Items are permanently deleted after 10 days
- Your data is saved in the browser, so it is still there when you come back
- Responsive design that works on phones and computers

## How to use

1. Type a title, choose Book or Movie, and press **Add**.
2. Press **Mark as done** when you finish an item. It moves to **Completed**.
3. In Completed, choose a rating, write your notes, and press **Save**.
4. Press **Delete** to move an item to the trash. Open **Trash** to restore it.

## Run it on your computer

No installation is needed.

1. Download or clone this repository.
2. Open `index.html` in your browser.

## Project structure

```
my-library/
  index.html   the page structure
  style.css    the dark cinema design
  script.js    the logic (add, delete, filter, search, save)
  README.md    this file
```

## How it works

- An `Item` class describes each book or movie (type, title, done, rating, notes, and the time it was deleted).
- All items live in one array. The page is drawn from this array by `render()` (main lists) and `renderTrash()` (trash).
- Every change goes through one `update()` function: it saves to `localStorage`, then redraws the page.
- A deleted item is not removed right away. It gets a `deletedAt` time, and `cleanTrash()` removes items older than 10 days when the page opens.

## Technologies

- HTML5
- CSS3 (variables, Flexbox, Grid, responsive design)
- JavaScript (classes, DOM, events, `localStorage`)

## Notes

- Data is stored in each visitor's own browser (`localStorage`). It is not shared between devices or people, and clearing the browser data will delete it.

## Ideas for the future

- Add movie posters and book covers
- Show the rating as stars
- Sort items by title or date
- Export and import the list

## Author

Your name here: add your name and a link to your GitHub profile.
