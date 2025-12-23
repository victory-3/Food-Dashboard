// sidebar clicks //
function showSidebar() {    
    document.querySelector('.normal-container').style.width = '150px'
    document.querySelector('.normal-holder').style.display = 'block'
}   
function hideSidebar() {
    document.querySelector('.normal-container').style.width = '0px'
    document.querySelector('.normal-holder').style.display = 'none'   
}    

// pages buttons //
function showHome() {
    document.querySelector('.home-btn').style.border = '1px solid #fff'
    document.querySelector('.home-btn').style.backgroundColor = '#fff'
    document.querySelector('.home-page').style.display = 'block'

    document.querySelector('.menu-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.menu-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.menu-page').style.display = 'none'

    document.querySelector('.order-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.order-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.order-page').style.display = 'none'

    document.querySelector('.restaurant-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.spot-page').style.display = 'none'

    document.querySelector('.customer-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.customer-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.client-page').style.display = 'none'

    document.querySelector('.settings-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.settings-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.setup-page').style.display = 'none'
}

function showMenu() {
    document.querySelector('.menu-btn').style.border = '1px solid #fff'
    document.querySelector('.menu-btn').style.backgroundColor = '#fff'
    document.querySelector('.menu-page').style.display = 'block'

    document.querySelector('.home-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.home-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.home-page').style.display = 'none'

    document.querySelector('.order-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.order-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.order-page').style.display = 'none'

    document.querySelector('.restaurant-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.spot-page').style.display = 'none'

    document.querySelector('.customer-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.customer-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.client-page').style.display = 'none'

    document.querySelector('.settings-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.settings-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.setup-page').style.display = 'none'
}

function showOrder() {
    document.querySelector('.order-btn').style.border = '1px solid #fff'
    document.querySelector('.order-btn').style.backgroundColor = '#fff'
    document.querySelector('.order-page').style.display = 'block'

    document.querySelector('.home-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.home-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.home-page').style.display = 'none'

    document.querySelector('.menu-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.menu-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.menu-page').style.display = 'none'

    document.querySelector('.restaurant-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.spot-page').style.display = 'none'

    document.querySelector('.customer-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.customer-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.client-page').style.display = 'none'

    document.querySelector('.settings-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.settings-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.setup-page').style.display = 'none'

    notifyAlert.style.display = 'none'
}

function showRestaurant() {
    document.querySelector('.restaurant-btn').style.border = '1px solid #fff'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#fff'
    document.querySelector('.spot-page').style.display = 'block'

    document.querySelector('.home-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.home-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.home-page').style.display = 'none'

    document.querySelector('.menu-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.menu-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.menu-page').style.display = 'none'

    document.querySelector('.order-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.order-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.order-page').style.display = 'none'

    document.querySelector('.customer-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.customer-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.client-page').style.display = 'none'

    document.querySelector('.settings-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.settings-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.setup-page').style.display = 'none'
}

function showCustomer() {
    document.querySelector('.customer-btn').style.border = '1px solid #fff'
    document.querySelector('.customer-btn').style.backgroundColor = '#fff'
    document.querySelector('.client-page').style.display = 'block'

    document.querySelector('.home-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.home-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.home-page').style.display = 'none'

    document.querySelector('.menu-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.menu-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.menu-page').style.display = 'none'

    document.querySelector('.order-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.order-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.order-page').style.display = 'none'

    document.querySelector('.restaurant-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.spot-page').style.display = 'none'

    document.querySelector('.settings-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.settings-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.setup-page').style.display = 'none'
}

function showSettings() {
    document.querySelector('.settings-btn').style.border = '1px solid #fff'
    document.querySelector('.settings-btn').style.backgroundColor = '#fff'
    document.querySelector('.setup-page').style.display = 'block'

    document.querySelector('.home-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.home-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.home-page').style.display = 'none'

    document.querySelector('.menu-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.menu-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.menu-page').style.display = 'none'

    document.querySelector('.order-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.order-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.order-page').style.display = 'none'

    document.querySelector('.restaurant-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.restaurant-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.spot-page').style.display = 'none'

    document.querySelector('.customer-btn').style.border = '1px solid #ccffcc'
    document.querySelector('.customer-btn').style.backgroundColor = '#ccffcc'
    document.querySelector('.client-page').style.display = 'none'
}



// search feed input //
let searchBar = document.querySelector('#search')

let notifyPage = document.querySelector('.notification-page')

let errorPage = document.querySelector('.error-page')
let errorText = document.querySelector('.error-input')


let redDot = document.querySelector('.notify-dot')
let messageAlert = document.querySelector('.all-alert')

let frontPage = document.querySelector('.front-page')
let sushiPage = document.querySelector('.sushi-page')
let saladPage = document.querySelector('.salad-page')
let meatpiePage = document.querySelector('.meatpie-page')
let notificationPage = document.querySelector('.notification-page')

searchBar.addEventListener('search', function() {
    searchBar = document.querySelector('#search').value;

    let meatSushi = ['meat sushi','meatsushi']
    let vegetableSalad = ['vegetable salad','vegetablesalad']
    let meatPie = ['meat pie','meatpie']

    if (searchBar === meatSushi[0] || searchBar === meatSushi[1]) {
        frontPage.style.display = 'none'
        sushiPage.style.display = 'grid'
        saladPage.style.display = 'none'
        meatpiePage.style.display = 'none'
        notificationPage.style.display = 'none'

        errorPage.style.display = 'none'
        errorText.innerText = ''
    }
    else if (searchBar === vegetableSalad[0] || searchBar === vegetableSalad[1]) {
        frontPage.style.display = 'none'
        sushiPage.style.display = 'none'
        saladPage.style.display = 'grid'
        meatpiePage.style.display = 'none'
        notificationPage.style.display = 'none'

        errorPage.style.display = 'none'
        errorText.innerText = ''
    }
    else if (searchBar === meatPie[0] || searchBar === meatPie[1]) {
        frontPage.style.display = 'none'
        sushiPage.style.display = 'none'
        saladPage.style.display = 'none'
        meatpiePage.style.display = 'grid'
        notificationPage.style.display = 'none'

        errorPage.style.display = 'none'
        errorText.innerText = ''
    }
    else {
        frontPage.style.display = 'none'
        sushiPage.style.display = 'none'
        saladPage.style.display = 'none'
        meatpiePage.style.display = 'none'
        notificationPage.style.display = 'none'

        errorPage.style.display = 'block'
        errorText.innerText = 'Not available, check todays menu to see todays available feeds.'
    }
})

