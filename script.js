 fetch("https://openapi.programming-hero.com/api/levels/all")
  .then((res) => res.json())
  .then((data) => loadButtonFn(data.data));

function loadButtonFn(allBtn) {
  // console.log(allBtn)

  // select the main container and elements "empty"
  const allBtns = document.getElementById("all-Btn");
  allBtns.innerHTML = "";

  allBtn.forEach((Btn) => {
    // create a new div for daynamic buttons
    newDiv = document.createElement("div");
    newDiv.innerHTML = `
            <a id="idNo${Btn.level_no}" onclick="lessonBrnFn(${Btn.level_no})"  class=" commonBtn btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>Lesson - ${Btn.level_no}</a>
        `;
    // console.log(newDiv)

    allBtns.appendChild(newDiv);
    // return Btn.id;
  });
}
// loadButtonFn()



function lessonBrnFn(level) {
  // alert(level)
  const url = "https://openapi.programming-hero.com/api/level/" + level;
  fetch(url)
    .then((response) => response.json())
    .then((data) => lessonLoderFn(data.data));
  // console.log(url)

  // const lessonLoderFn = (lesson) => {
  function lessonLoderFn(lesson) {
      // select the main container and elements "empty"
      const lessDiv = document.getElementById("Cart");
      lessDiv.innerHTML = "";

      if(lesson == 0 ){ 
        const lesnDiv = document.createElement("div");
        lessDiv.innerHTML = `
            <div class="mt-10 p-5  text-center bg-[#f8f8f8] space-y-4 col-span-full">
                <img class="m-auto" src="./assets/alert-error.png" alt="">
                <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h1 class="text-3xl font-medium">নেক্সট Lesson এ যান</h1>
            </div>
        `;
        lessDiv.appendChild(lesnDiv);
      }




    lesson.forEach((CurrLesson) => {
        
      
      const lesnDiv = document.createElement("div");
      lesnDiv.innerHTML = `
                    <div class="bg-white rounded-xl p-5 shadow-md">
                        <div class="text-center space-y-4 mt-10">
                            <h1 class="text-2xl font-bold">${CurrLesson.word == null?CurrLesson.word="তথ্য পাওয়া যায়নি":CurrLesson.word}</h1>
                            <p>${CurrLesson.pronunciation == null?CurrLesson.pronunciation="তথ্য পাওয়া যায়নি":CurrLesson.pronunciation}</p>
                            <span class="bangla-font text-2xl font-semibold">${CurrLesson.meaning == null?CurrLesson.meaning="তথ্য পাওয়া যায়নি":CurrLesson.meaning}</span>
                        </div>
                        <div class="flex justify-between mt-14">
                            <button id="wordId${CurrLesson.id}" onclick="modalFn(${CurrLesson.id})" class="btn h-10 w-10 bg-[#e7f3fe]"><i class="fa-solid fa-circle-question"></i></button>
                            <button onclick="speakText('${CurrLesson.word}')" class="btn h-10 w-10 bg-[#e7f3fe]"> <i class="fa-solid fa-volume-high"></i></button>
                        </div>                        
                    </div>
                `;
                  lessDiv.appendChild(lesnDiv);


      // console.log(lessDiv)
    //   console.log(lesnDiv)
    
    });

    const allCBtn = document.querySelectorAll(".commonBtn");
    allCBtn.forEach((btn) => {
      btn.classList.remove("active");
      document.getElementById(`idNo${level}`).classList.add("active");
      //    console.log(id)
    });
    // console.log(Idlev)
  }
}


// <button class="btn" onclick="my_modal_4.showModal()">open modal</button>

function modalFn(id){
    const url = (`https://openapi.programming-hero.com/api/word/${id}`)
    fetch(url)
        .then((res) => res.json())
        .then((data) => modalDt(data.data))

    const modalinfo = document.getElementById("modalInfo")
    modalinfo.innerHTML= ""
    
    function modalDt(myData){
        //   console.log(myData)
          let modalDiv = document.createElement("div")
        
           modalDiv.innerHTML =`
           
            <dialog id="my_modal_4" class="modal">
            <div class="modal-box w-11/12 max-w-5xl">
                <h1 class="text-lg font-bold">${myData.word} (<i class="fa-solid fa-microphone-lines"></i> <span>: ${myData.meaning}</span>)</h1>
                <p>Meaning</p>
                <p>${myData.meaning}</p>
                <h1>Example</h1>
                <p class="my-4">${myData.sentence}</p>
                <h2>সমার্থক শব্দ গুলো</h2>
                <div>
                   ${myData.synonyms.map(synonym => `<span">${synonym}</span>`)}
                </div>

                <div class="modal-action">
                <form method="dialog">
                    <button class="btn">Complete Learning</button>
                </form>
                </div>
            </div>
            </dialog>
                
                `
                
                // document.getElementById("wordId${myData.id}").shoeModal();
                
                
                modalinfo.appendChild(modalDiv)
                document.getElementById('my_modal_4').showModal()
                // // modalinfo.appendChild(modalDiv)
                
    }
}

function speakText(text) {
  console.log(text)
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US"; // English voice
  window.speechSynthesis.speak(speech);
  // alert("hi")
}

// Example usage:
// speakText("ami amar website a akta speking system add korta chai jano amar kisu text read kora dai");

      //  console.log('value'); // "Hello from function!"
