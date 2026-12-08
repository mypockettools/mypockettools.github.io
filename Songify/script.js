var songTitles=[];
var artists=[];
var songSounds=[];
var slider;
var song;
var ctrlBtn;
var settingsBtn;
var closeBtn;
function playPause(){
    const icon = ctrlBtn.querySelector("ion-icon");
    if(song.paused){
        song.play();
        if(icon){
             icon.setAttribute("name", "pause");
        }
        //console.log("song plays");
    }else{
        song.pause();
        if(icon){
            icon.setAttribute("name", "play");
        }
        //console.log("song paused");
    }
}
function openSettings(){
    document.getElementById("settingsWin").style.display="flex";
    document.getElementById("settingsWin").classList.add("bg");
}
function closeSettings(){
    document.getElementById("settingsWin").style.display="none";
    document.getElementById("settingsWin").classList.remove("bg");
}
function showSong(){
    
}
window.addEventListener('DOMContentLoaded',function(){
    slider=document.getElementById("slider");
    song=document.getElementById("song");
    ctrlBtn=document.getElementById("ctrlBtn");
    settingsBtn=document.getElementById("settingsBtn");
    closeBtn=document.getElementById("closeBtn");
    song.onloadedmetadata=function(){
        slider.max=song.duration;
        slider.value=song.currentTime;
    }
    ctrlBtn.addEventListener("click",function(){
        playPause();
    });
    settingsBtn.addEventListener("click",function(){
        openSettings();
    });
    closeBtn.addEventListener("click",function(){
        closeSettings();
    });
    if(song.play()){
        setInterval(()=>{
            slider.value=song.currentTime;
        },500);
    }
    slider.onchange=function(){
        song.play();
        song.currentTime=slider.value;
    }
});
