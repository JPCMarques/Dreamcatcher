# Dreamcatcher

An unofficial completionist guide and checklist for Disney Dreamlight Valley. It is a plain static site with no build step: open `index.html`, or serve the folder.

- `data/` holds all the content as plain text tables. Start here to correct or add items.
- `model.js` turns the tables into checklists and works out critter schedules and reset times.
- `app.js` draws the pages and saves progress in the browser.

An item's saved tick is tied to its name, so renaming an item clears that tick for visitors.

## Publishing

GitHub Pages: Settings, Pages, Deploy from a branch, then pick the branch that holds this site and `/ (root)`. Each push to that branch updates the site.

## Data license

Data in `data/` is adapted from the [Dreamlight Valley Wiki](https://dreamlightvalleywiki.com/) and shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Other sources are listed on the site's Sources page. Not affiliated with Disney or Gameloft.

Item icons in `icons/` come from the wiki, resized to 80px. The artwork is © Disney and Gameloft and is not covered by the data license. `data/icons.js` lists the files that exist.
