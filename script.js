var container=document.getElementById("container");
var usAg=navigator.userAgent;
var pageNames=["Weatherify","Notehub","Pacman","Quotes","Currency Converter","Password Manager","HealthTracker","Triliza","Test","Bluetooth Controler","Χριστούγεννα","Songify"];
var pageBgImg=["../weatherApp/assets/images/sky.jpg","../notesApp/images/note.png","","","","","../healthApp/images/healthIcon.png","","","","",""];
var pageURLS=["../weatherApp","../notesApp","","","","","../healthApp","","","../BluetoothApp","./Christmas","./Songify"];
for(var i=0;i<pageNames.length;i++){
    var page=document.createElement("div");
    page.className="pages";
    var link = document.createElement("a");
    link.style.backgroundImage="url("+pageBgImg[i]+")";
    link.style.backgroundRepeat="no-repeat";
    link.style.backgroundPosition="center";
    link.style.backgroundSize="contain";
    link.textContent=pageNames[i];
    link.href = pageURLS[i];
    if(!pageURLS[i]){
        link.href="../404";
    }
    link.style.textDecoration = "none";
    page.appendChild(link);
    container.appendChild(page);
}
document.title=appName;
document.getElementById('favicon').href=favicon;
var d=new Date();
var day=d.getDate();
var month=d.getMonth()+1;
var year=d.getFullYear();
var nextYear=d.getFullYear()+1;
if(month>=11 && month!=1 && year<nextYear){
    document.getElementById("wrapper").style.backgroundImage="url('xiononifada.gif')";
    document.getElementsByClassName("pages"). style.backgroundColor="transparent";
}else{
    document.getElementById("wrapper").style.backgroundImage="url('main-background.jpg')";
    document.getElementsByClassName("pages"). style.backgroundColor="white";
}
