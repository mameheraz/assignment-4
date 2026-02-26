//2. Get Interview and Rejected List numbers
let interviewList = [];
let rejectedList = [];


// 1 At first get job numbers
let total = document.getElementById('total');
let interview = document.getElementById('interview');
let rejected = document.getElementById('rejected');

console.log(total, interview, rejected)

// 3. Get card child
const allCards = document.getElementById('all-cards');
const filterSection = document.getElementById("filtered-section");

function calculateCount() {
    total.innerText = allCards.children.length;
    interview.innerText = interviewList.length;
    rejected.innerText = rejectedList.length;
}

calculateCount()



// 4 Call buttons
const allFilterBtn = document.getElementById("all-filter-btn");
const interviewBtn = document.getElementById("interview-filter-btn");
const rejectedBtn = document.getElementById("rejected-filter-btn");


// 5. Click button Toggle Machine
function toggleStyle(id) {
    allFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    interviewBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    rejectedBtn.classList.remove('bg-[#3B82F6]', 'text-white')

    allFilterBtn.classList.add('bg-white', 'text-black')
    interviewBtn.classList.add('bg-white', 'text-black')
    rejectedBtn.classList.add('bg-white', 'text-black')

    if (id == 'interview-filter-btn'){
        allCards.classList.add('hidden');
        filterSection.classList.remove('hidden');
    }

        // define black to selected button

        const selected = document.getElementById(id);
    console.log(selected)
    selected.classList.remove('bg-white', 'text-black');
    selected.classList.add('bg-[#3B82F6]', 'text-white');
}

// 6 take main container with delegation

const mainContainer = document.querySelector('main')
mainContainer.addEventListener("click", function (event) {
    console.log(event.target.classList.contains('interview-btn'))


    if (event.target.classList.contains('interview-btn')) {
        const parentNode = event.target.parentNode.parentNode;
        const jobName = parentNode.querySelector('.job-name').innerText
        const designation = parentNode.querySelector('.designation').innerText
        const category = parentNode.querySelector('.category').innerText
        const jobStatus = parentNode.querySelector('.job-status').innerText
        const notes = parentNode.querySelector('.notes').innerText
        console.log(jobName, designation, category, jobStatus, notes)

        const cardInfo = {
            jobName,
            designation,
            category,
            jobStatus,
            notes
        }

        const jobExists = interviewList.find(item => item.jobName == cardInfo.jobName);
        parentNode.querySelector('.job-status').innerText = 'applied'
        if (!jobExists) {
            interviewList.push(cardInfo)
            console.log(interviewList)
        }
        renderInterview()
    }
})

function renderInterview() {
    filterSection.innerHTML = '';
    for (let interview of interviewList) {
        let div = document.createElement('div');
        div.className = 'space-y-1 bg-white rounded-[8px] p-5 border border-gray-200 flex justify-between';
        div.innerHTML = `
                        <div class="div-left">
                    <h2 class="job-name text-[18px] font-semibold text-[#002C5C]">Mobile First Corp</h2>
                    <p class=" designation text-4 font-extralight text-[#64748B] pb-[10px]">React Native Developer</p>
                    <p class="category text-4 font-extralight text-[#64748B] mb-2">Remote • Full-time • $130,000 -
                        $175,000
                    </p>
                    <button class="job-status btn bg-[#EEF4FF] uppercase mb-2 ">Not Applied</button>
                    <p class="notes text-4 font-extralight text-[#64748B] mb-3">Build cross-platform mobile applications
                        using React Native. Work on products used by millions of users worldwide.</p>
                    <div class="flex gap-2">
                        <button class="interview-btn btn btn-outline text-[#10B981]">interview</button>
                        <button class="rejected-btn btn btn-outline text-[#EF4444]">Rejected</button>
                    </div>
                </div>
        `
        filterSection.appendChild(div)
    }
}