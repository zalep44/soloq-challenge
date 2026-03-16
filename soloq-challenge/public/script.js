async function load(){

const res=await fetch("/api/rank");
const players=await res.json();

players.sort((a,b)=>b.lp-a.lp);

const board=document.getElementById("leaderboard");

board.innerHTML="";

players.forEach((p,index)=>{

const games=p.wins+p.losses;

const winrate=Math.round((p.wins/games)*100);

const div=document.createElement("div");

div.className="player";

if(index===0){
div.classList.add("first");
}

div.innerHTML=`
<div>${index+1}. ${p.name}</div>
<div>${p.tier} ${p.rank} - ${p.lp} LP</div>
<div>${winrate}% WR</div>
`;

board.appendChild(div);

});

}

load();

setInterval(load,20000);