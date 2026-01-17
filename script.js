// Replace with your real Google Drive IDs
const videos = [
  "https://drive.google.com/file/d/VIDEO_ID/preview"
];

const photos = [
  "https://drive.google.com/uc?id=PHOTO_ID"
];

const videoGallery = document.getElementById("videoGallery");
const photoGallery = document.getElementById("photoGallery");

videos.forEach(link => {
  const iframe = document.createElement("iframe");
  iframe.src = link;
  iframe.height = "200";
  iframe.allow = "autoplay";
  iframe.loading = "lazy";
  videoGallery.appendChild(iframe);
});

photos.forEach(link => {
  const img = document.createElement("img");
  img.src = link;
  img.loading = "lazy";
  photoGallery.appendChild(img);
});
