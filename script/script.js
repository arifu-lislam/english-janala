const createElement = (arr) => {
  const htmlElements = arr.map((el) => `<span class = "btn">${el} </span>`); // output will be an array
  return htmlElements.join(" "); // output will be an string
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

let loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") //promise of response object
    .then((response) => response.json()) //promise of json data
    .then((json) => displayLessons(json.data)); //json.data == multiple object within array or array like object
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  // console.log(lessonButtons);
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};
let loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url) //promise of response object
    .then((res) => res.json()) //promise of json data
    .then((data) => {
      removeActive(); //remove all active class
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      // console.log(clickBtn);
      clickBtn.classList.add("active"); //add active class in clicked button
      displayLevelWord(data.data); //data.data == multiple object within array or array like object
    });
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data); // details.data === Single object of a word details
};

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }

const displayWordDetails = (word) => {
  console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
  <div class="">
            <h2 class="text-2xl font-bold">
              ${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})
            </h2>
          </div>
          <div class="">
            <h2 class="text-2xl font-bold">Meaning</h2>
            <p>${word.meaning}</p>
          </div>
          <div class="">
            <h2 class="text-2xl font-bold">Example</h2>
            <p>${word.sentence}</p>
          </div>
          <div class="">
            <h2 class="text-2xl font-bold">সমার্থক শব্দ গুলো</h2>
             <div class="">${createElement(word.synonyms)}</div>
          </div>
  
  
  `;
  document.getElementById("my_modal_5").showModal();
};

let displayLevelWord = (words) => {
  // 1. get the container and empty
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  // no word within a button problem solve
  if (words.length == 0) {
    wordContainer.innerHTML = `
    <div
        class="text-center col-span-full py-10 rounded-xl space-y-8"
      >
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-gray-400 text-2xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="text-5xl font-bold">নেক্সট Lesson এ যান</h2>
      </div>
    
    `;
    manageSpinner(false);
    return;
  }
  // 2. get into every lesson
  words.forEach((word) => {
    // console.log(word); //word == single object
    // 3. create Element
    const card = document.createElement("div");

    //       {
    //     "id": 5,
    //     "level": 1,
    //     "word": "Eager",
    //     "meaning": "আগ্রহী",
    //     "pronunciation": "ইগার"
    // }

    // card and null problem solve
    card.innerHTML = `
    <div
        class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4"
      >
        <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যাইনি"}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <div class="text-2xl font-medium font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যাইনি"}/${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যাইনি"}"</div>
        <div class="flex justify-between items-center">
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i onclick="loadWordDetails(${word.id})" class="fa-solid fa-circle-info"></i>
          </button>
          <button onclick = "pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    
    
    `;
    // 4. append into the container
    wordContainer.appendChild(card);
  });
  manageSpinner(false);
};

let displayLessons = (Lessons) => {
  // console.log(Lessons);
  //   1. get the container and empty
  let levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  //   2.get into every Lessons
  Lessons.forEach((lesson) => {
    // console.log(lesson); // lesson == single object
    //   3. create elements
    let btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
                 <button id="lesson-btn-${lesson.level_no}" onclick = "loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
                 <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
                </button>
    
    
    `;
    //   4. append into container
    levelContainer.appendChild(btnDiv);
  });
};
loadLessons();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue),
      );
      displayLevelWord(filterWords);
    });
});
