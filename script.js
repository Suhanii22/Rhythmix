let songs;
let currentsong = new Audio();
let isPlaying = false;
let currentTrack = "";
const playBtn = document.getElementById("play");
let currfolder;
let desc;


//getting songs from folder
async function getsongs(folder) {
  currFolder = folder;
  let a = await fetch(`/${folder}/`)

  let response = await a.text();
  // console.log(response)
  let div = document.createElement("div")
  div.innerHTML = response;
  let as = div.getElementsByTagName("a")
  console.log(as)
  songs = []
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split(`/${folder}/`)[1])
    }
  }




  //show all songs in the playlist
  let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0] /*Because .getElementsByTagName("ul") might return multiple <ul> tags, and you probably want to work with the first one only — that's why [0].*/
  songul.innerHTML = ""
  for (const song of songs) {
    songul.innerHTML = songul.innerHTML + `<li class="border">
      
                            <img class="invert" src="assets/music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ").replace("songs/", "")}</div>
                                <div>Harry</div>
                            </div>
                            <div class="playnow">
                                <span>PlayNow</span>
                            <img class="invert" src="assets/play2.svg" alt="">
                            </div>
                      
    </li>`

  }


  //attach an event listener to every song

  Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
    e.addEventListener("click", () => {
      const track = e.querySelector(".info").firstElementChild.innerHTML;
      // console.log(track)
      playmusic(track);
    });
  });


  return songs;

}

//display albums
async function displayalbums() {
  console.log("ok");
  let a = await fetch("http://127.0.0.1:5500/songs2");
  let response = await a.text();

  let div = document.createElement("div");
  div.innerHTML = response;

  let cardContainer = document.querySelector(".playlists")

  let folders = [];
  let links = div.querySelectorAll("a");

  for (let link of links) {
    let href = link.getAttribute("href");
    // console.log("🔗 Raw href:", href);

    // Skip empty, root, or parent directory links
    if (!href || href === "/" || href === "../") continue;

    // Skip files (contain ".")
    if (href.includes(".")) continue;

    // Extract folder name
    let parts = href.split("/").filter(Boolean);
    let folderName = parts[parts.length - 1];

    // Exclude 'songs2' itself
    console.log(folderName)
    if (folderName !== "songs2") {
      folders.push(folderName);
      //get metadata of rach folder
      let res = await fetch(`http://127.0.0.1:5500/songs2/${folderName}/info.json`);
      let metadata = await res.json();
      // console.log(metadata)
      cardContainer.innerHTML = cardContainer.innerHTML + ` 
      
       <div data-folder="${folderName}" class="card border">

              <img src="/songs2/${folderName}/cover.jpg" alt="">
                    <h2>${metadata.title}</h2>

             
        </div> `



      //   <div data-folder="${folderName}" class="card">
      //                 <div  class="play">
      //                     <img src="play.svg" alt="">
      //                 </div>
      //                 <img src="/songs2/${folderName}/cover1.jpg" alt="">
      //                 <h2>${metadata.title}</h2>
      //                 <p>${metadata.description}</p>
      //             </div>    `
    }

  }

  //load playlist whenever card is clicked
  Array.from(document.getElementsByClassName("card")).forEach(e => {

    e.addEventListener("click", async item => {

      //get foldername to use for showing image when card is clicked
      const folderName = e.dataset.folder;

      document.querySelector(".page1").style.display = "none";
      document.querySelector(".page2").style.display = "block";

      //place image when card is clicked
      document.querySelector(".page2-left-img-image").src = `/songs2/${folderName}/cover.jpg`;
      // console.log(item.currentTarget)
      songs = await getsongs(`songs2/${item.currentTarget.dataset.folder}`)
      // item.dataSet.folder
      playmusic(songs[0]);

      //for left text
        let res = await fetch(`http://127.0.0.1:5500/songs2/${folderName}/info.json`);
      let metadata = await res.json();
      // console.log(metadata)
      desc = metadata.title;

      document.querySelector(".page2-left-text").textContent = desc;



    })
  })


}

