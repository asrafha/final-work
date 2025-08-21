'use strict'

// יצירת רשימה של אנשי קשר ברירת מחדל 
let contacts =[ 
  {name :"haim" ,famaly:"asraf" ,phone:"052222222"  ,email :"asasa@ddd.com",addres: "ggggg" , information : " "},
  { name: "liron", famaly: "heker", phone: "0565555555", email: "liron@fffff.com", addres: "ggggg", information:" "},
  { name: "david", famaly: "choen", phone: "0522224755", email: "fffff@sssss.com", addres: "ggggg", information:" "},
  { name: "tal", famaly: "levy", phone: "0588898989", email: "tal@cvsvsd.com", addres: "ggggg", information:" "},
  { name: "also", famaly: "meir", phone: "05444854515", email: "fdddd@fdcds.com", addres: "ggggg", information:" teacher"}
];

// יצירת משתנים על מנת להשתמש בהם אחר כך
const list = document.getElementById('listOfNumbers')
const delAllBtn =document.getElementById('deleteAll')
const addNewBtn =document.getElementById('addContact')
const popup = document.getElementById('formPopup')
const saveBtn = document.getElementById('saveBtn')
const del =document.querySelectorAll('.del')
const edit =document.querySelectorAll('.edit')
const cancel = document.getElementById('cancelBtn')
const searchContainer = document.getElementById('searchContainer')
const searchFull = document.getElementById('searchFull')
const searchTemp = document.getElementById('search')



// הצגת הרשימה לפי סדר של שם 
function renderContacts(){    
list.innerHTML= " ";
const ul = document.createElement('ul')
contacts.sort((a, b) => a.name.localeCompare(b.name))

contacts.forEach((temp) => {           
  let li =document.createElement('li')
  li.innerHTML=`
  <strong> name : </strong> ${temp.name} ,famaly :${temp.famaly},
  phone :${temp.phone} 
  <button>edit</button>
  <button>delete</button>
  `
  ul.appendChild(li)
})
list.appendChild(ul)
}


//כפתור ליצירת איש קשר חדש 
addNewBtn.addEventListener("click", function (e) {
  e.preventDefault();
  popup.style.display = 'block';
 });

function renderContacts() { 
  list.innerHTML = " " 
  const ul = document.createElement('ul');
  contacts.forEach(contact => {
    let li = document.createElement('li');
    li.className='liClass'
    li.innerHTML = `
      <strong>name:</strong> ${contact.name} 
      <strong>famaly:</strong> ${contact.famaly} 
      <strong>phone:</strong> ${contact.phone}
      <button class="edit">edit</button>
      <button class="del">delete</button>
    `;
    ul.appendChild(li);
  });
  list.appendChild(ul);
}

// שמירת איש קשר חדש
saveBtn.addEventListener("click", function () {
  const newMen = {
    name: document.getElementById('nameInput').value,
    famaly: document.getElementById('famalyInput').value,
    phone: document.getElementById('phoneInput').value,
    email: document.getElementById('emailInput').value,
    addres: document.getElementById('addressInput').value,
    information: document.getElementById('infoInput').value
  };
  if (editIndex !== null) {
    contacts[editIndex] = newMen;
    editIndex = null; 
  } else {
    contacts.push(newMen); 
  }

  renderContacts();
  popup.style.display = 'none';

  // איפוס הטופס (אופציונלי)
  document.getElementById('nameInput').value = '';
  document.getElementById('famalyInput').value = '';
  document.getElementById('phoneInput').value = '';
  document.getElementById('emailInput').value = '';
  document.getElementById('addressInput').value = '';
  document.getElementById('infoInput').value = '';
});



//מחיקת כל אנשי הקשר 

delAllBtn.addEventListener("click", function() {
  
  
    let test = confirm("are you shure")
    if (test) {
      Delete()
   }   
  function Delete() {
    contacts.length = 0;
    renderContacts();
  }
});





// עריכת איש קשר או מחיקת איש קשר ספציפי 
let editIndex =null    
list.addEventListener("click" ,event =>{
  const li =event.target.closest('li');
  if (!li) return 

  const index =Array.from(list.querySelectorAll('li')).indexOf(li);
  if(event.target.classList.contains('edit')){
    popup.style.display = 'block'
    const contact =contacts[index];
    nameInput.value = contact.name;
    famalyInput.value = contact.famaly;
    phoneInput.value = contact.phone;
    emailInput.value = contact.email;
    addressInput.value = contact.addres;
    infoInput.value = contact.information;
    editIndex=index ;
  }else if(event.target.classList.contains('del')){
    let test = confirm("are you shure")
    if (test) {
      Delete()
    }
    function Delete() {
      contacts.splice(index, 1)

      renderContacts();
    }
    
  }
  
  
})

cancel.addEventListener("click" ,function(){
 popup.style.display='none'
  document.getElementById('nameInput').value = '';
  document.getElementById('famalyInput').value = '';
  document.getElementById('phoneInput').value = '';
  document.getElementById('emailInput').value = '';
  document.getElementById('addressInput').value = '';
  document.getElementById('infoInput').value = '';
})

// אתחל תצוגה ראשונית

renderContacts();




// חיפוש אנשי קשר לפי ערך שהמשתמש מכניס 
searchFull.addEventListener("click", function () {
  const query = search.value;

  const filtered = contacts.filter(contact => {
    return (
      contact.name.includes(query) ||
      contact.famaly.includes(query) ||
      contact.phone.includes(query) ||
      contact.email.includes(query) ||
      contact.addres.includes(query) ||
      contact.information.includes(query)
      
    );
  });

  renderFilteredContacts(filtered);
});
function renderFilteredContacts(filteredContacts) {
  list.innerHTML = "";
  const ul = document.createElement("ul");

  filteredContacts.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>name:</strong> ${contact.name} ,
      <strong>famaly:</strong> ${contact.famaly} ,
      <strong>phone:</strong> ${contact.phone}
      <button class="edit">edit</button>
      <button class="del">delete</button>
    `;
    ul.appendChild(li);
  });

  list.appendChild(ul);
}
  
//משנה את הצבע של הרקע 

list.addEventListener("mouseover" , function(event){
 if (event.target.tagName==='LI'){
  event.target.style.backgroundColor="red"
 }
})

list.addEventListener("mouseout" ,function(){
  if (event.target.tagName==='LI'){
    event.target.style=" "
  }
})