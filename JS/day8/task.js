let body = document.body;

let table = document.createElement("table");
body.append(table);

let tr1 = document.createElement("tr");
table.append(tr1);
let tr2 = document.createElement("tr");
table.append(tr2);
let tr3 = document.createElement("tr");
table.append(tr3);

let td1=document.createElement("th");
td1.textContent="A";
let td2=document.createElement("th");
td2.textContent="B";
let td3=document.createElement("th");
td3.textContent="C";

tr1.append(td1);
tr1.append(td2);
tr1.append(td3);

let t2=document.createElement("td");
t2.textContent="D";
let t3=document.createElement("td");
t3.textContent="E";
let t4=document.createElement("td");
t4.textContent="F";

tr2.append(t2);
tr2.append(t3);
tr2.append(t4);

let t5=document.createElement("td");
t5.textContent="G";
let t6=document.createElement("td");
t6.textContent="H";
let t7=document.createElement("td");
t7.textContent="I";

tr3.append(t5);
tr3.append(t6);
tr3.append(t7);

table.setAttribute("border", "2px solid black");