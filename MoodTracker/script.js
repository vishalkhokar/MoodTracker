Calendar = document.querySelector('.Calendar')
headervalue = document.querySelector('#header')
weekDays1 = document.querySelector('#weekDays')
allDates = document.querySelector('#dates')
allModes = document.querySelector('.allModes')
const currentday = new Date();

console.log(currentday)

const monthsArr = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
console.log(currentday.getMonth())

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let cmonth = monthsArr[currentday.getMonth()]
let year = currentday.getFullYear()
console.log(year)
headervalue.innerHTML = cmonth + "  " + year


let startdat = new Date(year, currentday.getMonth(), 1).getDay()
console.log('startDate', startdat)

let xx = currentday.getMonth()
console.log(xx)


let dayInMonth = new Date(year, xx + 1, 0).getDate()
console.log('ssssssss', dayInMonth)

for (let j = 0; j < startdat; j++) {
    let ttdays = document.createElement('div')
    allDates.append(ttdays)
}
let arr = []
for (let i = 1; i <= dayInMonth; i++) {
    let already=JSON.parse(localStorage.getItem('mood')) || []
  
    emtyobj = {
        'tarik': i
    }

    console.log('hhhhhhh')
    let ttdays = document.createElement('div')
    ttdays.classList.add('divas')
    ttdays.innerText = i
    allDates.append(ttdays)
    arr.push(emtyobj)
}

console.log(arr)
let stored = JSON.parse(localStorage.getItem('mood'))
if (!stored || stored.length === 0) {
    localStorage.setItem('mood', JSON.stringify(arr))
}


allDates.addEventListener('click', function (e) {
    let crrr = e.target.innerText
    console.log(e.target.innerText)
    let uu = JSON.parse(localStorage.getItem('mood'))
    if (e.target.innerText) {

        console.log(uu)
        allModes.style.position = "absolute"
        allModes.style.display = "flex"
    }
    allModes.addEventListener('click', function (e) {
        let mm = e.target.innerText
        console.log(mm)
        let xxxx=uu.map(item => {
            if (item.tarik == crrr) {
                return {
                    ...item,
                    tarik: mm
                }
            }
            return item
        })
        
        crrr=mm
        localStorage.setItem('mood',JSON.stringify(xxxx))
         allModes.style.display = "none"
        updateCal()
        console.log(xxxx)
    })
})

function updateCal(){
    let uu = JSON.parse(localStorage.getItem('mood'))
    let ddd=document.querySelectorAll('.divas')
    for (let i = 0; i <ddd.length; i++) {
       console.log(uu[i].tarik);
       ddd[i].innerText = uu[i].tarik;
}
}


function renderUI(){
        let uu = JSON.parse(localStorage.getItem('mood')) || []
        if(uu.length!==0){
        let ddd=document.querySelectorAll('.divas')
        // ddd.innerText=''
        for (let i = 0; i < ddd.length; i++) {
        ddd[i].innerText = uu[i].tarik
        }
        }
        else{

        }
    
}
renderUI()