let currentTab = "all";
const tabActive = ["bg-navy", "border-navy", "text-white"];
const tabInactive = ["bg-transparent", "border-slate-200", "text-slate-700","text-black"];

const allContainer = document.getElementById("all-container");//stat update
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("reject-container");
// console.log(allContainer ,interviewContainer,rejectedContainer);
const emptyStat = document.getElementById("empty-state");

function switchTab(tab) {
    console.log(tab);
    const tabs = ["all", "interview", "rejected"];
    currentTab = tab;

    // jai btn e click korbo seta active hobe tai for loop
    for (const t of tabs) {
        const tabName = document.getElementById('tab-' + t)
        // console.log(tabName);
        if(t === tab){
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);

        }
        else{
                

            tabName.classList.remove(...tabActive);
            tabName.classList.add(...tabInactive);
            
    }

}
const pages = [allContainer ,interviewContainer,rejectedContainer];
for(const section of pages){
    section.classList.add("hidden");
    // pages OR    (sobgula age hidden korlam karon kono tap a click kore alada vabe ase na akshate ase tai)
//  allContainer.classList.add("hidden");
// interviewContainer.classList.add("hidden");
// rejectedContainer.classList.add("hidden");
}

emptyStat.classList.add("hidden");
if(tab === "all"){
    allContainer.classList.remove("hidden");
    if(allContainer.children.length <1){
        emptyStat.classList.remove("hidden");

    }
}
else if(tab === "interview"){
    interviewContainer.classList.remove("hidden");
     if(interviewContainer.children.length <1){
        emptyStat.classList.remove("hidden");

    }
}
else{
    rejectedContainer.classList.remove("hidden");
     if(rejectedContainer.children.length <1){
        emptyStat.classList.remove("hidden");

    }
}
updateStat();
}
// stat update 
const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectStat = document.getElementById("stat-reject");
const availableStat = document.getElementById("available");



switchTab(currentTab);//imp






document.getElementById("jobs-container").addEventListener("click",function(event){
   const clickedElement = event.target;
//    console.log(clickedElement.parentNode.parentNode.parentNode.parentNode)

const card = clickedElement.closest(".card");  // closest mane kase nearly
const status = card.querySelector(".status")// card theke status ber koro
const parent = card.parentNode;

// console.log(card);
   
//    console.log(clickedElement)
   if(clickedElement.classList.contains("interview")){  // very very imp and see
    status.innerText = "interviewed";
    interviewContainer.appendChild(card);// ami card ke interview te pathabo tab kintu
    // updateStat();
        // console.log('iterview ciicked')

   }//line 70 - 73 imp
   if(clickedElement.classList.contains("rejected")){  // very very imp and see
        status.innerText = "rejected";
              rejectedContainer.appendChild(card);

        // updateStat();


    // console.log('rejected cicked')
   }
   if(clickedElement.classList.contains("delete")){  // very very imp and see
    // console.log('delete cicked')
   parent.removeChild(card);
//    updateStat();
   }
   updateStat();
});

function updateStat(){  //auu function ta bujar ase
// totalStat.innerText = allContainer.children.length;
// interviewStat.innerText = interviewContainer.children.length;
// rejectStat.innerText = rejectedContainer.children.length;

const counts ={

    all:allContainer.children.length,  
    interview :interviewContainer.children.length,  
    rejected : rejectedContainer.children.length

};
totalStat.innerText = counts.all; //counts["all"];
interviewStat.innerText = counts.interview; // counts["interview"];
rejectStat.innerText = counts.rejected; //counts["rejected"];

availableStat.innerText = counts.all;
if(counts[currentTab] < 1){
    emptyStat.classList.remove("hidden");
}
else{
    emptyStat.classList.add("hidden");
}

}
updateStat()
