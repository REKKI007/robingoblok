// ROBINGOBLOK CONFIG

const CA = "PASTE_CONTRACT_ADDRESS";


const LINKS = {

    pumpfun:
    "soon",

    dexscreener:
    "soon",

    solscan:
    "soon",

};





// SET CONTRACT ADDRESS

document.getElementById("contract").innerText = CA;





// COPY CA BUTTON

function copyCA(){

navigator.clipboard.writeText(CA);

alert("Contract Address Copied 🐦🔥");

}





// SET BUTTON LINKS

document.getElementById("buy").href =
LINKS.pumpfun;


document.getElementById("dex").href =
LINKS.dexscreener;


document.getElementById("scan").href =
LINKS.solscan;





// OPEN LINKS NEW TAB

document.querySelectorAll("a").forEach(link=>{

link.target="_blank";

});





// SIMPLE SCROLL EFFECT

window.addEventListener(
"scroll",
()=>{

document.body.style.backgroundPosition =
`0 ${window.scrollY * 0.2}px`;

});