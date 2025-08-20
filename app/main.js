const panoramaImage = new PANOLENS.ImagePanorama("images/data-center-360-new.png");
const imageContainer = document.querySelector(".image-container");

const infospot = new PANOLENS.Infospot(350, PANOLENS.DataImage.Info);
infospot.position.set(2000, -500, -3000);
infospot.addHoverElement(document.getElementById('desc-container'), 200);

// Info KVM
const infospot2 = new PANOLENS.Infospot(450, PANOLENS.DataImage.Info);
infospot2.position.set(-3400, 500, -5000);
infospot2.addHoverElement(document.getElementById('desc-kvm'), 200);

// Info Switch
const infospot3 = new PANOLENS.Infospot(450, PANOLENS.DataImage.Info);
infospot3.position.set(-3400, 5000, -5000);
infospot3.addHoverElement(document.getElementById('desc-switch'), 200);

// Info Server
const infospot4 = new PANOLENS.Infospot(450, PANOLENS.DataImage.Info);
infospot4.position.set(-3600, -6500, -5000);
infospot4.addHoverElement(document.getElementById('desc-server'), 200);

// const servers = [
//   {
//   img: "./images/items/SERVER-1.OTKA.png",
//   title: "STYRE SERVER-1",
//   text: "Styre, server solusi monitoring yang memantau kinerja dan status perangkat IT di instansi atau organisasi.",
//   link: "https://styre.dev.otka.co.id/d/cae0683f-4e39-4994-b725-eb539cac0d20/perangkat-2?orgId=1"
// },
// {
//   img: "./images/items/SERVER-2.OTKA.png",
//   title: "STYRE SERVER-2",
//   text: "Server generasi terbaru untuk manajemen infrastruktur dan pemantauan real-time perangkat IT.",
//   link: "https://styre.dev.otka.co.id/d/cae0683f-4e39-4994-b725-eb539cac0d20/perangkat-2?orgId=1&var-Hypervisor=SERVER-2.OTKA"
// },
// {
//   img: "./images/items/SERVER-3.OTKA.png",
//   title: "STYRE SERVER-3",
//   text: "Server performa tinggi untuk aplikasi data center skala besar dengan redundansi penuh.",
//   link: "https://styre.dev.otka.co.id/d/cae0683f-4e39-4994-b725-eb539cac0d20/perangkat-2?orgId=1&var-Hypervisor=SERVER-3.OTKA"
// },
// ];

// let currIndex = 0;

// function updatePanel(i){
//   const data = servers[i];

//   document.querySelector("#desc-server #server-img").src = data.img;
//   document.querySelector("#desc-server #server-title").textContent = data.title;

//   // ganti teks pertama dalam #server-text, simpan link yang sudah ada
//   const textBox = document.querySelector("#desc-server #server-text");
//   const linkEl = textBox.querySelector("a#server-link");
//   // kosongkan lalu susun ulang konten: teks + spasi + link
//   textBox.textContent = data.text + " ";
//   textBox.appendChild(linkEl);
//   linkEl.href = data.link;
// }

// document.querySelector("#desc-server .change-server").addEventListener("click", (e)=>{
//   e.stopPropagation(); // biar klik tidak diteruskan ke canvas Panolens
//   currentIndex = (currentIndex + 1) % servers.length;
//   updatePanel(currentIndex);
// });

// (opsional) inisialisasi konten agar konsisten dengan indeks awal
// updatePanel(currentIndex);
// document.querySelector(".change-server").addEventListener("click", function() {
//   currentIndex = (currentIndex + 1) % servers.length; // looping
//   document.querySelector("#desc-server server-img").src = servers[currentIndex].img;
//   document.querySelector("#desc-server server-title").textContent = servers[currentIndex].title;
//   document.querySelector("#desc-server server-text").childNodes[0].textContent = servers[currentIndex].text + " ";
//   document.querySelector("#desc-server server-link").href = servers[currentIndex].link;
// })



// Info Storage
const infospot5 = new PANOLENS.Infospot(450, PANOLENS.DataImage.Info);
infospot5.position.set(-3600, -7800, -5000);
infospot5.addHoverElement(document.getElementById('desc-storage'), 200);

// Info PAC-In-row
const infospot6 = new PANOLENS.Infospot(450, PANOLENS.DataImage.Info);
infospot6.position.set(-200, -1000, -5000);
infospot6.addHoverElement(document.getElementById('desc-pac-inrow'), 200);


const viewer = new PANOLENS.Viewer({
  container: imageContainer,
  autoRotate: false,
  autoRotateSpeed: 0.5,
  controlBar: false,
});

panoramaImage.add(infospot);
panoramaImage.add(infospot2); // KVM
panoramaImage.add(infospot3); // Switch
panoramaImage.add(infospot4); // Server
panoramaImage.add(infospot5); // Storage
panoramaImage.add(infospot6); // PAC-Inrow

viewer.add(panoramaImage);