// ===== FILE PICKER & UPLOAD FUNCTIONALITY =====

/**
 * Handle file selection from device
 */
function handleFileSelection(event) {
  const files = event.target.files;

  if (files.length === 0) return;

  // Show modal
  const modal = document.getElementById('previewModal');
  const fileCount = document.getElementById('fileCount');
  const filePreview = document.getElementById('filePreview');

  // Update file count
  fileCount.textContent = files.length;

  // Clear previous previews
  filePreview.innerHTML = '';

  // Generate previews
  Array.from(files).forEach(file => {
    const previewItem = document.createElement('div');
    previewItem.className = 'preview-item';

    if (file.type.startsWith('image/')) {
      // Image preview
      const img = document.createElement('img');
      img.src = URL.createObjectURL(file);
      img.alt = file.name;
      img.onload = () => URL.revokeObjectURL(img.src); // Clean up
      previewItem.appendChild(img);
    } else if (file.type.startsWith('video/')) {
      // Video preview
      const video = document.createElement('video');
      video.src = URL.createObjectURL(file);
      video.muted = true;
      video.onloadeddata = () => URL.revokeObjectURL(video.src); // Clean up
      previewItem.appendChild(video);
    } else {
      // Generic file icon
      const icon = document.createElement('div');
      icon.className = 'file-icon';
      icon.textContent = '📄';
      previewItem.appendChild(icon);
    }

    // Add filename
    const fileName = document.createElement('div');
    fileName.className = 'file-name';
    fileName.textContent = file.name;
    previewItem.appendChild(fileName);

    filePreview.appendChild(previewItem);
  });

  // Show modal
  modal.style.display = 'flex';
}

/**
 * Close modal
 */
function closeModal() {
  const modal = document.getElementById('previewModal');
  const fileInput = document.getElementById('fileInput');

  modal.style.display = 'none';
  fileInput.value = ''; // Reset file input
}

/**
 * Setup file picker event listeners
 */
function setupFilePicker() {
  const fileInput = document.getElementById('fileInput');
  const uploadBtn = document.querySelector('.upload-btn');
  const closeBtn = document.getElementById('closeModal');
  const cancelBtn = document.getElementById('cancelBtn');
  const modal = document.getElementById('previewModal');

  // File input change
  fileInput.addEventListener('change', handleFileSelection);

  // Keyboard accessibility for upload button
  uploadBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  // Close modal handlers
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });
}

// ===== CONFIGURATION =====
// Replace VIDEO_ID and PHOTO_ID with your actual Google Drive file IDs
// For "Shared By" labels, use filename format: "name_description.ext"
// Example: "rahul_beach.jpg" will show "Shared by Rahul"

// ===== MEDIA DATA =====
const videos = [
  // Example format:
  // { url: "https://drive.google.com/file/d/VIDEO_ID/preview", name: "rahul_trip" }
  // Add your video links here
];

const photos = [
  // Example format:
  // { url: "https://drive.google.com/uc?id=PHOTO_ID", name: "priya_sunset" }
  // Add your photo links here
];

// ===== UTILITY FUNCTIONS =====

/**
 * Extract uploader name from filename
 * Format: "name_description" → "Name"
 */
function extractSharedBy(filename) {
  if (!filename) return null;

  const parts = filename.split('_');
  if (parts.length < 2) return null;

  const name = parts[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * Create a media card element
 */
function createMediaCard(media, type) {
  const card = document.createElement('div');
  card.className = 'media-card';

  const wrapper = document.createElement('div');
  wrapper.className = `media-wrapper ${type}`;

  if (type === 'video') {
    const iframe = document.createElement('iframe');
    iframe.src = media.url;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.loading = 'lazy';
    iframe.setAttribute('allowfullscreen', '');
    iframe.className = 'lazy-load';

    // Handle load event
    iframe.addEventListener('load', () => {
      iframe.classList.add('loaded');
    });

    wrapper.appendChild(iframe);
  } else {
    const img = document.createElement('img');
    img.dataset.src = media.url;
    img.alt = media.name || 'Shared photo';
    img.className = 'lazy-load';

    // Handle load event
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });

    // Handle error
    img.addEventListener('error', () => {
      console.error('Failed to load image:', media.url);
      img.alt = 'Failed to load image';
    });

    wrapper.appendChild(img);
  }

  card.appendChild(wrapper);

  // Add "Shared By" label if name is provided
  const sharedBy = extractSharedBy(media.name);
  if (sharedBy) {
    const info = document.createElement('div');
    info.className = 'media-info';

    const label = document.createElement('p');
    label.className = 'shared-by';
    label.textContent = `Shared by ${sharedBy}`;

    info.appendChild(label);
    card.appendChild(info);
  }

  return card;
}

/**
 * Lazy loading using Intersection Observer
 */
function setupLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px'
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for browsers without IntersectionObserver
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

/**
 * Remove loading skeletons
 */
function removeLoadingSkeletons(container) {
  const skeletons = container.querySelectorAll('.loading-skeleton');
  skeletons.forEach(skeleton => skeleton.remove());
}

/**
 * Show empty state message
 */
function showEmptyState(emptyElementId) {
  const emptyElement = document.getElementById(emptyElementId);
  if (emptyElement) {
    emptyElement.style.display = 'block';
  }
}

// ===== RENDER GALLERIES =====

function renderGalleries() {
  const videoGallery = document.getElementById('videoGallery');
  const photoGallery = document.getElementById('photoGallery');

  // Remove loading skeletons
  removeLoadingSkeletons(videoGallery);
  removeLoadingSkeletons(photoGallery);

  // Render videos
  if (videos.length === 0) {
    showEmptyState('videoEmpty');
  } else {
    videos.forEach(video => {
      const card = createMediaCard(video, 'video');
      videoGallery.appendChild(card);
    });
  }

  // Render photos
  if (photos.length === 0) {
    showEmptyState('photoEmpty');
  } else {
    photos.forEach(photo => {
      const card = createMediaCard(photo, 'photo');
      photoGallery.appendChild(card);
    });
  }

  // Setup lazy loading for images
  setupLazyLoading();
}

// ===== INITIALIZE =====

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderGalleries);
} else {
  renderGalleries();
}

// ===== HOW TO ADD NEW MEDIA =====
/*
STEP 1: Upload your photo/video to the Google Drive folder

STEP 2: Get the file ID from Google Drive:
  - Right-click the file → Get link
  - Copy the ID from the URL
  - For photos: https://drive.google.com/file/d/FILE_ID/view
  - For videos: https://drive.google.com/file/d/FILE_ID/view

STEP 3: Add to the arrays above:

For VIDEOS:
videos.push({
  url: "https://drive.google.com/file/d/YOUR_VIDEO_ID/preview",
  name: "yourname_description"  // Optional: for "Shared by" label
});

For PHOTOS:
photos.push({
  url: "https://drive.google.com/uc?id=YOUR_PHOTO_ID",
  name: "yourname_description"  // Optional: for "Shared by" label
});

STEP 4: Save this file and refresh the page!

NAMING CONVENTION (Optional):
Use format "name_description" for the name field:
- "rahul_beach" → Shows "Shared by Rahul"
- "priya_sunset" → Shows "Shared by Priya"
- "amit_birthday" → Shows "Shared by Amit"
*/
