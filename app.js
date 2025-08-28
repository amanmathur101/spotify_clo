console.log("Welcome to Spotify......!!!!");

let audioElement = new Audio('./songs/5.mp3');
let gif = document.getElementById('gif');
let masterPlay = document.getElementById('masterplay');
// handle Play or Pause logic using addEventListener
masterPlay.addEventListener("click", ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }
    else{
           
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
})
//Update myProgressBar
let myProgressBar = document.getElementById('myProgressBar');
audioElement.addEventListener("timeupdate",()=>{
    console.log('"timeupdate"');
    // Update Seekbar
    let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myProgressBar.value = progress;    
})


//Using masterbackward to reduce 5 sec progressBar
let masterBackward = document.getElementById('masterbackward');

masterBackward.addEventListener("click",()=>{
   audioElement.currentTime = Math.max(0, audioElement.currentTime - 5);
})

let masterForward = document.getElementById('masterforward');

masterForward.addEventListener("click",()=>{
   audioElement.currentTime = Math.min(audioElement.duration, audioElement.currentTime + 5);
})


let startPlay = document.querySelectorAll(".fa-start");
let songStamp = document.querySelectorAll(".songstamp");


 
startPlay.forEach((button,index)=>{
    button.addEventListener("click" , () => {
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }
    else{
           
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
    })
})

songStamp.forEach((button)=>{
    button.addEventListener("click", ()=>{
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    })
})

// const songs = [
//     { songName: "Let Me Love You", filePath: "./songs/1.mp3", coverPath: "./covers/1.jpg", duration: "03:50" },
//     { songName: "Faded", filePath: "./songs/2.mp3", coverPath: "./covers/2.jpg", duration: "02:33" },
//     { songName: "Alone", filePath: "./songs/3.mp3", coverPath: "./covers/3.jpg", duration: "04:33" },
//     { songName: "Spectre", filePath: "./songs/4.mp3", coverPath: "./covers/4.jpg", duration: "04:27" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "03:28" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "03:28" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "04:33" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "03:50" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "03:28" },
//     { songName: "Sky High", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", duration: "04:27" },
// ];

// // Select the container where songs will be added
// const componentsContainer = document.querySelector(".components");

// // Clear existing content to avoid duplication if needed
// componentsContainer.innerHTML = "";

// songs.forEach((songs)=>{
//     // Create songItem div
//     const songItem = document.createElement("div");
//     songItem.className = "songItem";

//     // Create image element
//     const img = document.createElement("img");
//     img.className = "songimage";
//     img.src = song.coverPath;
//     img.alt = song.songName;
    
//     // Create song title span
//     const titleSpan = document.createElement("span");
//     titleSpan.className = "songstamp";
//     titleSpan.textContent = song.songName;

//     // Create songplay span including duration and play icon
//     const playSpan = document.createElement("span");
//     playSpan.className = "songlistplay";

//     const timestampSpan = document.createElement("span");
//     timestampSpan.className = "timestamp";
//     timestampSpan.innerHTML = `${song.duration} <i class="fa-solid fa-start fa-circle-play"></i>`;

//     playSpan.appendChild(timestampSpan);

//       // Append all parts to the songItem div
//     songItem.appendChild(img);
//     songItem.appendChild(titleSpan);
//     songItem.appendChild(playSpan);

//     componentsContainer.appendChild(songItem);

// })