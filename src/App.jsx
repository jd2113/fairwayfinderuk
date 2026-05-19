import { useState, useEffect } from "react";

const G="#1D9E75",GD="#0F6E56",GL="#E1F5EE",GM="#085041";

const fallbackCatalog={
  Drivers:[
    {id:"d1",brand:"TaylorMade",name:"Qi35 Driver",price:529,handicap:[0,36],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:92,forgiveness:88,control:72,feel:78},url:"https://www.americangolf.co.uk/search?q=taylormade+qi35+driver"},
    {id:"d2",brand:"TaylorMade",name:"Qi35 Max Driver",price:529,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:88,forgiveness:96,control:65,feel:74},url:"https://www.americangolf.co.uk/search?q=taylormade+qi35+max+driver"},
    {id:"d3",brand:"Callaway",name:"Elyte Driver",price:549,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:93,forgiveness:87,control:74,feel:78},url:"https://www.americangolf.co.uk/search?q=callaway+elyte+driver"},
    {id:"d4",brand:"Callaway",name:"Elyte Max Driver",price:549,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:88,forgiveness:95,control:65,feel:74},url:"https://www.americangolf.co.uk/search?q=callaway+elyte+max+driver"},
    {id:"d5",brand:"Titleist",name:"GT2 Driver",price:549,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:82,control:88,feel:90},url:"https://www.americangolf.co.uk/search?q=titleist+gt2+driver"},
    {id:"d6",brand:"Ping",name:"G440 Max Driver",price:509,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","distance"],stats:{distance:87,forgiveness:96,control:70,feel:78},url:"https://www.americangolf.co.uk/search?q=ping+g440+max+driver"},
    {id:"d7",brand:"Cobra",name:"Darkspeed X Driver",price:429,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:90,forgiveness:86,control:76,feel:76},url:"https://www.americangolf.co.uk/search?q=cobra+darkspeed+x+driver"},
    {id:"d8",brand:"Cobra",name:"Darkspeed Max Driver",price:429,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:86,forgiveness:94,control:65,feel:72},url:"https://www.americangolf.co.uk/search?q=cobra+darkspeed+max+driver"},
    {id:"d9",brand:"Mizuno",name:"ST-X 230 Driver",price:279,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:80,control:86,feel:88},url:"https://www.americangolf.co.uk/search?q=mizuno+st-x+230+driver"},
    {id:"d10",brand:"Srixon",name:"ZXi Driver",price:449,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:82,control:84,feel:82},url:"https://www.americangolf.co.uk/search?q=srixon+zxi+driver"},
    {id:"d11",brand:"Wilson",name:"Dynapwr Carbon Driver",price:299,handicap:[0,36],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:88,forgiveness:86,control:72,feel:74},url:"https://www.americangolf.co.uk/search?q=wilson+dynapwr+carbon+driver"},
  ],
  Woods:[
    {id:"w1",brand:"TaylorMade",name:"Qi35 Fairway",price:349,handicap:[0,36],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:88,forgiveness:84,control:76,feel:78},url:"https://www.americangolf.co.uk/search?q=taylormade+qi35+fairway"},
    {id:"w2",brand:"Callaway",name:"Elyte Fairway",price:349,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:90,forgiveness:82,control:80,feel:80},url:"https://www.americangolf.co.uk/search?q=callaway+elyte+fairway"},
    {id:"w3",brand:"Titleist",name:"TSR3 Fairway",price:329,handicap:[0,15],swingSpeed:["medium","fast"],style:["control","distance"],stats:{distance:87,forgiveness:76,control:92,feel:88},url:"https://www.americangolf.co.uk/search?q=titleist+tsr3+fairway"},
    {id:"w4",brand:"Ping",name:"G440 Fairway",price:309,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","distance"],stats:{distance:86,forgiveness:90,control:74,feel:78},url:"https://www.americangolf.co.uk/search?q=ping+g440+fairway"},
    {id:"w5",brand:"Cobra",name:"Darkspeed Fairway",price:299,handicap:[0,36],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:87,forgiveness:84,control:74,feel:74},url:"https://www.americangolf.co.uk/search?q=cobra+darkspeed+fairway"},
    {id:"w6",brand:"Mizuno",name:"ST-X 230 Fairway",price:269,handicap:[0,18],swingSpeed:["medium","fast"],style:["control","distance"],stats:{distance:86,forgiveness:78,control:88,feel:88},url:"https://www.americangolf.co.uk/search?q=mizuno+st-x+230+fairway"},
  ],
  Irons:[
    {id:"i1",brand:"TaylorMade",name:"Qi Max Irons",price:799,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:86,forgiveness:94,control:66,feel:72},url:"https://www.americangolf.co.uk/search?q=taylormade+qi+max+irons"},
    {id:"i2",brand:"TaylorMade",name:"P790 Irons 2025",price:1199,handicap:[0,12],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:76,control:88,feel:88},url:"https://www.americangolf.co.uk/search?q=taylormade+p790+irons+2025"},
    {id:"i3",brand:"Callaway",name:"Elyte Irons",price:849,handicap:[5,28],swingSpeed:["medium","fast"],style:["forgiving","distance"],stats:{distance:88,forgiveness:88,control:74,feel:78},url:"https://www.americangolf.co.uk/search?q=callaway+elyte+irons"},
    {id:"i4",brand:"Callaway",name:"Apex Ai200 Irons",price:999,handicap:[0,15],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:82,control:84,feel:86},url:"https://www.americangolf.co.uk/search?q=callaway+apex+ai200+irons"},
    {id:"i5",brand:"Titleist",name:"T100 Irons 2026",price:1249,handicap:[0,8],swingSpeed:["fast"],style:["control"],stats:{distance:78,forgiveness:68,control:96,feel:96},url:"https://www.americangolf.co.uk/search?q=titleist+t100+irons"},
    {id:"i6",brand:"Titleist",name:"T200 Irons",price:1149,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:87,forgiveness:80,control:86,feel:88},url:"https://www.americangolf.co.uk/search?q=titleist+t200+irons"},
    {id:"i7",brand:"Titleist",name:"T350 Irons",price:999,handicap:[5,28],swingSpeed:["medium","fast"],style:["forgiving","distance"],stats:{distance:86,forgiveness:88,control:76,feel:80},url:"https://www.americangolf.co.uk/search?q=titleist+t350+irons"},
    {id:"i8",brand:"Ping",name:"G440 Irons",price:879,handicap:[0,28],swingSpeed:["medium","fast"],style:["forgiving","control"],stats:{distance:84,forgiveness:90,control:78,feel:80},url:"https://www.americangolf.co.uk/search?q=ping+g440+irons"},
    {id:"i9",brand:"Cobra",name:"3DP X Irons",price:999,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:88,forgiveness:82,control:82,feel:80},url:"https://www.americangolf.co.uk/search?q=cobra+3dp+x+irons"},
    {id:"i10",brand:"Mizuno",name:"JPX 925 Hot Metal Irons",price:879,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:91,forgiveness:86,control:74,feel:82},url:"https://www.americangolf.co.uk/search?q=mizuno+jpx+925+hot+metal+irons"},
    {id:"i11",brand:"Mizuno",name:"Pro 245 Irons",price:1099,handicap:[0,12],swingSpeed:["medium","fast"],style:["control","feel"],stats:{distance:80,forgiveness:74,control:92,feel:96},url:"https://www.americangolf.co.uk/search?q=mizuno+pro+245+irons"},
    {id:"i12",brand:"Srixon",name:"ZXi4 Irons",price:899,handicap:[5,28],swingSpeed:["medium","fast"],style:["forgiving","distance"],stats:{distance:86,forgiveness:88,control:76,feel:82},url:"https://www.americangolf.co.uk/search?q=srixon+zxi4+irons"},
    {id:"i13",brand:"Wilson",name:"D9 Irons",price:499,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:84,forgiveness:92,control:66,feel:70},url:"https://www.americangolf.co.uk/search?q=wilson+d9+irons"},
  ],
  Hybrids:[
    {id:"h1",brand:"TaylorMade",name:"Qi35 Rescue",price:299,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","distance"],stats:{distance:86,forgiveness:92,control:72,feel:76},url:"https://www.americangolf.co.uk/search?q=taylormade+qi35+rescue"},
    {id:"h2",brand:"Callaway",name:"Elyte Hybrid",price:279,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","forgiving"],stats:{distance:88,forgiveness:84,control:78,feel:80},url:"https://www.americangolf.co.uk/search?q=callaway+elyte+hybrid"},
    {id:"h3",brand:"Titleist",name:"GT Hybrid",price:299,handicap:[0,18],swingSpeed:["medium","fast"],style:["control","distance"],stats:{distance:85,forgiveness:78,control:88,feel:86},url:"https://www.americangolf.co.uk/search?q=titleist+gt+hybrid"},
    {id:"h4",brand:"Ping",name:"G440 Hybrid",price:259,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","distance"],stats:{distance:85,forgiveness:92,control:72,feel:76},url:"https://www.americangolf.co.uk/search?q=ping+g440+hybrid"},
    {id:"h5",brand:"Cobra",name:"Darkspeed Hybrid",price:249,handicap:[0,36],swingSpeed:["slow","medium"],style:["forgiving","distance"],stats:{distance:84,forgiveness:90,control:70,feel:72},url:"https://www.americangolf.co.uk/search?q=cobra+darkspeed+hybrid"},
    {id:"h6",brand:"Mizuno",name:"CLK Hybrid",price:189,handicap:[0,20],swingSpeed:["medium","fast"],style:["control"],stats:{distance:83,forgiveness:78,control:86,feel:88},url:"https://www.americangolf.co.uk/search?q=mizuno+clk+hybrid"},
    {id:"h7",brand:"Srixon",name:"ZXi Hybrid",price:219,handicap:[0,18],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:86,forgiveness:80,control:82,feel:80},url:"https://www.americangolf.co.uk/search?q=srixon+zxi+hybrid"},
  ],
  Wedges:[
    {id:"we1",brand:"Titleist",name:"Vokey SM10 Wedge",price:159,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["control"],stats:{distance:68,forgiveness:72,control:98,feel:96},url:"https://www.americangolf.co.uk/search?q=titleist+vokey+sm10+wedge"},
    {id:"we2",brand:"Cleveland",name:"RTX 6 ZipCore Wedge",price:139,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["control"],stats:{distance:70,forgiveness:78,control:95,feel:90},url:"https://www.americangolf.co.uk/search?q=cleveland+rtx6+zipcore+wedge"},
    {id:"we3",brand:"Cleveland",name:"CBX4 Zipcore Wedge",price:129,handicap:[10,36],swingSpeed:["slow","medium"],style:["forgiving","control"],stats:{distance:72,forgiveness:84,control:88,feel:84},url:"https://www.americangolf.co.uk/search?q=cleveland+cbx4+zipcore+wedge"},
    {id:"we4",brand:"TaylorMade",name:"MG4 Wedge",price:149,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["control"],stats:{distance:70,forgiveness:76,control:92,feel:86},url:"https://www.americangolf.co.uk/search?q=taylormade+mg4+wedge"},
    {id:"we5",brand:"Callaway",name:"Jaws Raw Wedge",price:149,handicap:[0,24],swingSpeed:["medium","fast"],style:["control"],stats:{distance:70,forgiveness:74,control:94,feel:88},url:"https://www.americangolf.co.uk/search?q=callaway+jaws+raw+wedge"},
    {id:"we6",brand:"Ping",name:"Glide 4.0 Wedge",price:134,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","control"],stats:{distance:72,forgiveness:84,control:88,feel:82},url:"https://www.americangolf.co.uk/search?q=ping+glide+4.0+wedge"},
    {id:"we7",brand:"Mizuno",name:"T24 Wedge",price:144,handicap:[0,15],swingSpeed:["medium","fast"],style:["control"],stats:{distance:68,forgiveness:70,control:96,feel:94},url:"https://www.americangolf.co.uk/search?q=mizuno+t24+wedge"},
    {id:"we8",brand:"Srixon",name:"ZX MkII Wedge",price:119,handicap:[0,20],swingSpeed:["medium","fast"],style:["control"],stats:{distance:68,forgiveness:72,control:92,feel:88},url:"https://www.americangolf.co.uk/search?q=srixon+zx+mkii+wedge"},
  ],
  Putters:[
    {id:"p1",brand:"Titleist",name:"Scotty Cameron Phantom X",price:399,handicap:[0,18],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:78,control:96,feel:96},url:"https://www.americangolf.co.uk/search?q=scotty+cameron+phantom+x+putter"},
    {id:"p2",brand:"TaylorMade",name:"Spider Tour ZT",price:329,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","control"],stats:{distance:60,forgiveness:92,control:88,feel:84},url:"https://www.americangolf.co.uk/search?q=taylormade+spider+tour+zt+putter"},
    {id:"p3",brand:"Callaway",name:"Odyssey White Hot OG",price:149,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving"],stats:{distance:60,forgiveness:88,control:82,feel:90},url:"https://www.americangolf.co.uk/search?q=odyssey+white+hot+og+putter"},
    {id:"p4",brand:"Callaway",name:"Odyssey Red Seven X",price:219,handicap:[0,24],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:82,control:90,feel:88},url:"https://www.americangolf.co.uk/search?q=odyssey+red+seven+x+putter"},
    {id:"p5",brand:"Ping",name:"G Le3 Anser Putter",price:189,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["control"],stats:{distance:60,forgiveness:80,control:92,feel:88},url:"https://www.americangolf.co.uk/search?q=ping+g+le3+anser+putter"},
    {id:"p6",brand:"Ping",name:"Tyne 4 Putter",price:219,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","control"],stats:{distance:60,forgiveness:88,control:88,feel:86},url:"https://www.americangolf.co.uk/search?q=ping+tyne+4+putter"},
    {id:"p7",brand:"Cleveland",name:"Frontline Elite Putter",price:149,handicap:[5,36],swingSpeed:["slow","medium"],style:["forgiving"],stats:{distance:60,forgiveness:90,control:82,feel:84},url:"https://www.americangolf.co.uk/search?q=cleveland+frontline+elite+putter"},
    {id:"p8",brand:"Wilson",name:"Infinite Putter",price:89,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving"],stats:{distance:60,forgiveness:86,control:78,feel:80},url:"https://www.americangolf.co.uk/search?q=wilson+infinite+putter"},
  ],
  Balls:[
    {id:"b1",brand:"Titleist",name:"Pro V1",price:52,handicap:[0,18],swingSpeed:["medium","fast"],style:["control","distance"],stats:{distance:88,forgiveness:80,control:96,feel:94},url:"https://www.americangolf.co.uk/search?q=titleist+pro+v1+golf+balls"},
    {id:"b2",brand:"Titleist",name:"Pro V1x",price:52,handicap:[0,18],swingSpeed:["fast"],style:["distance","control"],stats:{distance:92,forgiveness:78,control:94,feel:90},url:"https://www.americangolf.co.uk/search?q=titleist+pro+v1x+golf+balls"},
    {id:"b3",brand:"TaylorMade",name:"TP5 Balls",price:45,handicap:[0,24],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:80,control:92,feel:88},url:"https://www.americangolf.co.uk/search?q=taylormade+tp5+golf+balls"},
    {id:"b4",brand:"Callaway",name:"Chrome Tour Balls",price:49,handicap:[0,24],swingSpeed:["medium","fast"],style:["control","distance"],stats:{distance:87,forgiveness:82,control:92,feel:90},url:"https://www.americangolf.co.uk/search?q=callaway+chrome+tour+golf+balls"},
    {id:"b5",brand:"Callaway",name:"Chrome Soft Balls",price:44,handicap:[0,28],swingSpeed:["medium","fast"],style:["forgiving","control"],stats:{distance:86,forgiveness:84,control:90,feel:92},url:"https://www.americangolf.co.uk/search?q=callaway+chrome+soft+golf+balls"},
    {id:"b6",brand:"Callaway",name:"Supersoft Balls",price:22,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving"],stats:{distance:78,forgiveness:92,control:72,feel:86},url:"https://www.americangolf.co.uk/search?q=callaway+supersoft+golf+balls"},
    {id:"b7",brand:"Srixon",name:"Z-Star XV Balls",price:42,handicap:[0,20],swingSpeed:["medium","fast"],style:["distance","control"],stats:{distance:90,forgiveness:80,control:90,feel:86},url:"https://www.americangolf.co.uk/search?q=srixon+z-star+xv+golf+balls"},
    {id:"b8",brand:"Srixon",name:"Soft Feel Balls",price:18,handicap:[12,36],swingSpeed:["slow","medium"],style:["forgiving"],stats:{distance:76,forgiveness:90,control:70,feel:84},url:"https://www.americangolf.co.uk/search?q=srixon+soft+feel+golf+balls"},
  ],
  Gloves:[
    {id:"g1",brand:"FootJoy",name:"StaSof Glove",price:22,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["control","forgiving"],stats:{distance:60,forgiveness:80,control:92,feel:94},url:"https://www.americangolf.co.uk/search?q=footjoy+stasof+glove"},
    {id:"g2",brand:"FootJoy",name:"Pure Touch Glove",price:28,handicap:[0,18],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:78,control:94,feel:96},url:"https://www.americangolf.co.uk/search?q=footjoy+pure+touch+glove"},
    {id:"g3",brand:"TaylorMade",name:"Tour Preferred Glove",price:19,handicap:[0,24],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:78,control:90,feel:92},url:"https://www.americangolf.co.uk/search?q=taylormade+tour+preferred+glove"},
    {id:"g4",brand:"Callaway",name:"Dawn Patrol Glove",price:14,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving"],stats:{distance:60,forgiveness:85,control:82,feel:80},url:"https://www.americangolf.co.uk/search?q=callaway+dawn+patrol+glove"},
    {id:"g5",brand:"Ping",name:"Sport Tour Glove",price:18,handicap:[0,24],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:80,control:88,feel:86},url:"https://www.americangolf.co.uk/search?q=ping+sport+tour+glove"},
    {id:"g6",brand:"Titleist",name:"Players Flex Glove",price:18,handicap:[0,20],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:78,control:90,feel:90},url:"https://www.americangolf.co.uk/search?q=titleist+players+flex+glove"},
  ],
  Bags:[
    {id:"ba1",brand:"Titleist",name:"Players 4 StaDry Bag",price:249,handicap:[0,18],swingSpeed:["medium","fast"],style:["control"],stats:{distance:60,forgiveness:75,control:90,feel:88},url:"https://www.americangolf.co.uk/search?q=titleist+players+4+stadry+bag"},
    {id:"ba2",brand:"TaylorMade",name:"FlexTech Stand Bag",price:139,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","distance"],stats:{distance:60,forgiveness:80,control:82,feel:80},url:"https://www.americangolf.co.uk/search?q=taylormade+flextech+stand+bag"},
    {id:"ba3",brand:"Callaway",name:"Fairway C Stand Bag",price:119,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving"],stats:{distance:60,forgiveness:82,control:80,feel:78},url:"https://www.americangolf.co.uk/search?q=callaway+fairway+c+stand+bag"},
    {id:"ba4",brand:"Ping",name:"Hoofer Lite Stand Bag",price:189,handicap:[0,24],swingSpeed:["medium","fast"],style:["control","forgiving"],stats:{distance:60,forgiveness:80,control:86,feel:84},url:"https://www.americangolf.co.uk/search?q=ping+hoofer+lite+stand+bag"},
    {id:"ba5",brand:"Motocaddy",name:"M-Tech Cart Bag",price:129,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving","control"],stats:{distance:60,forgiveness:80,control:85,feel:82},url:"https://www.americangolf.co.uk/search?q=motocaddy+m-tech+cart+bag"},
    {id:"ba6",brand:"Motocaddy",name:"HydroFlex Stand Bag",price:159,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving"],stats:{distance:60,forgiveness:82,control:83,feel:80},url:"https://www.americangolf.co.uk/search?q=motocaddy+hydroflex+stand+bag"},
    {id:"ba7",brand:"Ogio",name:"Alpha Convoy 514 Cart Bag",price:159,handicap:[0,36],swingSpeed:["slow","medium","fast"],style:["forgiving"],stats:{distance:60,forgiveness:84,control:80,feel:80},url:"https://www.americangolf.co.uk/search?q=ogio+alpha+convoy+514+cart+bag"},
  ]
};

const categories=Object.keys(fallbackCatalog);
const budgetRanges={"Under £100":[0,100],"£100–£300":[100,300],"£300–£600":[300,600],"£600+":[600,9999]};
const handicapToRange=h=>h==="beginner"?[19,36]:h==="mid"?[10,18]:[0,9];
const statColor=v=>v>=88?"#1D9E75":v>=72?"#378ADD":v>=55?"#BA7517":"#E24B4A";
const statKeys=["distance","forgiveness","control","feel"];
const statLabels={distance:"Distance",forgiveness:"Forgiveness",control:"Control",feel:"Feel"};

const features=[
  {icon:"ti-adjustments-horizontal",title:"Personalised to you",desc:"Matched to your handicap, swing speed and budget"},
  {icon:"ti-trophy",title:"Top UK brands",desc:"TaylorMade, Callaway, Titleist, Ping and more"},
  {icon:"ti-shopping-bag",title:"Buy with confidence",desc:"Direct links to trusted UK retailers"},
];
const heroStats=[{value:"9",label:"Categories"},{value:"100+",label:"Products"},{value:"15+",label:"Brands"}];
const testimonials=[
  {name:"James R.",hcp:"Handicap 14",quote:"Found the perfect irons in under 2 minutes."},
  {name:"Sarah M.",hcp:"Handicap 22",quote:"Finally a tool that explains forgiveness for my game."},
  {name:"Tom K.",hcp:"Handicap 4",quote:"Great for comparing wedges without trawling forums."},
];

function useIsMobile(){
  const[mob,setMob]=useState(window.innerWidth<500);
  useEffect(()=>{const h=()=>setMob(window.innerWidth<500);window.addEventListener("resize",h);return()=>window.removeEventListener("resize",h);},[]);
  return mob;
}

function parseAirtableRecords(records){
  const cat={};categories.forEach(c=>cat[c]=[]);
  records.forEach(r=>{
    const f=r.fields;
    if(!f.category||!cat[f.category])return;
    cat[f.category].push({
      id:r.id,brand:f.brand||"",name:f.name||"",price:f.price||0,
      handicap:[f.handicap_min??0,f.handicap_max??36],
      swingSpeed:f.swing_speed?f.swing_speed.split(",").map(s=>s.trim()):["slow","medium","fast"],
      style:f.style?f.style.split(",").map(s=>s.trim()):["distance"],
      stats:{distance:f.distance||70,forgiveness:f.forgiveness||70,control:f.control||70,feel:f.feel||70},
      url:f.affiliate_url||"#",image:f.image_url||null,
    });
  });
  return cat;
}

function NavBar({onHome,onCompare,compareCount,onBag,bagCount,isMobile}){
  return(
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderBottom:"0.5px solid #e0e0e0",marginBottom:"1.5rem"}}>
      <button onClick={onHome} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer",padding:0}}>
        <div style={{width:32,height:32,borderRadius:8,background:GL,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <i className="ti ti-golf" style={{fontSize:18,color:G}}/>
        </div>
        <div style={{textAlign:"left"}}>
          <div style={{fontSize:13,fontWeight:500}}>FairwayFinder UK</div>
          <div style={{fontSize:10,color:GD}}>Golf equipment comparison</div>
        </div>
      </button>
      <div style={{display:"flex",gap:6}}>
        {compareCount>0&&(
          <button onClick={onCompare} style={{width:36,height:36,borderRadius:8,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",background:compareCount===2?G:"#f5f5f5",color:compareCount===2?"#fff":"#333",border:compareCount===2?"none":"1px solid #ddd",position:"relative"}}>
            <i className="ti ti-columns" style={{fontSize:16}}/>
            <span style={{position:"absolute",top:-4,right:-4,width:16,height:16,borderRadius:"50%",background:"#E24B4A",color:"#fff",fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:500}}>{compareCount}</span>
          </button>
        )}
        {bagCount>0&&(
          <button onClick={onBag} style={{width:36,height:36,borderRadius:8,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",background:G,color:"#fff",border:"none",position:"relative"}}>
            <i className="ti ti-shopping-bag" style={{fontSize:16}}/>
            <span style={{position:"absolute",top:-4,right:-4,width:16,height:16,borderRadius:"50%",background:"#fff",color:GM,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:500}}>{bagCount}</span>
          </button>
        )}
      </div>
    </div>
  );
}

function StatBar({label,value,other}){
  const c=other!==undefined?(value>other?G:value<other?"#E24B4A":"#888"):statColor(value);
  return(
    <div style={{marginBottom:7}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#666",marginBottom:2}}>
        <span>{label}</span>
        <span style={{fontWeight:500,color:c}}>{value}{other!==undefined&&value!==other&&<span style={{fontSize:10}}>{value>other?" ▲":" ▼"}</span>}</span>
      </div>
      <div style={{height:4,borderRadius:2,background:"#eee"}}>
        <div style={{height:"100%",width:`${value}%`,borderRadius:2,background:c}}/>
      </div>
    </div>
  );
}

function Badge({children,bg=GL,color=GM}){
  return <span style={{fontSize:11,fontWeight:500,background:bg,color,padding:"2px 8px",borderRadius:20}}>{children}</span>;
}

function WhyCard({quiz,item}){
  const r=[];
  if(quiz.style&&item.style.includes(quiz.style))r.push(`great for ${quiz.style}`);
  if(quiz.swingSpeed==="slow"&&item.stats.forgiveness>=88)r.push("high forgiveness");
  if(quiz.swingSpeed==="fast"&&item.stats.distance>=88)r.push("maximises distance");
  if(quiz.handicap==="beginner"&&item.stats.forgiveness>=88)r.push("ideal for beginners");
  if(quiz.handicap==="pro"&&item.stats.control>=88)r.push("tour-level control");
  if(!r.length)r.push("matches your profile");
  return <div style={{fontSize:11,color:GD,background:GL,borderRadius:6,padding:"5px 9px"}}><i className="ti ti-sparkles" style={{fontSize:11,marginRight:3}}/>{r.join(", ")}</div>;
}

function ClubCard({item,selected,onToggle,quiz,onAddCompare,inCompare,isMobile}){
  const score=Math.round((item.stats.distance+item.stats.forgiveness+item.stats.control+item.stats.feel)/4);
  return(
    <div onClick={()=>onToggle(item)} style={{background:"#fff",border:selected?`2px solid ${G}`:inCompare?"2px solid #378ADD":"1px solid #eee",borderRadius:14,padding:"1rem",cursor:"pointer",display:"flex",flexDirection:"column",gap:8,position:"relative"}}>
      {selected&&<div style={{position:"absolute",top:10,right:10,width:20,height:20,borderRadius:"50%",background:G,display:"flex",alignItems:"center",justifyContent:"center"}}><i className="ti ti-check" style={{fontSize:12,color:"#fff"}}/></div>}
      {item.image&&<img src={item.image} alt={item.name} style={{width:"100%",height:100,objectFit:"contain",borderRadius:8,background:"#f9f9f9"}}/>}
      <div>
        <div style={{fontSize:10,fontWeight:500,color:GD,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:1}}>{item.brand}</div>
        <div style={{fontWeight:500,fontSize:14,marginBottom:5,paddingRight:24}}>{item.name}</div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          <Badge>{item.style[0]}</Badge>
          <Badge bg="#f5f5f5" color="#666">{score}/100</Badge>
        </div>
      </div>
      {quiz&&<WhyCard quiz={quiz} item={item}/>}
      <div style={{borderTop:"1px solid #f0f0f0",paddingTop:8}}>
        <StatBar label="Distance" value={item.stats.distance}/>
        <StatBar label="Forgiveness" value={item.stats.forgiveness}/>
        <StatBar label="Control" value={item.stats.control}/>
        <StatBar label="Feel" value={item.stats.feel}/>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6}}>
        <span style={{fontSize:18,fontWeight:500,color:G}}>£{item.price}</span>
        <div style={{display:"flex",gap:5}}>
          <button onClick={e=>{e.stopPropagation();onAddCompare(item);}} style={{width:32,height:32,borderRadius:7,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",background:inCompare?"#E6F1FB":"#f5f5f5",color:inCompare?"#185FA5":"#666",border:"1px solid #ddd"}} title="Compare">
            <i className="ti ti-columns" style={{fontSize:13}}/>
          </button>
          <a href={item.url} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()} style={{display:"flex",alignItems:"center",gap:4,padding:"7px 12px",background:G,color:"#fff",borderRadius:7,fontSize:12,fontWeight:500,textDecoration:"none"}}>
            Buy <i className="ti ti-external-link" style={{fontSize:12}}/>
          </a>
        </div>
      </div>
    </div>
  );
}

function QuizOption({label,sub,active,onClick}){
  return(
    <button onClick={onClick} style={{padding:"14px 16px",borderRadius:10,fontSize:15,textAlign:"left",width:"100%",background:active?GL:"#fff",color:active?GM:"#1a1a1a",border:active?`1.5px solid ${G}`:"1px solid #ddd",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <div><div>{label}</div>{sub&&<div style={{fontSize:12,color:active?GD:"#888",marginTop:2}}>{sub}</div>}</div>
      {active&&<i className="ti ti-check" style={{fontSize:18,color:G,flexShrink:0,marginLeft:8}}/>}
    </button>
  );
}

function ComparePanel({items,onClose,onRemove}){
  const[a,b]=items;
  if(!a||!b)return null;
  const win=key=>a.stats[key]>b.stats[key]?"a":a.stats[key]<b.stats[key]?"b":"tie";
  const sA=Math.round((a.stats.distance+a.stats.forgiveness+a.stats.control+a.stats.feel)/4);
  const sB=Math.round((b.stats.distance+b.stats.forgiveness+b.stats.control+b.stats.feel)/4);
  const ov=sA>sB?"a":sA<sB?"b":"tie";
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.25rem"}}>
        <div style={{fontSize:18,fontWeight:500}}>Side by side</div>
        <button onClick={onClose} style={{padding:"7px 12px",fontSize:13,display:"flex",alignItems:"center",gap:4,background:"none",border:"1px solid #ddd",borderRadius:8,cursor:"pointer"}}>
          <i className="ti ti-arrow-left" style={{fontSize:13}}/> Back
        </button>
      </div>
      {ov!=="tie"&&<div style={{padding:"10px 14px",background:GL,border:`1px solid ${G}`,borderRadius:10,marginBottom:"1.25rem",display:"flex",alignItems:"center",gap:8,fontSize:13}}><i className="ti ti-trophy" style={{fontSize:16,color:G}}/><span style={{fontWeight:500,color:GM}}>{ov==="a"?a.brand+" "+a.name:b.brand+" "+b.name}</span><span style={{color:GD}}>wins overall ({ov==="a"?sA:sB} vs {ov==="a"?sB:sA})</span></div>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:"1.25rem"}}>
        {[a,b].map((item,idx)=>(
          <div key={item.id} style={{background:"#fff",border:"1px solid #eee",borderRadius:12,padding:"0.9rem",position:"relative"}}>
            {(idx===0?ov==="a":ov==="b")&&<div style={{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:G,color:"#fff",fontSize:10,fontWeight:500,padding:"2px 10px",borderRadius:20,whiteSpace:"nowrap"}}>Winner</div>}
            <button onClick={()=>onRemove(item.id)} style={{position:"absolute",top:8,right:8,background:"none",border:"none",cursor:"pointer",color:"#999",padding:2}}><i className="ti ti-x" style={{fontSize:13}}/></button>
            <div style={{fontSize:10,fontWeight:500,color:GD,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:1}}>{item.brand}</div>
            <div style={{fontWeight:500,fontSize:13,marginBottom:3,paddingRight:18}}>{item.name}</div>
            <div style={{fontSize:16,fontWeight:500,color:G,marginBottom:8}}>£{item.price}</div>
            <a href={item.url} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:4,padding:"7px",background:G,color:"#fff",borderRadius:7,fontSize:12,fontWeight:500,textDecoration:"none"}}>Buy <i className="ti ti-external-link" style={{fontSize:11}}/></a>
          </div>
        ))}
      </div>
      <div style={{borderRadius:12,overflow:"hidden",border:"1px solid #eee"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 72px 1fr",background:GL}}>
          <div style={{padding:"9px 12px",fontSize:11,fontWeight:500,color:GD}}>{a.brand}</div>
          <div style={{padding:"9px 0",fontSize:11,color:"#888",textAlign:"center"}}>Stat</div>
          <div style={{padding:"9px 12px",fontSize:11,fontWeight:500,color:"#185FA5",textAlign:"right"}}>{b.brand}</div>
        </div>
        {statKeys.map((key,i)=>{
          const w=win(key);
          return(
            <div key={key} style={{display:"grid",gridTemplateColumns:"1fr 72px 1fr",borderTop:"1px solid #f0f0f0",background:i%2===0?"#fff":"#fafafa"}}>
              <div style={{padding:"10px 12px",display:"flex",alignItems:"center",gap:6}}>
                <div style={{height:4,flex:1,borderRadius:2,background:"#eee",position:"relative"}}><div style={{position:"absolute",right:0,top:0,height:"100%",width:`${a.stats[key]}%`,borderRadius:2,background:w==="a"?G:w==="b"?"#E24B4A":"#999"}}/></div>
                <span style={{fontSize:13,fontWeight:500,minWidth:22,textAlign:"right",color:w==="a"?G:w==="b"?"#E24B4A":"#888"}}>{a.stats[key]}{w==="a"&&<span style={{fontSize:10}}> ▲</span>}</span>
              </div>
              <div style={{padding:"10px 0",fontSize:11,color:"#888",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center"}}>{statLabels[key]}</div>
              <div style={{padding:"10px 12px",display:"flex",alignItems:"center",gap:6,flexDirection:"row-reverse"}}>
                <div style={{height:4,flex:1,borderRadius:2,background:"#eee",position:"relative"}}><div style={{position:"absolute",left:0,top:0,height:"100%",width:`${b.stats[key]}%`,borderRadius:2,background:w==="b"?G:w==="a"?"#E24B4A":"#999"}}/></div>
                <span style={{fontSize:13,fontWeight:500,minWidth:22,color:w==="b"?G:w==="a"?"#E24B4A":"#888"}}>{b.stats[key]}{w==="b"&&<span style={{fontSize:10}}> ▲</span>}</span>
              </div>
            </div>
          );
        })}
        <div style={{display:"grid",gridTemplateColumns:"1fr 72px 1fr",borderTop:"1px solid #eee",background:GL}}>
          <div style={{padding:"10px 12px",fontSize:13,fontWeight:500,color:ov==="a"?GM:"#888"}}>{sA}/100 {ov==="a"&&"🏆"}</div>
          <div style={{padding:"10px 0",fontSize:11,color:"#888",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center"}}>Total</div>
          <div style={{padding:"10px 12px",fontSize:13,fontWeight:500,textAlign:"right",color:ov==="b"?GM:"#888"}}>{ov==="b"&&"🏆 "}{sB}/100</div>
        </div>
      </div>
      <div style={{marginTop:"0.75rem",padding:"10px 14px",background:"#f9f9f9",borderRadius:9,fontSize:13,color:"#666"}}>
        <i className="ti ti-info-circle" style={{fontSize:13,marginRight:5}}/>
        Price difference: <span style={{fontWeight:500,color:"#1a1a1a"}}>£{Math.abs(a.price-b.price)}</span>
        {a.price!==b.price&&<> — {a.price<b.price?a.brand+" "+a.name:b.brand+" "+b.name} is cheaper</>}
      </div>
    </div>
  );
}

export default function App(){
  const isMobile=useIsMobile();
  const[step,setStep]=useState("hero");
  const[quizStep,setQuizStep]=useState(0);
  const[quiz,setQuiz]=useState({handicap:"",swingSpeed:"",budget:"",style:""});
  const[activeCategory,setActiveCategory]=useState("Drivers");
  const[selected,setSelected]=useState({});
  const[showBag,setShowBag]=useState(false);
  const[compareItems,setCompareItems]=useState([]);
  const[showCompare,setShowCompare]=useState(false);
  const[catalog,setCatalog]=useState(null);
  const[dataSource,setDataSource]=useState("demo");

  useEffect(()=>{
    fetch("/.netlify/functions/products")
      .then(r=>r.ok?r.json():null)
      .then(data=>{
        if(data&&data.records&&data.records.length>0){
          setCatalog(parseAirtableRecords(data.records));
          setDataSource("live");
        } else {
          setCatalog(fallbackCatalog);
        }
      })
      .catch(()=>setCatalog(fallbackCatalog));
  },[]);

  const activeCatalog=catalog||fallbackCatalog;

  const getFiltered=cat=>{
    const[hMin,hMax]=handicapToRange(quiz.handicap);
    const[bMin,bMax]=budgetRanges[quiz.budget]||[0,9999];
    return(activeCatalog[cat]||[]).filter(item=>
      item.handicap[0]<=hMax&&item.handicap[1]>=hMin&&
      item.price>=bMin&&item.price<=bMax&&
      (!quiz.swingSpeed||item.swingSpeed.includes(quiz.swingSpeed))&&
      (!quiz.style||item.style.includes(quiz.style))
    );
  };

  const toggleSelect=item=>setSelected(s=>{const c={...s};c[item.id]?delete c[item.id]:c[item.id]=item;return c;});
  const toggleCompare=item=>setCompareItems(prev=>{
    const exists=prev.find(i=>i.id===item.id);
    if(exists)return prev.filter(i=>i.id!==item.id);
    if(prev.length>=2)return[prev[1],{...item,category:activeCategory}];
    return[...prev,{...item,category:activeCategory}];
  });
  const removeCompare=id=>setCompareItems(prev=>prev.filter(i=>i.id!==id));
  const selectedList=Object.values(selected);
  const setQ=(k,v)=>{setQuiz(q=>({...q,[k]:v}));setTimeout(()=>{if(quizStep<3)setQuizStep(s=>s+1);else setStep("results");},260);};
  const goHome=()=>{setStep("hero");setQuizStep(0);setQuiz({handicap:"",swingSpeed:"",budget:"",style:""});setSelected({});setShowBag(false);setCompareItems([]);setShowCompare(false);};

  const nav=<NavBar onHome={goHome} onCompare={()=>setShowCompare(true)} compareCount={compareItems.length} onBag={()=>setShowBag(true)} bagCount={selectedList.length} isMobile={isMobile}/>;
  const px=isMobile?"0.25rem 0 2rem":"0.5rem 0 2rem";

  if(showCompare&&compareItems.length===2)return <div style={{padding:px}}>{nav}<ComparePanel items={compareItems} onClose={()=>setShowCompare(false)} onRemove={removeCompare}/></div>;

  if(showBag){
    const total=selectedList.reduce((a,b)=>a+b.price,0);
    return(
      <div style={{padding:px}}>
        {nav}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.25rem",flexWrap:"wrap",gap:8}}>
          <div><div style={{fontSize:18,fontWeight:500}}>Your bag</div><div style={{fontSize:13,color:"#666",marginTop:2}}>{selectedList.length} item{selectedList.length!==1?"s":""} · £{total.toLocaleString()}</div></div>
          <button onClick={()=>setShowBag(false)} style={{padding:"7px 12px",fontSize:13,display:"flex",alignItems:"center",gap:4,background:"none",border:"1px solid #ddd",borderRadius:8,cursor:"pointer"}}><i className="ti ti-arrow-left" style={{fontSize:13}}/> Back</button>
        </div>
        {selectedList.length===0?(
          <div style={{padding:"3rem 1rem",textAlign:"center",border:"1px solid #eee",borderRadius:14,color:"#888"}}><i className="ti ti-shopping-cart" style={{fontSize:28,display:"block",marginBottom:8}}/>No items yet.</div>
        ):(
          <>
            {categories.map(cat=>{
              const items=selectedList.filter(i=>(activeCatalog[cat]||[]).find(c=>c.id===i.id));
              if(!items.length)return null;
              return <div key={cat} style={{marginBottom:"1.25rem"}}><div style={{fontWeight:500,fontSize:12,color:"#888",marginBottom:"0.5rem",textTransform:"uppercase",letterSpacing:"0.06em"}}>{cat}</div><div style={{display:"grid",gap:10,gridTemplateColumns:isMobile?"1fr":"repeat(auto-fit,minmax(200px,1fr))"}}>{items.map(item=><ClubCard key={item.id} item={item} selected onToggle={toggleSelect} onAddCompare={toggleCompare} inCompare={!!compareItems.find(c=>c.id===item.id)} isMobile={isMobile}/>)}</div></div>;
            })}
            <div style={{padding:"1rem 1.1rem",background:GL,border:`1px solid ${G}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"space-between"}}><div><div style={{fontSize:11,fontWeight:500,color:GD,marginBottom:1}}>Estimated total</div><div style={{fontSize:24,fontWeight:500,color:GM}}>£{total.toLocaleString()}</div></div><i className="ti ti-receipt" style={{fontSize:28,color:G}}/></div>
          </>
        )}
      </div>
    );
  }

  if(step==="hero"){
    return(
      <div style={{padding:px}}>
        {nav}
        <div style={{textAlign:"center",padding:isMobile?"1rem 0 1.75rem":"1.5rem 1rem 2rem"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 12px",background:GL,borderRadius:20,marginBottom:"1rem"}}><i className="ti ti-stars" style={{fontSize:13,color:G}}/><span style={{fontSize:11,fontWeight:500,color:GD}}>The UK's smartest golf equipment finder</span></div>
          <h1 style={{fontSize:isMobile?26:32,fontWeight:600,lineHeight:1.25,margin:"0 0 0.75rem"}}>Find the clubs that fit<br/><span style={{color:G}}>your game</span></h1>
          <p style={{fontSize:isMobile?14:15,color:"#666",maxWidth:380,margin:"0 auto 1.5rem",lineHeight:1.6}}>Answer 4 quick questions and we'll match you with the best golf equipment from top UK brands.</p>
          <button onClick={()=>setStep("quiz")} style={{padding:isMobile?"13px 28px":"14px 36px",background:G,color:"#fff",border:"none",borderRadius:10,fontSize:isMobile?15:16,fontWeight:500,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8,width:isMobile?"100%":"auto",justifyContent:"center"}}>Find my clubs <i className="ti ti-arrow-right"/></button>
          <div style={{fontSize:12,color:"#999",marginTop:10}}>Under 60 seconds · No sign-up required</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:10,marginBottom:"2rem"}}>
          {features.map(f=>(
            <div key={f.title} style={{background:"#f9f9f9",borderRadius:12,padding:"1rem",display:"flex",alignItems:isMobile?"center":"flex-start",flexDirection:isMobile?"row":"column",gap:isMobile?12:0}}>
              <div style={{width:36,height:36,borderRadius:8,background:GL,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:isMobile?0:10}}><i className={`ti ${f.icon}`} style={{fontSize:18,color:G}}/></div>
              <div><div style={{fontWeight:500,fontSize:13,marginBottom:isMobile?2:3}}>{f.title}</div><div style={{fontSize:12,color:"#666",lineHeight:1.5}}>{f.desc}</div></div>
            </div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:"2rem",padding:"1rem",background:GL,borderRadius:12}}>
          {heroStats.map(s=><div key={s.label} style={{textAlign:"center"}}><div style={{fontSize:22,fontWeight:600,color:GM}}>{s.value}</div><div style={{fontSize:11,color:GD}}>{s.label}</div></div>)}
        </div>
        <div style={{marginBottom:"2rem"}}>
          <div style={{fontWeight:500,fontSize:15,marginBottom:"0.75rem",textAlign:"center"}}>What golfers are saying</div>
          <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:10}}>
            {testimonials.map(t=>(
              <div key={t.name} style={{background:"#fff",border:"1px solid #eee",borderRadius:12,padding:"0.9rem 1rem"}}>
                <div style={{display:"flex",gap:3,marginBottom:6}}>{[1,2,3,4,5].map(i=><i key={i} className="ti ti-star" style={{fontSize:11,color:"#BA7517"}}/>)}</div>
                <p style={{fontSize:13,color:"#666",lineHeight:1.5,margin:"0 0 8px"}}>"{t.quote}"</p>
                <div style={{fontSize:12,fontWeight:500}}>{t.name}</div>
                <div style={{fontSize:11,color:GD}}>{t.hcp}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{textAlign:"center",padding:"1.5rem 1rem",background:"#f9f9f9",borderRadius:12}}>
          <div style={{fontWeight:500,fontSize:16,marginBottom:6}}>Ready to find your perfect clubs?</div>
          <p style={{fontSize:13,color:"#666",margin:"0 0 1rem"}}>Join thousands of UK golfers who've found their ideal equipment.</p>
          <button onClick={()=>setStep("quiz")} style={{padding:"11px 28px",background:G,color:"#fff",border:"none",borderRadius:10,fontSize:14,fontWeight:500,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8,width:isMobile?"100%":"auto",justifyContent:"center"}}>Start the quiz <i className="ti ti-arrow-right"/></button>
        </div>
        {dataSource==="live"&&<div style={{textAlign:"center",marginTop:"1rem",fontSize:11,color:GD}}><i className="ti ti-database" style={{fontSize:12,marginRight:4}}/>Live product data</div>}
      </div>
    );
  }

  if(step==="quiz"){
    const steps=[
      {key:"handicap",q:"What's your current handicap?",opts:[["beginner","Beginner","19+"],["mid","Mid-handicapper","10–18"],["pro","Low handicapper","0–9"]]},
      {key:"swingSpeed",q:"What's your swing speed?",opts:[["slow","Slow","under 85 mph"],["medium","Medium","85–100 mph"],["fast","Fast","100+ mph"]]},
      {key:"budget",q:"What's your budget per item?",opts:Object.keys(budgetRanges).map(k=>[k,k,""])},
      {key:"style",q:"What do you prioritise most?",opts:[["distance","Distance","more yards"],["forgiving","Forgiveness","off-centre hits"],["control","Control","precision shots"]]},
    ];
    const current=steps[quizStep];
    return(
      <div style={{padding:px}}>
        {nav}
        <div style={{maxWidth:480,margin:"0 auto"}}>
          <div style={{display:"flex",gap:6,marginBottom:"1.75rem"}}>{steps.map((_,i)=><div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=quizStep?G:"#eee"}}/>)}</div>
          <div style={{fontSize:12,color:"#888",marginBottom:"0.5rem"}}>Question {quizStep+1} of {steps.length}</div>
          <div style={{fontSize:isMobile?20:22,fontWeight:500,marginBottom:"1.25rem",lineHeight:1.3}}>{current.q}</div>
          <div style={{display:"grid",gap:10}}>{current.opts.map(([val,lbl,sub])=><QuizOption key={val} label={lbl} sub={sub} active={quiz[current.key]===val} onClick={()=>setQ(current.key,val)}/>)}</div>
          {quizStep>0&&<button onClick={()=>setQuizStep(s=>s-1)} style={{marginTop:"1.1rem",fontSize:13,display:"flex",alignItems:"center",gap:4,color:"#888",background:"none",border:"none",cursor:"pointer",padding:0}}><i className="ti ti-arrow-left" style={{fontSize:13}}/> Back</button>}
        </div>
      </div>
    );
  }

  const filtered=getFiltered(activeCategory);
  return(
    <div style={{padding:px}}>
      {nav}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1.25rem",flexWrap:"wrap",gap:8}}>
        <div><div style={{fontSize:18,fontWeight:500}}>Your recommendations</div><div style={{fontSize:13,color:"#888",marginTop:2}}>Tap a card to add to bag · <i className="ti ti-columns" style={{fontSize:12}}/> to compare</div></div>
        <button onClick={()=>setStep("quiz")} style={{padding:"7px 12px",fontSize:13,display:"flex",alignItems:"center",gap:4,background:"none",border:"1px solid #ddd",borderRadius:8,cursor:"pointer"}}><i className="ti ti-sliders" style={{fontSize:13}}/> Edit</button>
      </div>
      <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:6,marginBottom:"1.25rem",scrollbarWidth:"none",WebkitOverflowScrolling:"touch"}}>
        {categories.map(cat=>{
          const n=getFiltered(cat).length,active=activeCategory===cat;
          return <button key={cat} onClick={()=>setActiveCategory(cat)} style={{padding:"6px 12px",borderRadius:20,fontSize:13,whiteSpace:"nowrap",flexShrink:0,background:active?G:"#fff",color:active?"#fff":"#333",border:active?`1.5px solid ${GD}`:"1px solid #ddd",display:"flex",alignItems:"center",gap:4}}>{cat}<span style={{fontSize:10,opacity:0.8,background:active?"rgba(255,255,255,0.2)":"#f5f5f5",padding:"1px 5px",borderRadius:8}}>{n}</span></button>;
        })}
      </div>
      {filtered.length===0?(
        <div style={{padding:"2.5rem 1rem",textAlign:"center",border:"1px solid #eee",borderRadius:14,color:"#888"}}><i className="ti ti-filter-off" style={{fontSize:28,display:"block",marginBottom:8}}/>No {activeCategory.toLowerCase()} matched your filters.<br/><span style={{fontSize:12}}>Try editing your profile.</span></div>
      ):(
        <div style={{display:"grid",gap:12,gridTemplateColumns:isMobile?"1fr":"repeat(auto-fit,minmax(210px,1fr))"}}>
          {filtered.map(item=><ClubCard key={item.id} item={item} selected={!!selected[item.id]} onToggle={toggleSelect} quiz={quiz} onAddCompare={toggleCompare} inCompare={!!compareItems.find(c=>c.id===item.id)} isMobile={isMobile}/>)}
        </div>
      )}
    </div>
  );
}
