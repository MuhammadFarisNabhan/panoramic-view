const panoramaImage = new PANOLENS.ImagePanorama("images/hd-data-center.jpg");
const imageContainer = document.querySelector(".image-container");

const viewer = new PANOLENS.Viewer({
  container: imageContainer,
  autoRotate: false,
  autoRotateSpeed: 0.3,
  controlBar: false,
});

viewer.add(panoramaImage);
