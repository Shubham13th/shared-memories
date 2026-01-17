# Our Shared Memories 📸

A mobile-first, fully responsive static web application for sharing photos and videos using Google Drive as storage. Built with HTML, CSS, and vanilla JavaScript.

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for smartphones, tablets, and desktops
- 🎨 **Modern UI** - Clean, card-based design with smooth animations
- ⚡ **Lazy Loading** - Fast performance with on-demand image loading
- 👤 **"Shared By" Labels** - Automatic uploader name extraction from filenames
- 🔒 **No Backend Required** - Pure static site using Google Drive for storage
- 🚀 **Easy Deployment** - Deploy to Netlify or Vercel in minutes

## 🚀 Quick Start

### 1. Set Up Google Drive Folder

1. Create a new folder in Google Drive
2. Right-click the folder → Share
3. Add all group members with **Editor** access
4. Copy the folder sharing link
5. Update the link in `index.html` (line 19)

### 2. Add Photos and Videos

**Option A: Manual Upload (Recommended for Initial Setup)**

1. Upload files to your Google Drive folder
2. Get the file ID from the sharing link:
   - Right-click file → Get link
   - Copy ID from URL: `https://drive.google.com/file/d/FILE_ID/view`

3. Add to `script.js`:

```javascript
// For photos
photos.push({
  url: "https://drive.google.com/uc?id=YOUR_PHOTO_ID",
  name: "yourname_description"  // Optional
});

// For videos
videos.push({
  url: "https://drive.google.com/file/d/YOUR_VIDEO_ID/preview",
  name: "yourname_description"  // Optional
});
```

**Option B: Direct Upload via Website**

1. Click the "Upload Photo / Video" button on the website
2. Upload directly to Google Drive
3. Follow Option A to add the file to `script.js`

### 3. "Shared By" Labels (Optional)

Use the naming convention `name_description` for automatic labels:

- `rahul_beach.jpg` → Shows "Shared by Rahul"
- `priya_sunset.mp4` → Shows "Shared by Priya"
- `amit_birthday.jpg` → Shows "Shared by Amit"

## 📁 Project Structure

```
mahabaleshwar/
├── index.html      # Main HTML structure
├── style.css       # Mobile-first responsive styles
├── script.js       # Media rendering and lazy loading
└── README.md       # This file
```

## 🌐 Deployment

### Deploy to Netlify

1. Push code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave empty or `.`)
6. Click "Deploy site"

### Deploy to Vercel

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

## 🎨 Customization

### Change Colors

Edit CSS custom properties in `style.css`:

```css
:root {
  --primary-color: #2563eb;      /* Header background */
  --success-color: #22c55e;      /* Upload button */
  --bg-color: #f9fafb;           /* Page background */
}
```

### Modify Layout

- **Mobile**: 1-column grid (default)
- **Tablet** (640px+): 2-column grid
- **Desktop** (1024px+): 3-column grid

Edit breakpoints in `style.css` media queries.

## 📱 Browser Support

- ✅ Chrome (Android & Desktop)
- ✅ Safari (iOS & macOS)
- ✅ Firefox
- ✅ Edge
- ✅ Samsung Internet

## 🔧 Troubleshooting

### Images not loading?

- Verify the file is shared publicly or with your group
- Check the file ID is correct in `script.js`
- Ensure you're using the correct URL format:
  - Photos: `https://drive.google.com/uc?id=FILE_ID`
  - Videos: `https://drive.google.com/file/d/FILE_ID/preview`

### Videos not playing?

- Google Drive videos must be in supported formats (MP4, WebM)
- Large videos may take time to load
- Some videos may require Google account login

### "Shared By" not showing?

- Check filename format: `name_description.ext`
- Name must come before the first underscore
- Example: `john_vacation.jpg` ✅ | `vacation.jpg` ❌

## 📝 License

Free to use for personal projects.

## 💡 Future Enhancements

- [ ] Google Drive API integration for auto-fetching
- [ ] Progressive Web App (PWA) support
- [ ] Search and filter functionality
- [ ] Comments on photos/videos
- [ ] Like/reaction system

---

Made with ❤️ for our memories