//display album 2
async function displayalbums2() {
  console.log("ok");
  let a = await fetch("http://127.0.0.1:5500/songs2");
  let response = await a.text();

  let div = document.createElement("div");
  div.innerHTML = response;

  let cardContainer = document.querySelector(".playlists2")

  let folders = [];
  let links = div.querySelectorAll("a");

  for (let link of links) {
    let href = link.getAttribute("href");
    // console.log("🔗 Raw href:", href);

    // Skip empty, root, or parent directory links
    if (!href || href === "/" || href === "../") continue;

    // Skip files (contain ".")
    if (href.includes(".")) continue;

    // Extract folder name
    let parts = href.split("/").filter(Boolean);
    let folderName = parts[parts.length - 1];

    // Exclude 'songs2' itself
    if (folderName !== "songs2") {
      folders.push(folderName);
      //get metadata of rach folder
      let res = await fetch(`http://127.0.0.1:5500/songs2/${folderName}/info.json`);
      let metadata = await res.json();
      // console.log(metadata)

      cardContainer.innerHTML = cardContainer.innerHTML + ` 
      
       <div data-folder="${folderName}" class="card border">

        <img src="/songs2/${folderName}/cover.jpg" alt="">
                    <h2>${metadata.title}</h2>

             
            </div> `




      //   <div data-folder="${folderName}" class="card">
      //                 <div  class="play">
      //                     <img src="play.svg" alt="">
      //                 </div>
      //                 <img src="/songs2/${folderName}/cover1.jpg" alt="">
      //                 <h2>${metadata.title}</h2>
      //                 <p>${metadata.description}</p>
      //             </div>    `
    }

  }

  //load playlist whenever card is clicked
  Array.from(document.getElementsByClassName("card")).forEach(e => {

    e.addEventListener("click", async item => {
      document.querySelector(".page1").style.display = "none";
      document.querySelector(".page2").style.display = "block";
      // console.log(item.currentTarget)
      songs = await getsongs(`songs2/${item.currentTarget.dataset.folder}`)

      //get foldername to use for showing image when card is clicked
      const folderName = e.dataset.folder;
      //place image when card is clicked
      document.querySelector(".page2-left-img-image").src = `/songs2/${folderName}/cover.jpg`;

      let res = await fetch(`http://127.0.0.1:5500/songs2/${folderName}/info.json`);
      let metadata = await res.json();
      // console.log(metadata)
      desc = metadata.title;

      document.querySelector(".page2-left-text").textContent = desc;


      // item.dataSet.folder
      playmusic(songs[0]);

    })
  })


}

//converting time into sec
function sectomin(seconds) {
  if (isNaN(seconds) || seconds < 0) {
    return "00:00"
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' + secs : secs}`;
}

//playing music

const playmusic = (track, pause = false) => {
  currentsong.src = `/${currFolder}/` + track
  if (!pause) {
    currentsong.play()
    play.src = "assets/pause.svg"
  }
  document.querySelector(".songinfo").innerHTML = decodeURI(track)
  document.querySelector(".songtime").innerHTML = "00:00 / 00:00"


}


async function main() {

  await getsongs("songs2/cs")
  // console.log(songs)
  playmusic(songs[0], true)

  displayalbums();
  displayalbums2();

  //playbtn
  playBtn.addEventListener("click", async () => {
    try {
      // console.log("playbtn")
      if (currentsong.paused) {
        await currentsong.play(); // wait until it's playing
        playBtn.src = "assets/pause.svg";
      } else {
        currentsong.pause();
        playBtn.src = "assets/play2.svg";
      }
    } catch (error) {
      console.error("Playback failed:", error);
    }
  });

  //playbar time changing event
  currentsong.addEventListener("timeupdate", () => {
    // console.log(currentsong.currentTime,currentsong.duration)
    document.querySelector(".songtime").innerHTML = `
      ${sectomin(currentsong.currentTime)} / ${sectomin(currentsong.duration)}`
    document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%"
  })

  //adding event listener to seekbar
  document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width * 100)
    document.querySelector(".circle").style.left = percent + "%"
    currentsong.currentTime = (currentsong.duration) * percent / 100

    // console.log(e.offsetX)
    // console.log(e.target.getBoundingClientRect())
    // console.log(e.target.getBoundingClientRect().width)


  })

  //add event listener to previous and next
  previous.addEventListener("click", () => {
    currentsong.pause();
    // console.log(currentsong)//<audio preload="auto" src="songs/music1.mp3"></audio>
    // console.log(currentTrack)//music4.mp3
    //  console.log(songs[0])
    let index = songs2.indexOf(currentsong.src.split("/").slice(-1)[0])
    // console.log(index)
    let nt = songs2[index - 1]

    // console.log(nt)
    if (index - 1 >= 0) {
      playmusic(nt)
    }



  })

  next.addEventListener("click", () => {
    currentsong.pause();
    // console.log(currentsong)//<audio preload="auto" src="songs/music1.mp3"></audio>
    // console.log(currentTrack)//music4.mp3
    //  console.log(songs[0])
    let index = songs2.indexOf(currentsong.src.split("/").slice(-1)[0])
    // console.log(index)
    let nt = songs2[index + 1]

    // console.log(nt2)
    // console.log(songs.length)
    if (index + 1 < songs2.length) {
      // console.log("true")
      playmusic(nt)
    }


  })

  //add event listener to volume
  document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {//means you're trying to use .addEventListener on a collection of elements, not a single element.
    // console.log(e)
    // console.log(e.target)
    // console.log(e.target.value)
    currentsong.volume = parseInt(e.target.value) / 100//parseInt(...) → converts that value from string to number.
    //      / 100 → converts the value to a range between 0.0 and 1.0, because:
    //✅ HTML audio volume must be a float between 0.0 (mute) and 1.0 (full volume).

  })

  //add event listener to mute track
  document.querySelector(".volume img").addEventListener("click", (e) => {
    // console.log(e.target)
    let volbar = document.querySelector(".range").getElementsByTagName("input")[0]
    if (e.target.src.includes("assets/volume.svg")) {
      e.target.src = e.target.src.replace("assets/volume.svg", "assets/mute.svg");
      volbar.value = 0
      currentsong.volume = 0
    } else {
      e.target.src = e.target.src.replace("assets/mute.svg", "assets/volume.svg");
      volbar.value = 10
      currentsong.volume = 0.1
    }
  })



}

main()