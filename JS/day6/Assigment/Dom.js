let a = document.body;
console.log(a);
console.log(a.firstChild);
console.log(a.firstElementChild);
console.log(a.firstElementChild.textContent);
a.firstElementChild.style.backgroundColor = "red";
console.log(a.lastElementChild);
console.log(a.lastChild);

let h2 = a.children[0];
h2.nextElementSibling.style.backgroundColor = "blue";

let firstUl = a.children[2];
a.children[2].firstElementChild.style.backgroundColor= "green";
a.children[2].firstElementChild.nextElementSibling.style.backgroundColor= "yellow";
a.children[2].firstElementChild.nextElementSibling.nextElementSibling.style.backgroundColor= "orange";

a.children[3].style.backgroundColor="crimson"
a.children[4].style.backgroundColor="orange"
a.children[5].style.height="100px";
a.children[5].style.width="100px";
a.children[5].style.borderRadius="50%";

a.children[5].style.backgroundColor="red";
a.children[6].nextElementSibling.children[0].style.backgroundColor="darkblue";
a.children[6].nextElementSibling.children[0].nextElementSibling.style.backgroundColor="yellow"
a.children[6].style.backgroundColor="purple";
a.children[7].nextElementSibling.style.backgroundColor="green";
a.children[8].nextElementSibling.style.backgroundColor="crimson";
