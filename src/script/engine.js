


/*const de tudo que for manipular*/
const state ={
    score:{
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById("score_points"), /*dentro da div score-box temo o id scorepoints*/
    },
    cardSprites: {                                     /*se for alterar qualquer valor, só esta aqui*/
        avatar: document.getElementById("card-image"), /*no avatar vamos ter o card image*/
        name: document.getElementById("card-name"), /*vai colocar o nome igual esta no ID no index*/
        type: document.getElementById("card-type"), /*sempre que for recuperar esta dentro do state, dentro do cardSprites*/

    },
    playerSides: {       
    player1: "player-cards",
    player1BOX: document.querySelector("#player-cards"),
    computer: "computer-cards",
    computerBOX: document.querySelector("#computer-cards")
    },

    actions: {
     button: document.getElementById("next-duel"),
    },

    fieldCards: {
        player: document.getElementById("player-field-card"), /*vai na div versus e vai no id*/
        computer: document.getElementById("computer-field-card"),
    },
    
};


const pathImagens = "./src/assets/icons/";

const cardData = [
    {                /*Aqui todos estão numerados, pra chamar, cardData. o que quer chamar*/ 
        id:0,
        name: "Blue Eyes White Dragon",
        type: "Paper(Papel)",
        img: `${pathImagens}dragon.png`,    /*talvez tenha que mudar aqui*/
        winOf: [1],
        loseOf: [2],
    },
        {
        id:1,
        name: "Dark Magician",
        type: "Rock(Pedra)",
        img: `${pathImagens}magician.png`,    /*talvez tenha que mudar aqui*/
        winOf: [2],
        loseOf: [0],
    },
        {
        id:2,
        name: "Exodia",
        type: "Scissors(Tesoura)",
        img: `${pathImagens}exodia.png`,    /*talvez tenha que mudar aqui*/
        winOf: [0],
        loseOf: [1],
    },
];

const playerSides = {       
    player1: "player-cards",
    computer: "computer-cards",
}
async function getRandomCardId () {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData[randomIndex].id;
}
    
async function createCardImage(idCard, fieldSide){  /*parte que coloca a imagem de tras da carta*/
      const cardImage = document.createElement("img");
      cardImage.setAttribute("height", "100px");
      cardImage.setAttribute("src","./src/assets/icons/card-back.png");
      cardImage.setAttribute("data-id", idCard);
      cardImage.classList.add("card");

      if(fieldSide === playerSides.player1){
        cardImage.addEventListener("click", ()=>{
            setCardsField(cardImage.getAttribute("data-id")); /*getAttribute pra recuperar uma informação, no caso o data-id que esta no cardImage*/
        });

        cardImage.addEventListener("mouseover",() => {
        drawSelectCard(idCard);   /*os idcard ele deixou o I maiusculo*/
        });
      }
         return cardImage;
    }
    
 async function setCardsField(cardId){

    /*remove todas as cartas antes*/
   await removeAllCardsImages();

    const computerCardId = await getRandomCardId(); /*da uma olhada aqui*/

    showHiddenCardFieldsIMmgens(true);

    await hiddenCardDetails();

    state.fieldCards.player.src = cardData[cardId].img;
    state.fieldCards.computer.src = cardData[computerCardId].img;

  let duelResults = await checkDuelResults(cardId, computerCardId); /*vai verifcar o resultado*/

    await updateScore ();
    await drawButton (duelResults);
}  

async function showHiddenCardFieldsIMmgens(value) {
    if (value === true) {
    state.fieldCards.player.style.display = "block";
    state.fieldCards.computer.style.display = "block";
    }
 }

async function hiddenCardDetails() {
    state.cardSprites.name.innerHTML = "";
    state.cardSprites.type.innerHTML = "";
    state.cardSprites.avatar.src = "";
}

function updateScore (){
    state.score.scoreBox.innerText = `Player: ${state.score.playerScore} | Computer: ${state.score.computerScore}`;
}

async function updateScore() {
    state.score.scoreBox.innerText = `Win: ${state.score.playerScore} | Lose: ${state.score.computerScore}`;
}

async function drawButton(text) {
    state.actions.button.innerText = text.toUpperCase ();
    state.actions.button.style.display = "block";
}
    
async function drawSelectCard(id) {
    state.cardSprites.avatar.src = cardData[id].img;
    state.cardSprites.name.innerText = cardData[id].name;
    state.cardSprites.type.innerText = "Attibute : " + cardData [id].type;

}

async function checkDuelResults(playerCardId, computerCardId) {
    let duelResults = "Empate";
    let playerCard = cardData[playerCardId];

    if (playerCard.winOf.includes(computerCardId)) {
        duelResults = "win";
        await playAudio(duelResults);
        state.score.playerScore++;
    }

    if (playerCard.loseOf.includes(computerCardId)) {
        duelResults = "lose";
        await playAudio(duelResults);
        state.score.computerScore++;
    }
    await playAudio(duelResults);
    return duelResults;
}

async function removeAllCardsImages() {
    
    let {computerBOX, player1BOX } = state.playerSides;                      
    let imgElemets = computerBOX.querySelectorAll("img");
    imgElemets.forEach((img)=> img.remove());

    imgElemets = player1BOX.querySelectorAll("img");
    imgElemets.forEach((img)=> img.remove());

}

async function drawCards(cardNumbers, fieldSide) {
    for(let i = 0; i <cardNumbers; i++){
        const randomIdCard = await getRandomCardId();
        const cardImage = await createCardImage(randomIdCard, fieldSide);

        
        document.getElementById(fieldSide).appendChild(cardImage);
    }
}
async function resetDuel(params) {
    state.cardSprites.avatar.src = ""
    state.actions.button.style.display = "none";

    state.fieldCards.player.style.display = "none"
    state.fieldCards.computer.style.display = "none"

    init();
}

async function playAudio(status) {
    const audio = new Audio(`./src/assets/audios/${status}.wav`);
    audio.play();
    const audio2 = new Audio(`./src/assets/audios/${status}.mp3`);
    audio2.play();
}

/*função incial que vai chamar metodos etc init */
function init () {

    showHiddenCardFieldsIMmgens(false)

    drawCards(5, playerSides.player1);
    drawCards(5, playerSides.computer);

    const bgm = document.getElementById("bgm") 
    bgm.play()
}

init();