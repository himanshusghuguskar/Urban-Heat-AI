// ===============================
// Urban Heat AI Dashboard
// script.js
// ===============================

// ---------- Animated Counter ----------
function animateCounter(id, target, duration = 1500) {
    const element = document.getElementById(id);
    if (!element) return;

    let start = 0;
    const increment = target / (duration / 20);

    const timer = setInterval(() => {
        start += increment;

        if (start >= target) {
            start = target;
            clearInterval(timer);
        }

        element.innerText = Math.floor(start).toString().padStart(2, "0");

    }, 20);
}

animateCounter("hotspotCount", 3);
animateCounter("criticalCount", 3);

// ========================================
// Leaflet Map
// ========================================

const map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution:'© OpenStreetMap'
}
).addTo(map);

// Heat locations

const hotspots = [

{
city:"Delhi",
lat:28.61,
lng:77.20,
temp:48.2,
color:"#ef4444",
radius:60000
},

{
city:"Nagpur",
lat:21.14,
lng:79.08,
temp:46.8,
color:"#f97316",
radius:45000
},

{
city:"Ahmedabad",
lat:23.02,
lng:72.57,
temp:45.9,
color:"#facc15",
radius:50000
},

{
city:"Hyderabad",
lat:17.38,
lng:78.48,
temp:43.5,
color:"#22c55e",
radius:40000
}

];

hotspots.forEach(point=>{

L.circle([point.lat,point.lng],{

color:point.color,
fillColor:point.color,
fillOpacity:.35,
radius:point.radius

})

.bindPopup(

"<b>"+point.city+"</b><br>Temperature : "+point.temp+" °C"

)

.addTo(map);

});

// ========================================
// BAR CHART
// ========================================

new Chart(

document.getElementById("barChart"),

{

type:"bar",

data:{

labels:[
"Delhi",
"Nagpur",
"Ahmedabad",
"Hyderabad",
"Pune"
],

datasets:[{

label:"Risk Score",

data:[96,90,82,65,55],

borderWidth:1

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:false
}

},

scales:{

y:{

beginAtZero:true

}

}

}

}

// ========================================
// LINE CHART
// ========================================

);

new Chart(

document.getElementById("lineChart"),

{

type:"line",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul"
],

datasets:[{

label:"Average Temperature",

data:[
29,
31,
34,
38,
42,
41,
39
],

tension:.4,

fill:false

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:"#ffffff"

}

}

},

scales:{

x:{

ticks:{

color:"#ffffff"

}

},

y:{

ticks:{

color:"#ffffff"

}

}

}

}

}

// ========================================
// PIE CHART
// ========================================

);

new Chart(

document.getElementById("pieChart"),

{

type:"pie",

data:{

labels:[

"Vegetation",
"Buildings",
"Roads",
"Water",
"Bare Soil"

],

datasets:[{

data:[
32,
28,
20,
8,
12
]

}]

},

options:{

responsive:true,

plugins:{

legend:{

position:"bottom",

labels:{

color:"#ffffff"

}

}

}

}

}

// ========================================
// RADAR CHART
// ========================================

);

new Chart(

document.getElementById("radarChart"),

{

type:"radar",

data:{

labels:[

"Vegetation",
"Humidity",
"Buildings",
"Population",
"Road Density",
"Temperature"

],

datasets:[{

label:"Prediction",

data:[

72,
84,
91,
80,
87,
96

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:"#ffffff"

}

}

},

scales:{

r:{

grid:{

color:"#444"

},

angleLines:{

color:"#555"

},

pointLabels:{

color:"#ffffff"

},

ticks:{

display:false

}

}

}

}

});

// =====================================
// Sidebar Active Menu
// =====================================

const menus = document.querySelectorAll(".sidebar li");

menus.forEach(item=>{

item.onclick=function(){

menus.forEach(i=>i.classList.remove("active"));

this.classList.add("active");

}

});

// =====================================
// Card Hover Animation
// =====================================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",e=>{

const x=e.offsetX/card.clientWidth*10;
const y=e.offsetY/card.clientHeight*10;

card.style.transform=`rotateX(${-y}deg) rotateY(${x}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0deg) rotateY(0deg)";

});

});

// =====================================
// Current Date in Navbar (optional)
// =====================================

const date = new Date();

console.log(
"Dashboard Loaded :",
date.toDateString()
);