const camera = document.getElementById("camera");
const gallery = document.getElementById("gallery");

function openCamera(){ camera.click(); }
function openGallery(){ gallery.click(); }

camera.onchange = gallery.onchange = e => {
  sessionStorage.setItem("leafImage", URL.createObjectURL(e.target.files[0]));
  location.href = "analyze.html";
};
