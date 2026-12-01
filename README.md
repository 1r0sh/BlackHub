# BlackHub

<img width="1655" height="941" alt="Screenshot 2026-12-02 at 00 22 46" src="https://github.com/user-attachments/assets/457c61d1-7bd7-42d3-944f-9d5973edcc1e" />

Local LAN video library with password-protected access.

## Video service
- 20 videos per page with server-side pagination.
- Independent FFmpeg JPEG thumbnails, cached under `storage/thumbnails`.
- Videos are stored only once under `videos/`; categories are metadata, not folders.
- A video can belong to multiple categories without duplicating the file.
- Category list is defined once in `storage/data/categories.json` and shown automatically in the top category bar.
- Category assignments are edited from the site using the subtle `•••` control on a video card (or on the watch page).
- Assignments are stored in `storage/data/video-meta.json`.

### Defining categories
Edit `storage/data/categories.json` once, for example:

```json
[
  "Action",
  "Comedy",
  "Crime",
  "Drama",
  "Thriller",
  "Documentary"
]
```

Restart the server after changing the category list.

### Existing folder-organized videos
The server scans `videos/` recursively. If an old video is inside a folder whose name matches a configured category, that folder name is imported as the video's initial category once. After that, category membership is controlled by metadata and does not depend on the folder name.

### Thumbnails
Run `node generate-thumbnails.js` to pre-generate thumbnails for all existing videos. New thumbnails are also generated automatically when requested.

## Run

```bash
npm start
```

Then open `http://localhost:3000` from the Mac or another device on the same LAN using the Mac's LAN IP.

FFmpeg is required for thumbnail generation.


## Video Unlock
- The Video service is locked until the local password is entered.
- Before unlock, the Video page is blurred and no video/category data is requested from the server.
- Video APIs, thumbnails, and video streaming also require the unlock session.
- The password is stored as plain text in `storage/data/config.json` under `videoPassword` (default: `1234`). Change it there and restart the server.
- This is intentionally lightweight protection for casual/LAN access, not strong security against a technically skilled user.
