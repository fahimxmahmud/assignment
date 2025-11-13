function bestTeam(player1,player2){
    const brazilCard = player1.foul + player1.cardY + player1.cardR;
    const argentinaCard = player2.foul + player2.cardY + player2.cardR;
    if(brazilCard < argentinaCard && typeof player2 === 'object'){
        return player1.name;
    }
    else if(argentinaCard < brazilCard && typeof player1 === 'object'){
        return player2.name;
    }
    else if(typeof player1 !== 'object' || typeof player2 !== 'object'){
        return "invalid";
    }
    
    else{
        return "It's a tie";
    }
}
const team1 = {name: "Brazil", foul: 5, cardY: 1, cardR: 0};
const team2 = {name: "Argentina", foul: 7, cardY: 0, cardR: 0 };
const winner = bestTeam(team1, team2);

const team3 = {name: "Germany", foul: 12, cardY: 0, cardR: 0 };

const team4 = { name: "Sweden", foul: 7, cardY: 4, cardR: 1}
const winner2 = bestTeam(team3, team4);

const team5 = {name: "Germany", foul: 10, cardY: 1, cardR: 1};
const team6 = {name: "France", foul: 10, cardY: 2, cardR: 1}
const winner3 = bestTeam(team5, team6);

const team7 = {name: "Germany", foul: 10, cardY: 1, cardR: 1};
const team8 = "france"
const winner4 = bestTeam(team7, team8);


console.log(winner);
console.log(winner2);
console.log(winner3);
console.log(winner4);