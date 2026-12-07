var songTitles=[];
var artists=[];
var songSounds=[];
var slider;
var song;
var ctrlBtn;
function playPause(){
    if(song.paused){
        song.play();
        ctrlBtn.text
        console.log("song plays");
    }else{
        song.pause();
        console.log("song paused");
    }
}
function showSong(){
    
}
window.addEventListener('DOMContentLoaded',function(){
    slider=document.getElementById("slider");
    song=document.getElementById("song");
    ctrlBtn=document.getElementById("ctrlBtn");
    song.onloadedmetadata=function(){
        slider.max=song.duration;
        slider.value=song.currentTime;
        
    }
    ctrlBtn.addEventListener("click",function(){
        playPause();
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