// 2. Get Interview and Rejected List numbers
let interviewList = [];
let rejectedList = [];

// 1. At first get job numbers
let total = document.getElementById('total');
let interview = document.getElementById('interview');
let rejected = document.getElementById('rejected');

// 3. Get card child
const allCards = document.getElementById('all-cards');
const filterSection = document.getElementById("filtered-section");

function calculateCount() {
    total.innerText = allCards.children.length;
    interview.innerText = interviewList.length;
    rejected.innerText = rejectedList.length;
}

calculateCount();

// 4. Call buttons
const allFilterBtn = document.getElementById("all-filter-btn");
const interviewBtn = document.getElementById("interview-filter-btn");
const rejectedBtn = document.getElementById("rejected-filter-btn");

// 5. Click button Toggle Machine
function toggleStyle(id) {
    allFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white');
    interviewBtn.classList.remove('bg-[#3B82F6]', 'text-white');
    rejectedBtn.classList.remove('bg-[#3B82F6]', 'text-white');

    allFilterBtn.classList.add('bg-white', 'text-black');
    interviewBtn.classList.add('bg-white', 'text-black');
    rejectedBtn.classList.add('bg-white', 'text-black');

    if (id == 'interview-filter-btn') {
        allCards.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderInterview(); 
    } else if (id == 'rejected-filter-btn') {
        allCards.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderRejected(); 
    } else if (id == 'all-filter-btn') {
        allCards.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }

    const selected = document.getElementById(id);
    selected.classList.remove('bg-white', 'text-black');
    selected.classList.add('bg-[#3B82F6]', 'text-white');
}

// 6. take main container with delegation
const mainContainer = document.querySelector('main');
mainContainer.addEventListener("click", function (event) {
    
    if (event.target.classList.contains('interview-btn')) {
        const cardParent = event.target.closest('.div-left');
        const jobName = cardParent.querySelector('.job-name').innerText;
        
        const cardInfo = {
            jobName,
            designation: cardParent.querySelector('.designation').innerText,
            category: cardParent.querySelector('.category').innerText,
            jobStatus: 'applied',
            notes: cardParent.querySelector('.notes').innerText
        };

        const jobExists = interviewList.find(item => item.jobName == jobName);
        if (!jobExists) {
            interviewList.push(cardInfo);
        }
        rejectedList = rejectedList.filter(item => item.jobName !== jobName);
        cardParent.querySelector('.job-status').innerText = 'applied';

        calculateCount(); 
        renderInterview();
        renderRejected();
    }
    
    else if (event.target.classList.contains('rejected-btn')) {
        const cardParent = event.target.closest('.div-left');
        const jobName = cardParent.querySelector('.job-name').innerText;

        const cardInfo = {
            jobName,
            designation: cardParent.querySelector('.designation').innerText,
            category: cardParent.querySelector('.category').innerText,
            jobStatus: 'rejected',
            notes: cardParent.querySelector('.notes').innerText
        };

        const jobExists = rejectedList.find(item => item.jobName == jobName);
        if (!jobExists) {
            rejectedList.push(cardInfo);
        }

        interviewList = interviewList.filter(item => item.jobName !== jobName);

        
        cardParent.querySelector('.job-status').innerText = 'rejected';

        calculateCount();
        renderRejected();
        renderInterview();
    }
});

function renderInterview() {
    filterSection.innerHTML = '';
    for (let job of interviewList) {
        let div = document.createElement('div');
        div.className = 'space-y-1 bg-white rounded-[8px] p-5 border border-gray-200 flex justify-between';
        div.innerHTML = `
            <div class="div-left">
                <h2 class="job-name text-[18px] font-semibold text-[#002C5C]">${job.jobName}</h2>
                <p class="designation text-4 font-extralight text-[#64748B] pb-[10px]">${job.designation}</p>
                <p class="category text-4 font-extralight text-[#64748B] mb-2">${job.category}</p>
                <button class="job-status btn bg-[#EEF4FF] uppercase mb-2">${job.jobStatus}</button>
                <p class="notes text-4 font-extralight text-[#64748B] mb-3">${job.notes}</p>
                <div class="flex gap-2">
                    <button class="interview-btn btn btn-outline text-[#10B981]">interview</button>
                    <button class="rejected-btn btn btn-outline text-[#EF4444]">Rejected</button>
                </div>
            </div>
        `;
        filterSection.appendChild(div);
    }
}

function renderRejected() {
    filterSection.innerHTML = '';
    for (let job of rejectedList) {
        let div = document.createElement('div');
        div.className = 'space-y-1 bg-white rounded-[8px] p-5 border border-gray-200 flex justify-between';
        div.innerHTML = `
            <div class="div-left">
                <h2 class="job-name text-[18px] font-semibold text-[#002C5C]">${job.jobName}</h2>
                <p class="designation text-4 font-extralight text-[#64748B] pb-[10px]">${job.designation}</p>
                <p class="category text-4 font-extralight text-[#64748B] mb-2">${job.category}</p>
                <button class="job-status btn bg-red-50 text-red-600 uppercase mb-2">${job.jobStatus}</button>
                <p class="notes text-4 font-extralight text-[#64748B] mb-3">${job.notes}</p>
                <div class="flex gap-2">
                    <button class="interview-btn btn btn-outline text-[#10B981]">interview</button>
                    <button class="rejected-btn btn btn-outline text-[#EF4444]">Rejected</button>
                </div>
            </div>
        `;
        filterSection.appendChild(div);
    }
}