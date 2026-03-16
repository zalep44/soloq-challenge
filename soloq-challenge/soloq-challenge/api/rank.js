export default async function handler(req,res){

const API_KEY = process.env.RIOT_KEY;

const players=[
{gameName:"Δntón β",tag:"EUW"},
{gameName:"I Miss Noone",tag:"PAIN"},
{gameName:"MenosTreceCalvo",tag:"Calvo"},
{gameName:"ZERO Orfeo",tag:"ZERO"}
];

const results=[];

for(const p of players){

const acc=await fetch(
`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(p.gameName)}/${p.tag}?api_key=${API_KEY}`
);

const accData=await acc.json();

const summ=await fetch(
`https://euw1.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${accData.puuid}?api_key=${API_KEY}`
);

const summData=await summ.json();

const league=await fetch(
`https://euw1.api.riotgames.com/lol/league/v4/entries/by-summoner/${summData.id}?api_key=${API_KEY}`
);

const leagueData=await league.json();

const solo=leagueData.find(q=>q.queueType==="RANKED_SOLO_5x5");

if(!solo) continue;

results.push({
name:p.gameName,
tier:solo.tier,
rank:solo.rank,
lp:solo.leaguePoints,
wins:solo.wins,
losses:solo.losses
});

}

res.status(200).json(results);

}