// Buying method //
let notifyAlert = document.querySelector('.all-alert')
notificationPage = document.querySelector('.notification-page')
let notifyDot = document.querySelector('.notify-dot')

let sushiBox1 = document.querySelector('.sushi-box1')
let buttonClick1 = document.querySelector('.btn-click-1')
let clonedSuchiBox1 = document.querySelector('.cloned-feeds-1')

let notificationButton = document.querySelector('.notify-click')

let counter1 = 0;
let feedsCounter1 = 0;

buttonClick1.addEventListener('click', function() {
    const clonedSushi = sushiBox1.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

let buttonClick2 = document.querySelector('.btn-click-2')
let sushiBox2 = document.querySelector('.sushi-box2')

counter1 = 0
buttonClick2.addEventListener('click', function() {
    const clonedSushi2 = sushiBox2.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi2).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

let buttonClick3 = document.querySelector('.btn-click-3')
let sushiBox3 = document.querySelector('.sushi-box3')

buttonClick3.addEventListener('click', function() {
    const clonedSushi3 = sushiBox3.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi3).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

let buttonClick4 = document.querySelector('.btn-click-4')
let sushiBox4 = document.querySelector('.sushi-box4')

buttonClick4.addEventListener('click', function() {
    const clonedSushi4 = sushiBox4.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi4).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

let buttonClick5 = document.querySelector('.btn-click-5')
let sushiBox5 = document.querySelector('.sushi-box5')

buttonClick5.addEventListener('click', function() {
    const clonedSushi5 = sushiBox5.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi5).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

let buttonClick6 = document.querySelector('.btn-click-6')
let sushiBox6 = document.querySelector('.sushi-box6')

buttonClick6.addEventListener('click', function() {
    const clonedSushi6 = sushiBox6.cloneNode(true)

    clonedSuchiBox1.appendChild(clonedSushi6).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter1 ++;
    document.querySelector('.count-1').innerText = feedsCounter1;
})

notificationButton.addEventListener('click', function() {
    frontPage.style.display = 'none'
        sushiPage.style.display = 'none'
        saladPage.style.display = 'none'
        meatpiePage.style.display = 'none'

        errorPage.style.display = 'none'
        errorText.innerText = ''

        notificationPage.style.display = 'block'

        notifyAlert.style.display = 'none'
        notifyAlert.innerText = ''
        notifyDot.style.display = 'none'
})
// vegetablesalad buttons clicks //
let cloneHolder2 = document.querySelector('.cloned-feeds-2')
let saladBox1 = document.querySelector('.salad-box1')
let saladBtnClick1 = document.querySelector('.btn-click-7')

let feedsCounter2 = 0

saladBtnClick1.addEventListener('click', function() {
    const clonedSaladBox1 = saladBox1.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox1).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

let saladBtnClick2 = document.querySelector('.btn-click-8')
let saladBox2 = document.querySelector('.salad-box2')

saladBtnClick2.addEventListener('click', function() {
    const clonedSaladBox2 = saladBox2.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox2).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

let saladBtnClick3 = document.querySelector('.btn-click-9')
let saladBox3 = document.querySelector('.salad-box3')

saladBtnClick3.addEventListener('click', function() {
    const clonedSaladBox3 = saladBox3.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox3).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

let saladBtnClick4 = document.querySelector('.btn-click-10')
let saladBox4 = document.querySelector('.salad-box4')

saladBtnClick4.addEventListener('click', function() {
    const clonedSaladBox4 = saladBox4.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox4).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

let saladBtnClick5 = document.querySelector('.btn-click-11')
let saladBox5 = document.querySelector('.salad-box5')

saladBtnClick5.addEventListener('click', function() {
    const clonedSaladBox5 = saladBox5.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox5).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

let saladBtnClick6 = document.querySelector('.btn-click-12')
let saladBox6 = document.querySelector('.salad-box6')

saladBtnClick6.addEventListener('click', function() {
    const clonedSaladBox6 = saladBox6.cloneNode(true)

    cloneHolder2.appendChild(clonedSaladBox6).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter2 ++;
    document.querySelector('.count-2').innerText = feedsCounter2;
})

// vegetablesalad buttons clicks //
let cloneHolder3 = document.querySelector('.cloned-feeds-3')
let meatpieBox1 = document.querySelector('.meatpie-box1')
let meatpieBtnClick1 = document.querySelector('.btn-click-13')

let feedsCounter3 = 0

meatpieBtnClick1.addEventListener('click', function() {
    const clonedMeatpieBox1 = meatpieBox1.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox1).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

let meatpieBox2 = document.querySelector('.meatpie-box2')
let meatpieBtnClick2 = document.querySelector('.btn-click-14')
meatpieBtnClick2.addEventListener('click', function() {
    const clonedMeatpieBox2 = meatpieBox2.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox2).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

let meatpieBox3 = document.querySelector('.meatpie-box3')
let meatpieBtnClick3 = document.querySelector('.btn-click-15')
meatpieBtnClick3.addEventListener('click', function() {
    const clonedMeatpieBox3 = meatpieBox3.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox3).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

let meatpieBox4 = document.querySelector('.meatpie-box4')
let meatpieBtnClick4 = document.querySelector('.btn-click-16')
meatpieBtnClick4.addEventListener('click', function() {
    const clonedMeatpieBox4 = meatpieBox4.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox4).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

let meatpieBox5 = document.querySelector('.meatpie-box5')
let meatpieBtnClick5 = document.querySelector('.btn-click-17')
meatpieBtnClick5.addEventListener('click', function() {
    const clonedMeatpieBox5 = meatpieBox5.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox5).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

let meatpieBox6 = document.querySelector('.meatpie-box6')
let meatpieBtnClick6 = document.querySelector('.btn-click-18')
meatpieBtnClick6.addEventListener('click', function() {
    const clonedMeatpieBox6 = meatpieBox6.cloneNode(true)

    cloneHolder3.appendChild(clonedMeatpieBox6).style.marginTop = '14px'

    notifyDot.style.display = 'block'
    counter1 ++;
    document.querySelector('.counter').innerText = counter1

    notifyAlert.style.display = 'block'
    notifyAlert.innerText = 'Click to see all feeds you purchased'

    feedsCounter3 ++;
    document.querySelector('.count-3').innerText = feedsCounter3;
})

// gender selection //
function showGenderOption() {
    document.querySelector('.gender-selection').style.display = 'block'
}
function hideGenderOption() {
    document.querySelector('.gender-selection').style.display = 'none'
}

// gender button //
function showMale() {
    document.querySelector('.male').style.display = 'flex'
    document.querySelector('.female').style.display = 'none'
}
function showFemale() {
    document.querySelector('.female').style.display = 'flex'
    document.querySelector('.male').style.display = 'none'
}

// sticky note clicks //
function showNextBox() {
    document.querySelector('.box2-flex1').style.display = 'none'
    document.querySelector('.box2-flex2').style.display = 'block'
}
function showPrevBox() {
    document.querySelector('.box2-flex2').style.display = 'none'
    document.querySelector('.box2-flex1').style.display = 'block'
}

// items click //
let showAll = document.querySelector('.text-changer p:first-child')
let showLess = document.querySelector('.text-changer p:last-child')
let scrollbarSpace = document.querySelectorAll('.items-amount')

let itemsList = document.querySelector('.items-box')

showAll.addEventListener('click', function() {
    itemsList.style.overflow = 'auto'

    showAll.style.display = 'none'
    showLess.style.display = 'flex'

    scrollbarSpace.forEach(text => {
        text.style.marginRight = '6px'
    })
})
showLess.addEventListener('click', function() {
    itemsList.style.overflow = 'hidden'

    showLess.style.display = 'none'
    showAll.style.display = 'flex'

    scrollbarSpace.forEach(text => {
        text.style.marginRight = '0px'
    })
})

// menu slides //
function showNum1() {
    document.querySelector('.slf-1').style.width = '100%'
    document.querySelector('.slf-1').style.border = '1px solid #9999'
    document.querySelector('.slf-1').style.padding = '5px'
    document.querySelector('.slw-1').style.display = 'block'
}
function showSlide1() {
    document.querySelector('.slf-1').style.width = '0%'
    document.querySelector('.slf-1').style.padding = '0px'
    document.querySelector('.slf-1').style.border = '0px'
    document.querySelector('.slw-1').style.display = 'none'
}

function showNum2() {
    document.querySelector('.slf-2').style.width = '100%'
    document.querySelector('.slf-2').style.border = '1px solid #9999'
    document.querySelector('.slf-2').style.padding = '5px'
    document.querySelector('.slw-2').style.display = 'block'
}
function showSlide2() {
    document.querySelector('.slf-2').style.width = '0%'
    document.querySelector('.slf-2').style.padding = '0px'
    document.querySelector('.slf-2').style.border = '0px'
    document.querySelector('.slw-2').style.display = 'none'
}

function showNum3() {
    document.querySelector('.slf-3').style.width = '100%'
    document.querySelector('.slf-3').style.border = '1px solid #9999'
    document.querySelector('.slf-3').style.padding = '5px'
    document.querySelector('.slw-3').style.display = 'block'
}
function showSlide3() {
    document.querySelector('.slf-3').style.width = '0%'
    document.querySelector('.slf-3').style.padding = '0px'
    document.querySelector('.slf-3').style.border = '0px'
    document.querySelector('.slw-3').style.display = 'none'
}

function showNum4() {
    document.querySelector('.slf-4').style.width = '100%'
    document.querySelector('.slf-4').style.border = '1px solid #9999'
    document.querySelector('.slf-4').style.padding = '5px'
    document.querySelector('.slw-4').style.display = 'block'
}
function showSlide4() {
    document.querySelector('.slf-4').style.width = '0%'
    document.querySelector('.slf-4').style.padding = '0px'
    document.querySelector('.slf-4').style.border = '0px'
    document.querySelector('.slw-4').style.display = 'none'
}

function showNum5() {
    document.querySelector('.slf-5').style.width = '100%'
    document.querySelector('.slf-5').style.border = '1px solid #9999'
    document.querySelector('.slf-5').style.padding = '5px'
    document.querySelector('.slw-5').style.display = 'block'
}
function showSlide5() {
    document.querySelector('.slf-5').style.width = '0%'
    document.querySelector('.slf-5').style.padding = '0px'
    document.querySelector('.slf-5').style.border = '0px'
    document.querySelector('.slw-5').style.display = 'none'
}
function showNum6() {
    document.querySelector('.slf-6').style.width = '100%'
    document.querySelector('.slf-6').style.border = '1px solid #9999'
    document.querySelector('.slf-6').style.padding = '5px'
    document.querySelector('.slw-6').style.display = 'block'
}
function showSlide6() {
    document.querySelector('.slf-6').style.width = '0%'
    document.querySelector('.slf-6').style.padding = '0px'
    document.querySelector('.slf-6').style.border = '0px'
    document.querySelector('.slw-6').style.display = 'none'
}

// order workings //
let checkBtn1 = document.querySelector('#checkbox-1')
let checkBoxImg1 = document.querySelector('.items-img-1 img')
let checkBoxName1 = document.querySelector('.checkbox1-name')

let imageHolder1 = document.querySelector('.inside-img-1')
let nameHolder1 = document.querySelector('.first-name-1')
let priceHolder1 = document.querySelector('.first-name-2')
let secPriceHolder1 = document.querySelector('.doller-1')

let itemQuantity1 = document.querySelector('.qty-1')
let increaseBtn = document.querySelector('.multiplier1')

let itemsHolder1 = document.querySelector('.item-holder-1')

let loop1 = 0

let isCloned = false
let clone1, clone2

function multiplyNumber1() {
    loop1++
    itemQuantity1.innerText = loop1;
}

checkBtn1.addEventListener('click', function() {
    checkBoxImg1 = document.querySelector('.items-img-1 img')
    checkBoxName1 = document.querySelector('.checkbox1-name')

    if (!isCloned) {
        cloneItem1 = checkBoxImg1.cloneNode(true);

        cloneItem1.id = 'cloneItem1';
        imageHolder1.appendChild(cloneItem1);

        cloneItem1.style.width = '100%'
        cloneItem1.style.height = '100%'
        cloneItem1.style.borderRadius = '50%'

        priceHolder1.innerText = '80.00'
        secPriceHolder1.innerText = '80.00'

        cloneItem2 = checkBoxName1.cloneNode(true);
        cloneItem2.id = 'cloneItem2';
        nameHolder1.appendChild(cloneItem2);

        loop1++
        itemQuantity1.innerText = loop1;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned = true;
    } else {
        const toRemove1 = document.querySelector('#cloneItem1');
        const toRemove2 = document.querySelector('#cloneItem2');

        if (toRemove1) {
            imageHolder1.removeChild(toRemove1);
        }    
        if (toRemove2) {
            nameHolder1.removeChild(toRemove2)
        }    
        priceHolder1.innerText = ''
        secPriceHolder1.innerText = ''

        loop1 = 0
        itemQuantity1.innerText = loop1;

        isCloned = false;
    }
})

let removeItem = document.querySelector('.delete-item-1 button')
function cancileItem1() {
    itemsHolder1.style.display = 'none'
}

let checkBtn2 = document.querySelector('#checkbox-2')
let checkBoxImg2 = document.querySelector('.items-img-2 img')
let checkBoxName2 = document.querySelector('.checkbox2-name')

let imageHolder2 = document.querySelector('.inside-img-2')
let nameHolder2 = document.querySelector('.sec-name-1')
let priceHolder2 = document.querySelector('.sec-name-2')
let secPriceHolder2 = document.querySelector('.doller-2')

let itemQuantity2 = document.querySelector('.qty-2')

let isCloned2 = false
let secCloneItem1, secCloneItem2

let loop2 = 0

function multiplyNumber2() {
    loop2++
    itemQuantity2.innerText = loop2;
}

checkBtn2.addEventListener('click', function() {
    if (!isCloned2) {
        secCloneItem1 = checkBoxImg2.cloneNode(true);

        secCloneItem1.id = 'secCloneItem1';
        imageHolder2.appendChild(secCloneItem1);

        secCloneItem1.style.width = '100%'
        secCloneItem1.style.height = '100%'
        secCloneItem1.style.borderRadius = '50%';

        secCloneItem2 = checkBoxName2.cloneNode(true);

        secCloneItem2.id = 'secCloneItem2';
        nameHolder2.appendChild(secCloneItem2)

        priceHolder2.innerText = '20.00'
        secPriceHolder2.innerText  = priceHolder2.innerText

        loop2++
        itemQuantity2.innerText = loop2;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned2 = true;
    } else {
        const secToRemove1 = document.querySelector('#secCloneItem1')
        const secToRemove2 = document.querySelector('#secCloneItem2')

        if (secToRemove1) {
            imageHolder2.removeChild(secToRemove1);
        }
        if (secToRemove2) {
            nameHolder2.removeChild(secToRemove2)
        }
        priceHolder2.innerText = ''
        secPriceHolder2.innerText  = ''

        loop2 = 0
        itemQuantity2.innerText = loop2;

        isCloned2 = false;
    }
})
function cancileItem2() {
    document.querySelector('.item-holder-2').style.display = 'none'
}

let checkBtn3 = document.querySelector('#checkbox-3')
let checkBoxImg3 = document.querySelector('.items-img-3 img')
let checkBoxName3 = document.querySelector('.checkbox3-name')

let imageHolder3 = document.querySelector('.inside-img-3')
let nameHolder3 = document.querySelector('.third-name-1')
let priceHolder3 = document.querySelector('.third-name-2')
let secPriceHolder3 = document.querySelector('.doller-3')

let itemQuantity3 = document.querySelector('.qty-3')

let isCloned3 = false
let thirdCloneItem1, thirdCloneItem2

let loop3 = 0

function multiplyNumber3() {
    loop3++
    itemQuantity3.innerText = loop3;
}

checkBtn3.addEventListener('click', function() {
    if (!isCloned3) {
        thirdCloneItem1 = checkBoxImg3.cloneNode(true);

        thirdCloneItem1.id = 'thirdCloneItem1';
        imageHolder3.appendChild(thirdCloneItem1);

        thirdCloneItem1.style.width = '100%'
        thirdCloneItem1.style.height = '100%'
        thirdCloneItem1.style.borderRadius = '50%';

        thirdCloneItem2 = checkBoxName3.cloneNode(true);

        thirdCloneItem2.id = 'thirdCloneItem2';
        nameHolder3.appendChild(thirdCloneItem2)

        priceHolder3.innerText = '12.00'
        secPriceHolder3.innerText  = priceHolder3.innerText

        loop3++
        itemQuantity3.innerText = loop3;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned3 = true;
    } else {
        const thirdToRemove1 = document.querySelector('#thirdCloneItem1')
        const thirdToRemove2 = document.querySelector('#thirdCloneItem2')

        if (thirdToRemove1) {
            imageHolder3.removeChild(thirdToRemove1);
        }
        if (thirdToRemove2) {
            nameHolder3.removeChild(thirdToRemove2)
        }
        priceHolder3.innerText = ''
        secPriceHolder3.innerText  = ''

        loop3 = 0
        itemQuantity3.innerText = loop3;

        isCloned3 = false;
    }
})
function cancileItem3() {
    document.querySelector('.item-holder-3').style.display = 'none'
}

let checkBtn4 = document.querySelector('#checkbox-4')
let checkBoxImg4 = document.querySelector('.items-img-4 img')
let checkBoxName4 = document.querySelector('.checkbox4-name')

let imageHolder4 = document.querySelector('.inside-img-4')
let nameHolder4 = document.querySelector('.forth-name-1')
let priceHolder4 = document.querySelector('.forth-name-2')
let secPriceHolder4 = document.querySelector('.doller-4')

let itemQuantity4 = document.querySelector('.qty-4')

let isCloned4 = false
let forthCloneItem1, forthCloneItem2

let loop4 = 0

function multiplyNumber4() {
    loop4++
    itemQuantity4.innerText = loop4;
}

checkBtn4.addEventListener('click', function() {
    if (!isCloned4) {
        forthCloneItem1 = checkBoxImg4.cloneNode(true);

        forthCloneItem1.id = 'forthCloneItem1';
        imageHolder4.appendChild(forthCloneItem1);

        forthCloneItem1.style.width = '100%'
        forthCloneItem1.style.height = '100%'
        forthCloneItem1.style.borderRadius = '50%';

        forthCloneItem2 = checkBoxName4.cloneNode(true);

        forthCloneItem2.id = 'forthCloneItem2';
        nameHolder4.appendChild(forthCloneItem2)

        priceHolder4.innerText = '15.00'
        secPriceHolder4.innerText  = priceHolder4.innerText

        loop4++
        itemQuantity4.innerText = loop4;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned4 = true;
    } else {
        const forthToRemove1 = document.querySelector('#forthCloneItem1')
        const forthToRemove2 = document.querySelector('#forthCloneItem2')

        if (forthToRemove1) {
            imageHolder4.removeChild(forthToRemove1);
        }
        if (forthToRemove2) {
            nameHolder4.removeChild(forthToRemove2)
        }
        priceHolder4.innerText = ''
        secPriceHolder4.innerText  = ''

        loop4 = 0
        itemQuantity4.innerText = loop4;

        isCloned4 = false;
    }
})
function cancileItem4() {
    document.querySelector('.item-holder-4').style.display = 'none'
}

let checkBtn5 = document.querySelector('#checkbox-5')
let checkBoxImg5 = document.querySelector('.items-img-5 img')
let checkBoxName5 = document.querySelector('.checkbox5-name')

let imageHolder5 = document.querySelector('.inside-img-5')
let nameHolder5 = document.querySelector('.fifth-name-1')
let priceHolder5 = document.querySelector('.fifth-name-2')
let secPriceHolder5 = document.querySelector('.doller-5')

let itemQuantity5 = document.querySelector('.qty-5')

let isCloned5 = false
let fifthCloneItem1, fifthCloneItem2

let loop5 = 0

function multiplyNumber5() {
    loop5++
    itemQuantity5.innerText = loop5;
}

checkBtn5.addEventListener('click', function() {
    if (!isCloned5) {
        fifthCloneItem1 = checkBoxImg5.cloneNode(true);

        fifthCloneItem1.id = 'fifthCloneItem1';
        imageHolder5.appendChild(fifthCloneItem1);

        fifthCloneItem1.style.width = '100%'
        fifthCloneItem1.style.height = '100%'
        fifthCloneItem1.style.borderRadius = '50%';

        fifthCloneItem2 = checkBoxName5.cloneNode(true);

        fifthCloneItem2.id = 'fifthCloneItem2';
        nameHolder5.appendChild(fifthCloneItem2)

        priceHolder5.innerText = '8.00'
        secPriceHolder5.innerText  = priceHolder5.innerText

        loop5++
        itemQuantity5.innerText = loop5;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned5 = true;
    } else {
        const fifthToRemove1 = document.querySelector('#fifthCloneItem1')
        const fifthToRemove2 = document.querySelector('#fifthCloneItem2')

        if (fifthToRemove1) {
            imageHolder5.removeChild(fifthToRemove1);
        }
        if (fifthToRemove2) {
            nameHolder5.removeChild(fifthToRemove2)
        }
        priceHolder5.innerText = ''
        secPriceHolder5.innerText  = ''

        loop5 = 0
        itemQuantity5.innerText = loop5;

        isCloned5 = false;
    }
})
function cancileItem5() {
    document.querySelector('.item-holder-5').style.display = 'none'
}

let checkBtn6 = document.querySelector('#checkbox-6')
let checkBoxImg6 = document.querySelector('.items-img-6 img')
let checkBoxName6 = document.querySelector('.checkbox6-name')

let imageHolder6 = document.querySelector('.inside-img-6')
let nameHolder6 = document.querySelector('.sixth-name-1')
let priceHolder6 = document.querySelector('.sixth-name-2')
let secPriceHolder6 = document.querySelector('.doller-6')

let itemQuantity6 = document.querySelector('.qty-6')

let isCloned6 = false
let sixthCloneItem1, sixthCloneItem2

let loop6 = 0

function multiplyNumber6() {
    loop6++
    itemQuantity6.innerText = loop6;
}

checkBtn6.addEventListener('click', function() {
    if (!isCloned6) {
        sixthCloneItem1 = checkBoxImg6.cloneNode(true);

        sixthCloneItem1.id = 'sixthCloneItem1';
        imageHolder6.appendChild(sixthCloneItem1);

        sixthCloneItem1.style.width = '100%'
        sixthCloneItem1.style.height = '100%'
        sixthCloneItem1.style.borderRadius = '50%';

        sixthCloneItem2 = checkBoxName6.cloneNode(true);

        sixthCloneItem2.id = 'sixthCloneItem2';
        nameHolder6.appendChild(sixthCloneItem2)

        priceHolder6.innerText = '22.00'
        secPriceHolder6.innerText  = priceHolder6.innerText

        loop6++
        itemQuantity6.innerText = loop6;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned6 = true;
    } else {
        const sixthToRemove1 = document.querySelector('#sixthCloneItem1')
        const sixthToRemove2 = document.querySelector('#sixthCloneItem2')

        if (sixthToRemove1) {
            imageHolder6.removeChild(sixthToRemove1);
        }
        if (sixthToRemove2) {
            nameHolder6.removeChild(sixthToRemove2)
        }
        priceHolder6.innerText = ''
        secPriceHolder6.innerText  = ''

        loop6 = 0
        itemQuantity6.innerText = loop6;

        isCloned6 = false;
    }
})
function cancileItem6() {
    document.querySelector('.item-holder-6').style.display = 'none'
}

let checkBtn7 = document.querySelector('#checkbox-7')
let checkBoxImg7 = document.querySelector('.items-img-7 img')
let checkBoxName7 = document.querySelector('.checkbox7-name')

let imageHolder7 = document.querySelector('.inside-img-7')
let nameHolder7 = document.querySelector('.sevth-name-1')
let priceHolder7 = document.querySelector('.sevth-name-2')
let secPriceHolder7 = document.querySelector('.doller-7')

let itemQuantity7 = document.querySelector('.qty-7')

let isCloned7 = false
let sevthCloneItem1, sevthCloneItem2

let loop7 = 0

function multiplyNumber7() {
    loop7++
    itemQuantity7.innerText = loop7;
}

checkBtn7.addEventListener('click', function() {
    if (!isCloned7) {
        sevthCloneItem1 = checkBoxImg7.cloneNode(true);

        sevthCloneItem1.id = 'sevthCloneItem1';
        imageHolder7.appendChild(sevthCloneItem1);

        sevthCloneItem1.style.width = '100%'
        sevthCloneItem1.style.height = '100%'
        sevthCloneItem1.style.borderRadius = '50%';

        sevthCloneItem2 = checkBoxName7.cloneNode(true);

        sevthCloneItem2.id = 'sevthCloneItem2';
        nameHolder7.appendChild(sevthCloneItem2)

        priceHolder7.innerText = '5.00'
        secPriceHolder7.innerText  = priceHolder7.innerText

        loop7++
        itemQuantity7.innerText = loop7;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned7 = true;
    } else {
        const sevthToRemove1 = document.querySelector('#sevthCloneItem1')
        const sevthToRemove2 = document.querySelector('#sevthCloneItem2')

        if (sevthToRemove1) {
            imageHolder7.removeChild(sevthToRemove1);
        }
        if (sevthToRemove2) {
            nameHolder7.removeChild(sevthToRemove2)
        }
        priceHolder7.innerText = ''
        secPriceHolder7.innerText  = ''

        loop7 = 0
        itemQuantity7.innerText = loop7;

        isCloned7 = false;
    }
})
function cancileItem7() {
    document.querySelector('.item-holder-7').style.display = 'none'
}

let checkBtn8 = document.querySelector('#checkbox-8')
let checkBoxImg8 = document.querySelector('.items-img-8 img')
let checkBoxName8 = document.querySelector('.checkbox8-name')

let imageHolder8 = document.querySelector('.inside-img-8')
let nameHolder8 = document.querySelector('.eigth-name-1')
let priceHolder8 = document.querySelector('.eigth-name-2')
let secPriceHolder8 = document.querySelector('.doller-8')

let itemQuantity8 = document.querySelector('.qty-8')

let isCloned8 = false
let eigthCloneItem1, eigthCloneItem2

let loop8 = 0

function multiplyNumber8() {
    loop8++
    itemQuantity8.innerText = loop8;
}

checkBtn8.addEventListener('click', function() {
    if (!isCloned8) {
        eigthCloneItem1 = checkBoxImg8.cloneNode(true);

        eigthCloneItem1.id = 'eigthCloneItem1';
        imageHolder8.appendChild(eigthCloneItem1);

        eigthCloneItem1.style.width = '100%'
        eigthCloneItem1.style.height = '100%'
        eigthCloneItem1.style.borderRadius = '50%';

        eigthCloneItem2 = checkBoxName8.cloneNode(true);

        eigthCloneItem2.id = 'eigthCloneItem2';
        nameHolder8.appendChild(eigthCloneItem2)

        priceHolder8.innerText = '11.00'
        secPriceHolder8.innerText  = priceHolder8.innerText

        loop8++
        itemQuantity8.innerText = loop8;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned8 = true;
    } else {
        const eigthToRemove1 = document.querySelector('#eigthCloneItem1')
        const eigthToRemove2 = document.querySelector('#eigthCloneItem2')

        if (eigthToRemove1) {
            imageHolder8.removeChild(eigthToRemove1);
        }
        if (eigthToRemove2) {
            nameHolder8.removeChild(eigthToRemove2)
        }
        priceHolder8.innerText = ''
        secPriceHolder8.innerText  = ''

        loop8 = 0
        itemQuantity8.innerText = loop8;

        isCloned8 = false;
    }
})
function cancileItem8() {
    document.querySelector('.item-holder-8').style.display = 'none'
}

let checkBtn9 = document.querySelector('#checkbox-9')
let checkBoxImg9 = document.querySelector('.items-img-9 img')
let checkBoxName9 = document.querySelector('.checkbox9-name')

let imageHolder9 = document.querySelector('.inside-img-9')
let nameHolder9 = document.querySelector('.ninth-name-1')
let priceHolder9 = document.querySelector('.ninth-name-2')
let secPriceHolder9 = document.querySelector('.doller-9')

let itemQuantity9 = document.querySelector('.qty-9')

let isCloned9 = false
let ninthCloneItem1, ninthCloneItem2

let loop9 = 0

function multiplyNumber9() {
    loop9++
    itemQuantity9.innerText = loop9;
}

checkBtn9.addEventListener('click', function() {
    if (!isCloned9) {
        ninthCloneItem1 = checkBoxImg9.cloneNode(true);

        ninthCloneItem1.id = 'ninthCloneItem1';
        imageHolder9.appendChild(ninthCloneItem1);

        ninthCloneItem1.style.width = '100%'
        ninthCloneItem1.style.height = '100%'
        ninthCloneItem1.style.borderRadius = '50%';

        ninthCloneItem2 = checkBoxName9.cloneNode(true);

        ninthCloneItem2.id = 'ninthCloneItem2';
        nameHolder9.appendChild(ninthCloneItem2)

        priceHolder9.innerText = '9.00'
        secPriceHolder9.innerText  = priceHolder9.innerText

        loop9++
        itemQuantity9.innerText = loop9;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned9 = true;
    } else {
        const ninthToRemove1 = document.querySelector('#ninthCloneItem1')
        const ninthToRemove2 = document.querySelector('#ninthCloneItem2')

        if (ninthToRemove1) {
            imageHolder9.removeChild(ninthToRemove1);
        }
        if (ninthToRemove2) {
            nameHolder9.removeChild(ninthToRemove2)
        }
        priceHolder9.innerText = ''
        secPriceHolder9.innerText  = ''

        loop9 = 0
        itemQuantity9.innerText = loop9;

        isCloned9 = false;
    }
})
function cancileItem9() {
    document.querySelector('.item-holder-9').style.display = 'none'
}

let checkBtn10 = document.querySelector('#checkbox-10')
let checkBoxImg10 = document.querySelector('.items-img-10 img')
let checkBoxName10 = document.querySelector('.checkbox10-name')

let imageHolder10 = document.querySelector('.inside-img-10')
let nameHolder10 = document.querySelector('.tenth-name-1')
let priceHolder10 = document.querySelector('.tenth-name-2')
let secPriceHolder10 = document.querySelector('.doller-10')

let itemQuantity10 = document.querySelector('.qty-10')

let isCloned10 = false
let tenthCloneItem1, tenthCloneItem2

let loop10 = 0

function multiplyNumber10() {
    loop10++
    itemQuantity10.innerText = loop10;
}

checkBtn10.addEventListener('click', function() {
    if (!isCloned10) {
        tenthCloneItem1 = checkBoxImg10.cloneNode(true);

        tenthCloneItem1.id = 'tenthCloneItem1';
        imageHolder10.appendChild(tenthCloneItem1);

        tenthCloneItem1.style.width = '100%'
        tenthCloneItem1.style.height = '100%'
        tenthCloneItem1.style.borderRadius = '50%';

        tenthCloneItem2 = checkBoxName10.cloneNode(true);

        tenthCloneItem2.id = 'tenthCloneItem2';
        nameHolder10.appendChild(tenthCloneItem2)

        priceHolder10.innerText = '7.00'
        secPriceHolder10.innerText  = priceHolder10.innerText

        loop10++
        itemQuantity10.innerText = loop10;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned10 = true;
    } else {
        const tenthToRemove1 = document.querySelector('#tenthCloneItem1')
        const tenthToRemove2 = document.querySelector('#tenthCloneItem2')

        if (tenthToRemove1) {
            imageHolder10.removeChild(tenthToRemove1);
        }
        if (tenthToRemove2) {
            nameHolder10.removeChild(tenthToRemove2)
        }
        priceHolder10.innerText = ''
        secPriceHolder10.innerText  = ''

        loop10 = 0
        itemQuantity10.innerText = loop10;

        isCloned10 = false;
    }
})
function cancileItem10() {
    document.querySelector('.item-holder-10').style.display = 'none'
}

let checkBtn11 = document.querySelector('#checkbox-11')
let checkBoxImg11 = document.querySelector('.items-img-11 img')
let checkBoxName11 = document.querySelector('.checkbox11-name')

let imageHolder11 = document.querySelector('.inside-img-11')
let nameHolder11 = document.querySelector('.elenth-name-1')
let priceHolder11 = document.querySelector('.elenth-name-2')
let secPriceHolder11 = document.querySelector('.doller-11')

let itemQuantity11 = document.querySelector('.qty-11')

let isCloned11 = false
let elenthCloneItem1, elenthCloneItem2

let loop11 = 0

function multiplyNumber11() {
    loop11++
    itemQuantity11.innerText = loop11;
}

checkBtn11.addEventListener('click', function() {
    if (!isCloned11) {
        elenthCloneItem1 = checkBoxImg11.cloneNode(true);

        elenthCloneItem1.id = 'elenthCloneItem1';
        imageHolder11.appendChild(elenthCloneItem1);

        elenthCloneItem1.style.width = '100%'
        elenthCloneItem1.style.height = '100%'
        elenthCloneItem1.style.borderRadius = '50%';

        elenthCloneItem2 = checkBoxName11.cloneNode(true);

        elenthCloneItem2.id = 'elenthCloneItem2';
        nameHolder11.appendChild(elenthCloneItem2)

        priceHolder11.innerText = '21.00'
        secPriceHolder11.innerText  = priceHolder11.innerText

        loop11++
        itemQuantity11.innerText = loop11;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned11 = true;
    } else {
        const elenthToRemove1 = document.querySelector('#elenthCloneItem1')
        const elenthToRemove2 = document.querySelector('#elenthCloneItem2')

        if (elenthToRemove1) {
            imageHolder11.removeChild(elenthToRemove1);
        }
        if (elenthToRemove2) {
            nameHolder11.removeChild(elenthToRemove2)
        }
        priceHolder11.innerText = ''
        secPriceHolder11.innerText  = ''

        loop11 = 0
        itemQuantity11.innerText = loop11;

        isCloned11 = false;
    }
})
function cancileItem11() {
    document.querySelector('.item-holder-11').style.display = 'none'
}

let checkBtn12 = document.querySelector('#checkbox-12')
let checkBoxImg12 = document.querySelector('.items-img-12 img')
let checkBoxName12 = document.querySelector('.checkbox12-name')

let imageHolder12 = document.querySelector('.inside-img-12')
let nameHolder12 = document.querySelector('.telenth-name-1')
let priceHolder12 = document.querySelector('.telenth-name-2')
let secPriceHolder12 = document.querySelector('.doller-12')

let itemQuantity12 = document.querySelector('.qty-12')

let isCloned12 = false
let telenthCloneItem1, telenthCloneItem2

let loop12 = 0

function multiplyNumber12() {
    loop12++
    itemQuantity12.innerText = loop12;
}

checkBtn12.addEventListener('click', function() {
    if (!isCloned12) {
        telenthCloneItem1 = checkBoxImg12.cloneNode(true);

        telenthCloneItem1.id = 'telenthCloneItem1';
        imageHolder12.appendChild(telenthCloneItem1);

        telenthCloneItem1.style.width = '100%'
        telenthCloneItem1.style.height = '100%'
        telenthCloneItem1.style.borderRadius = '50%';

        telenthCloneItem2 = checkBoxName12.cloneNode(true);

        telenthCloneItem2.id = 'telenthCloneItem2';
        nameHolder12.appendChild(telenthCloneItem2)

        priceHolder12.innerText = '18.00'
        secPriceHolder12.innerText  = priceHolder12.innerText

        loop12++
        itemQuantity12.innerText = loop12;

        notifyAlert.style.display = 'block'
        notifyAlert.innerText = 'Click on order to see your order list'

        isCloned12 = true;
    } else {
        const telenthToRemove1 = document.querySelector('#telenthCloneItem1')
        const telenthToRemove2 = document.querySelector('#telenthCloneItem2')

        if (telenthToRemove1) {
            imageHolder12.removeChild(telenthToRemove1);
        }
        if (telenthToRemove2) {
            nameHolder12.removeChild(telenthToRemove2)
        }
        priceHolder12.innerText = ''
        secPriceHolder12.innerText  = ''

        loop12 = 0
        itemQuantity12.innerText = loop12;

        isCloned12 = false;
    }
})
function cancileItem12() {
    document.querySelector('.item-holder-12').style.display = 'none'
}

// carousel slide //
let sliderImages = document.querySelectorAll('.slide')
let arrowLeft = document.querySelector('#slide-left')
let arrowRight = document.querySelector('#slide-right')

let current = 0;

function reset() {
    for (let i = 0; i < sliderImages.length; i++) {
        sliderImages[i].style.display = 'none';
    }
}

function startSlide() {
    reset()
    sliderImages[0].style.display = 'block';
}

function slideLeft() {
    reset()
    sliderImages[current -1].style.display = 'block'
    current--;
}

function slideRight() {
    reset()
    sliderImages[current +1].style.display = 'block';
    current++;
}

arrowLeft.addEventListener('click', function() {
    if(current === 0) {
        current = sliderImages.length;
    }
    slideLeft();
})

arrowRight.addEventListener('click', function() {
    if(current === sliderImages.length -1) {
        current = -1
    }
    slideRight();
})

startSlide();

// spot page slide //
let isClicked = false
function showOtherSide() {
    if(!isClicked) {
        document.querySelector('.slide-container').style.translate = '-100%'
        document.querySelector('.question-container').style.translate = '-100%'

        isClicked = true
    } else {
        document.querySelector('.question-container').style.translate = '+100%'
        document.querySelector('.slide-container').style.translate = '';

        isClicked = false;
    }
}

function showArrow() {
    document.querySelector('.show-question-cont img').style.opacity = '1';
}
function removeArrow() {
    document.querySelector('.show-question-cont img').style.opacity = '0';
}

// question click //
function showText() {
    document.querySelector('.ansholder-1').style.height = '51px'
    document.querySelector('.ansholder-1').style.transition = '0.4s'
    document.querySelector('.ansholder-1').style.border = '1px solid #999'

    document.querySelector('.picker-1 img:first-child').style.display = 'none'
    document.querySelector('.picker-1 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-1 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-1 div:last-child').style.display = 'block'
}
function removeText() {
    document.querySelector('.ansholder-1').style.height = '0px'
    document.querySelector('.ansholder-1').style.border = '0px'

    document.querySelector('.picker-1 img:first-child').style.display = 'block'
    document.querySelector('.picker-1 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-1 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-1 div:last-child').style.display = 'none'
}

function showText2() {
    document.querySelector('.ansholder-2').style.height = '51px'
    document.querySelector('.ansholder-2').style.transition = '0.4s'
    document.querySelector('.ansholder-2').style.border = '1px solid #999'

    document.querySelector('.picker-2 img:first-child').style.display = 'none'
    document.querySelector('.picker-2 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-2 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-2 div:last-child').style.display = 'block'
}
function removeText2() {
    document.querySelector('.ansholder-2').style.height = '0px'
    document.querySelector('.ansholder-2').style.border = '0px'

    document.querySelector('.picker-2 img:first-child').style.display = 'block'
    document.querySelector('.picker-2 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-2 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-2 div:last-child').style.display = 'none'
}

function showText3() {
    document.querySelector('.ansholder-3').style.height = '51px'
    document.querySelector('.ansholder-3').style.transition = '0.4s'
    document.querySelector('.ansholder-3').style.border = '1px solid #999'
    
    document.querySelector('.picker-3 img:first-child').style.display = 'none'
    document.querySelector('.picker-3 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-3 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-3 div:last-child').style.display = 'block'
}
function removeText3() {
    document.querySelector('.ansholder-3').style.height = '0px'
    document.querySelector('.ansholder-3').style.border = '0px'

    document.querySelector('.picker-3 img:first-child').style.display = 'block'
    document.querySelector('.picker-3 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-3 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-3 div:last-child').style.display = 'none'
}

function showText4() {
    document.querySelector('.ansholder-4').style.height = '51px'
    document.querySelector('.ansholder-4').style.transition = '0.4s'
    document.querySelector('.ansholder-4').style.border = '1px solid #999'
    
    document.querySelector('.picker-4 img:first-child').style.display = 'none'
    document.querySelector('.picker-4 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-4 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-4 div:last-child').style.display = 'block'
}
function removeText4() {
    document.querySelector('.ansholder-4').style.height = '0px'
    document.querySelector('.ansholder-4').style.border = '0px'

    document.querySelector('.picker-4 img:first-child').style.display = 'block'
    document.querySelector('.picker-4 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-4 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-4 div:last-child').style.display = 'none'
}

function showText5() {
    document.querySelector('.ansholder-5').style.height = '51px'
    document.querySelector('.ansholder-5').style.transition = '0.4s'
    document.querySelector('.ansholder-5').style.border = '1px solid #999'

    document.querySelector('.picker-5 img:first-child').style.display = 'none'
    document.querySelector('.picker-5 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-5 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-5 div:last-child').style.display = 'block'
}
function removeText5() {
    document.querySelector('.ansholder-5').style.height = '0px'
    document.querySelector('.ansholder-5').style.border = '0px'
    
    document.querySelector('.picker-5 img:first-child').style.display = 'block'
    document.querySelector('.picker-5 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-5 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-5 div:last-child').style.display = 'none'
}

function showText6() {
    document.querySelector('.ansholder-6').style.height = '51px'
    document.querySelector('.ansholder-6').style.transition = '0.4s'
    document.querySelector('.ansholder-6').style.border = '1px solid #999'
    
    document.querySelector('.picker-6 img:first-child').style.display = 'none'
    document.querySelector('.picker-6 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-6 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-6 div:last-child').style.display = 'block'
}
function removeText6() {
    document.querySelector('.ansholder-6').style.height = '0px'
    document.querySelector('.ansholder-6').style.border = '0px'

    document.querySelector('.picker-6 img:first-child').style.display = 'block'
    document.querySelector('.picker-6 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-6 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-6 div:last-child').style.display = 'none'
}

function showText7() {
    document.querySelector('.ansholder-7').style.height = '51px'
    document.querySelector('.ansholder-7').style.transition = '0.4s'
    document.querySelector('.ansholder-7').style.border = '1px solid #999'
    
    document.querySelector('.picker-7 img:first-child').style.display = 'none'
    document.querySelector('.picker-7 img:last-child').style.display = 'block'

    document.querySelector('.ansholder-7 div:first-child').style.display = 'block'
    document.querySelector('.ansholder-7 div:last-child').style.display = 'block'
}
function removeText7() {
    document.querySelector('.ansholder-7').style.height = '0px'
    document.querySelector('.ansholder-7').style.border = '0px'

    document.querySelector('.picker-7 img:first-child').style.display = 'block'
    document.querySelector('.picker-7 img:last-child').style.display = 'none'

    document.querySelector('.ansholder-7 div:first-child').style.display = 'none'
    document.querySelector('.ansholder-7 div:last-child').style.display = 'none'
}

// offer slide //
let sliderHolder = document.querySelector('.image-section-box')
const slides = sliderHolder.children;
const totalSlides = slides.length;
let currentIndex = 0;

function updateSlider() {
    sliderHolder.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.querySelector('#arrow-right').addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
})
document.querySelector('#arrow-left').addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
})