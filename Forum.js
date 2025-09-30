const Vuoropuhelu = document.getElementById("Vuoropuhelu");
var Nimi = document.getElementById("Nimi");
var Otsikko = document.getElementById("title");
var Viesti = document.getElementById("Viesti");

function AvaaForm() {
    Vuoropuhelu.showModal();
}

function SuljeForm() {
    Vuoropuhelu.close();
}

function LisaaViesti() {
    Nimi = Nimi.value;
    Otsikko = Otsikko.value;
    Viesti = Viesti.value;
    var lähetyspäivä = new Date();
    var päivä = lähetyspäivä.getDate();
    var kuukausi = lähetyspäivä.getMonth() + 1;
    var vuosi = lähetyspäivä.getFullYear();
    if (päivä < 10) {
        päivä = '0' + päivä;
    }
    if (kuukausi < 10) {
        kuukausi = '0' + kuukausi;
    }
    var päiväys = vuosi + '-' + kuukausi + '-' + päivä;

listapush = [{
    "sender": "",
    "date": "",
    "title": "",
    "body": ""
}]

listapush.sender = Nimi;
listapush.date = päiväys;
listapush.title = Otsikko;
listapush.body = Viesti;
lista.push(listapush);

Vuoropuhelu.close();
luoRivi();
}


lista = [
    {
        "sender": "mr customer",
        "date": "2010-05-10",
        "title": "looking for someone",
        "body": "Hi, I'm looking for someone I used to know in high school. I'm wondering if I could find him here?"
    },
    {
        "sender": "Moe",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "Let's ask around. What's his name?"
    },
    {
        "sender": "mr customer",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "Yeah, his name is Seymore Butz."
    },
    {
        "sender": "Moe",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "Is there a Butz here? Everybody! I wanna Seymore Butz!"
    },
    {
        "sender": "Barney",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "LOL"
    },
    {
        "sender": "Moe",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "Oh, wait a minute. Listen you little scum-sucking pus bucket. When I get my hands on you, I'm gonna pull out your eyeballs with a corkscrew!"
    },
    {
        "sender": "mr customer",
        "date": "2010-05-10",
        "title": "re: looking for someone",
        "body": "😂😂😂😂😂😂😂😂😂😂😂"
    }
]

function luoRivi() {
var alue = document.getElementById("ViestiAlue");
for (var list of lista) {
    var ele1 = document.createElement("h3");
    ele1.innerHTML = list.sender + " - " + list.date;
    alue.appendChild(ele1);
    var ele2 = document.createElement("h3");
    ele2.innerHTML = list.title;
    alue.appendChild(ele2);
    var ele3 = document.createElement("h4");
    ele3.innerHTML = list.body;
    alue.appendChild(ele3);
    var ele4 = document.createElement("div");
    ele4.classList.add("br");
    alue.appendChild(ele4);
}
}

luoRivi();