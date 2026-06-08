let dataWisata = [];

fetch("data/wisata.json")
.then(response => response.json())
.then(data => {
dataWisata = data;
});

function kirimPesan(){

const input =
document.getElementById("userInput");

const pesan =
input.value;

const chatbox =
document.getElementById("chatbox");

chatbox.innerHTML +=
`<div class="user">
${pesan}
</div>`;

let ditemukan = false;

for(let wisata of dataWisata){

if(
pesan.toLowerCase().includes(
wisata.nama.toLowerCase()
)
){

chatbox.innerHTML += `
<div class="bot">

<h3>${wisata.nama}</h3>

<p>${wisata.deskripsi}</p>

<img src="${wisata.foto}">

<br><br>

<a href="${wisata.maps}" target="_blank">
Lihat Lokasi
</a>

</div>
`;

ditemukan = true;
break;

}

}

if(!ditemukan){

chatbox.innerHTML += `
<div class="bot">
Maaf, data wisata belum tersedia.
</div>
`;

}

input.value="";

chatbox.scrollTop =
chatbox.scrollHeight;

}