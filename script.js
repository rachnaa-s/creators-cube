const exploreBtn = document.getElementById("exploreBtn");
const hero = document.getElementById("hero");
const categorySection = document.getElementById("categorySection");
const feed = document.getElementById("feed");
const sheet = document.getElementById("sheet");
const backdrop = document.getElementById("backdrop");
const connectBtn = document.getElementById("connectBtn");
const saveBtn = document.getElementById("saveBtn");
const sheetBack = document.getElementById("sheetBack");
const cardsContainer = document.getElementById("cardsContainer");



exploreBtn.addEventListener("click", function(){
  document.getElementById("vibes").scrollIntoView({
    behavior: "smooth"
  });
});


const categories = [
{ name:"Food", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
{ name:"Tech", img:"https://images.unsplash.com/photo-1518770660439-4636190af475" }
];

const data = {
Food:[
{
name:"Rahul 'The Foodie'",
desc:"Street food explorer and campus blogger.",
match:"95%",
tags:["Food","Travel","Student"],
followers:"12k Followers",
reach:"High Reach",
img:"images/f8.avif",
gallery:[
"images/f11.jpg",
"images/f12.jpg",
"images/f13.jpg"
]
},
{
name:"Aman 'Street Bites'",
desc:"Local street food reviewer & reel creator.",
match:"92%",
tags:["Food","Reels","Campus"],
followers:"18k Followers",
reach:"Viral Reels",
img:"images/f9.avif",
gallery:[
"images/f14.jpg",
"images/f15.jpg",
"images/f16.jpg"
]
}
]
};



document.querySelectorAll(".vibe-card").forEach(card=>{
  card.onclick=()=>{
;    const category=card.dataset.category;
    loadCards(category);
   window.scrollTo({
  top: document.getElementById("cardsSection").offsetTop,
  behavior: "auto"
});

  };
});

function loadCards(category){

  cardsContainer.innerHTML="";

  (data[category]||[]).forEach(profile=>{

    const card=document.createElement("div");
    card.className="block-card";

    card.innerHTML=`
      <div class="block-img">
        <img src="${profile.img}">
      </div>

      <div class="block-content">
        <span class="category">CREATOR</span>
        <h2>${profile.name}</h2>
        <p>${profile.desc}</p>
        <a href="#">View Profile →</a>
      </div>
    `;

    card.onclick=()=>openSheet(profile);

    cardsContainer.appendChild(card);

  });
}


function openSheet(profile){

  document.getElementById("sheetName").innerText = profile.name;
  document.getElementById("sheetDesc").innerText = profile.desc;

  document.getElementById("sheetMatch").innerText =
    profile.match + " Match";

  document.getElementById("sheetTags").innerHTML =
    profile.tags.map(tag => `<span>${tag}</span>`).join("");

  document.getElementById("sheetStats").innerHTML =
    `${profile.followers} | ${profile.reach}`;

  document.getElementById("gallery").innerHTML =
    profile.gallery.map(img=>`<img src="${img}">`).join("");

  connectBtn.innerText="Connect";
  connectBtn.classList.remove("sent");

  connectBtn.onclick=()=>{
    connectBtn.innerText="Sent ✓";
    connectBtn.classList.add("sent");
    confetti({particleCount:70,spread:70});
  };

  sheet.classList.add("active");
  backdrop.classList.add("active");
}


backdrop.onclick=()=>{
  sheet.classList.remove("active");
  backdrop.classList.remove("active");
};
