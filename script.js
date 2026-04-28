let currentScreen = document.getElementById('home');

function openScreen(id){
    const nextScreen = document.getElementById(id);

    currentScreen.classList.remove('active');
    nextScreen.classList.add('active');

    currentScreen = nextScreen;
}

function goBack(){
    const home = document.getElementById('home');

    currentScreen.classList.remove('active');
    home.classList.add('active');

    currentScreen = home;
}