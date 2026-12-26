const letter = "To my favourite human, my cutie piee! 💗\n\nHappiest Birthday ! 🎀\n\nI honestly don't know how to put our friendship into words, because words jst can not describe our frindship and my love towards you....It all started so randomly in college and u r the reason i started beliving in frndship again......i never thought a random frndship trun this special and ik Sometimes, the best things in life happen unexpectedly.....\n\nSometimes I wonder how one person can be this annoying and this lovable at the same time....thank youu for being there for me at lows and highs...Sometimes nenu cheppakapoina, you mean a lot to me...\n\nofcc i miss youuu....and i dont miss you jst when i am alone i miss youu i room full of plp...random gaa nii pics and chats chadivedhakaa rdam kalee nuv nak entha spl anni...yeah i miss our late nyt talk anni but its ok ur always there for me.....\n\nand i promise youu i will always litesn bala balaa.... i will always support ur delulu....i will be always there for you in studip thingsss.... and i will be always there for you no matter what....\n\nI don't know how to explain it, but having you in my life just feels special...\nand i have no reason to give up on ypu even if you show me the worst part of yourself i'll still love youuu nanaaaa......\n\nNever stop being the crazy, beautiful, funny and wonderful person you are. And please, don't become too mature. Who will I trouble then? 😂❤️\n\nAnd whenever life gets difficult, remember that you have someone cheering for you, believing in you, and wishing the absolute best for you.\n\nI don't know what the future has planned for us. We might get busy, life might take us in different directions, and things might change. But one thing I really hope never changes is our bond.\n\nOne last thing, Chitti…\n\nand if youuuuuuu neeeddd\nmeeeeee a thousanddd timessssss\n\ni'll be there a\nmillion times forrrrr\nyouuuuuu❤️\n\nyour beatutifull the way you are!! and wishhh you achieve every single dream you've been working towards.\n\nHappy Birthday once again, my Chitti! May this year give you countless reasons to smile and make others simle toooo.\n\nlove youuuu soooooo muchhhhhhh!!!!!!😘❤️❤️❤️❤️❤️❤️\n\nLots of love,\nYour forever partner in crime. 💌\nyourssss sweet Kothi!!!!!!";
const $ = (s) => document.querySelector(s);
const layer = $("#fallingLayer");
let showerTimer;
const DEFAULT_SYMBOLS=["♡","♥","🌹","🌸","✿","❀"];
const EXTRA_LOVE_SYMBOLS=["💖","💗","💓","💞","💕","💘","💝","❤️","🩷","🫶","🫂","😘","🥹","✨","🌹","💐","🎀","🌷"];
const LOVE_MESSAGES=[
  "A million hugs for youuu! ♡",
  "Sending more loveeee! 💖",
  "Forever my favourite! 🫶",
  "Infinite love for Chitti! 💗",
  "Unlimited hugs & kisses! 😘"
];
let loveClicks=0;
function rain(count=24, continuous=false, symbols=DEFAULT_SYMBOLS, big=false){
  for(let i=0;i<count;i++){
    const item=document.createElement("span");
    const symbol=symbols[Math.floor(Math.random()*symbols.length)];
    item.className="fall "+(symbol==="♡"||symbol==="♥"?"heart":symbol==="🌹"?"rose":"petal")+(big?" extra-love":"");
    item.textContent=symbol;
    item.style.left=Math.random()*100+"vw";
    item.style.fontSize=((big?20:13)+Math.random()*(big?20:18))+"px";
    item.style.setProperty("--drift",(Math.random()*220-110)+"px");
    item.style.setProperty("--spin",(Math.random()*700-350)+"deg");
    item.style.animationDuration=((big?3.6:5)+Math.random()*(big?4:6))+"s";
    item.style.animationDelay=(Math.random()*(big?.9:1.8))+"s";
    layer.appendChild(item);
    setTimeout(()=>item.remove(),12500);
  }
  if(continuous && !showerTimer) showerTimer=setInterval(()=>rain(5),1800);
}
function typeLetter(){
  const target=$("#letterText");target.innerHTML="";
  const paragraphs=letter.split(/\n\n+/);
  let pIndex=0, charIndex=0, current=null;
  function step(){
    if(pIndex>=paragraphs.length){return;}
    if(!current){current=document.createElement("p");target.appendChild(current);}
    const part=paragraphs[pIndex];
    if(charIndex<part.length){current.textContent+=part.charAt(charIndex++);setTimeout(step, part.charAt(charIndex-1)==="."?32:13);}
    else{pIndex++;charIndex=0;current=null;setTimeout(step,260);}
  }
  step();
}
function openLetter(){
  const wrap=$("#envelopeWrap");
  if(wrap.classList.contains("open"))return;
  wrap.classList.add("open");rain(34,true);startBgSong();
  setTimeout(()=>{
    $("#intro").classList.add("hidden");
    $("#letterScreen").classList.remove("hidden");
    typeLetter();rain(20);
  },1100);
}
const BG_VIDEO_ID="CNSlKf55S_g";
const BG_EMBED_URL=`https://www.youtube.com/embed/${BG_VIDEO_ID}?autoplay=1&loop=1&playlist=${BG_VIDEO_ID}&controls=0&playsinline=1&enablejsapi=1&rel=0`;
const bgAudio=$("#bgAudio");
const musicBtn=$("#musicBtn");
let bgFrame=null;
let bgPlaying=false;
function startBgSong(){
  if(!bgFrame){
    bgFrame=document.createElement("iframe");
    bgFrame.src=BG_EMBED_URL;
    bgFrame.title="Background song";
    bgFrame.allow="autoplay; encrypted-media";
    bgFrame.referrerPolicy="strict-origin-when-cross-origin";
    bgAudio.appendChild(bgFrame);
  }else{
    bgFrame.contentWindow?.postMessage(JSON.stringify({event:"command",func:"playVideo",args:""}),"*");
  }
  bgPlaying=true;
  musicBtn.classList.add("playing");
  musicBtn.classList.remove("muted");
  musicBtn.textContent="♪";
  musicBtn.setAttribute("aria-label","Pause background song");
  musicBtn.title="Pause background song";
}
function pauseBgSong(){
  bgFrame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:"pauseVideo",args:""}),"*");
  bgPlaying=false;
  musicBtn.classList.remove("playing");
  musicBtn.classList.add("muted");
  musicBtn.textContent="✕";
  musicBtn.setAttribute("aria-label","Play background song");
  musicBtn.title="Play background song";
}
musicBtn.addEventListener("click",()=>{
  if(bgPlaying)pauseBgSong();
  else startBgSong();
});
$("#openButton").addEventListener("click",openLetter);
$("#envelopeWrap").addEventListener("click",openLetter);
$("#envelopeWrap").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLetter();}});
$("#finalButton").addEventListener("click",()=>{
  $("#letterScreen").classList.add("hidden");$("#finalScreen").classList.remove("hidden");rain(55,true);
  window.scrollTo({top:0,behavior:"smooth"});
});
$("#celebrateButton").addEventListener("click",()=>{
  const btn=$("#celebrateButton");
  rain(65,false,EXTRA_LOVE_SYMBOLS,true);
  btn.textContent=LOVE_MESSAGES[loveClicks%LOVE_MESSAGES.length];
  loveClicks++;
  btn.classList.remove("pop");
  void btn.offsetWidth;
  btn.classList.add("pop");
});
rain(8,true);
