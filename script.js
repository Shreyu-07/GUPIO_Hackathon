function modoChangeToNight(){
    let skillcard = document.querySelector('.sk1');
    let headercontainer = document.querySelector('.header-container'); 
    let body = document.querySelector('body');
    body.style.backgroundColor = 'black';
    body.style.color = 'white';
    skillcard.style.color = 'black'
    headercontainer.style.backgroundColor = 'black';

}
function modoChangeToDay(){
    let skillcard = document.querySelector('.sk1');
    let headercontainer = document.querySelector('.header-container'); 
    let a = document.querySelector('a');
    let body = document.querySelector('body')
    body.style.backgroundColor = 'antiquewhite';
    body.style.color = 'black'
    a.style.color = 'black'
    headercontainer.style.backgroundColor = 'antiquewhite';
    skillcard.style.color = 'black'
}

function alrt(){
    alert('Shreyas Shridhar Kulkarni Will get in touch to You, Thank You!!')
}