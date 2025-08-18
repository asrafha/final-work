'use strict';

// צור אלמנטים ל־modal + overlay לרקע כהה
const overlay = document.createElement('div');
overlay.id = 'modalOverlay';
overlay.style.cssText = `
  display: none;
  position: fixed; 
  top: 0; left: 0; 
  width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.5);
  z-index: 999;
`;

const modal = document.createElement('div');
modal.id = 'modalDetails';
modal.style.cssText = `
  display: none;
  position: fixed;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  padding: 20px 30px;
  max-width: 350px;
  width: 90%;
  z-index: 1000;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  direction: rtl;
  text-align: right;
`;

modal.innerHTML = `
  <h2 style="margin-top:0; margin-bottom: 15px; border-bottom: 1px solid #ddd; padding-bottom: 5px;">פרטי איש קשר</h2>
  <div id="modalContent" style="white-space: pre-line; line-height: 1.5; font-size: 16px; color: #333;"></div>
  <button id="modalClose" style="
    margin-top: 20px;
    padding: 8px 16px;
    background-color: #0078D7;
    border: none;
    border-radius: 6px;
    color: white;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s ease;
  ">סגור</button>
`;

// *** הוספת האלמנטים ל־body - קריטי! ***
document.body.appendChild(overlay);
document.body.appendChild(modal);

const modalContent = modal.querySelector('#modalContent');
const modalCloseBtn = modal.querySelector('#modalClose');

function showModal(text) {
  modalContent.textContent = text;
  overlay.style.display = 'block';
  modal.style.display = 'block';
}

function closeModal() {
  overlay.style.display = 'none';
  modal.style.display = 'none';
}

modalCloseBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

const ListOfPoule = document.getElementById('ListOfPoule');
const addNameBtn = document.getElementById('addName');
const delNameBtn = document.getElementById('delName');

function createContactItem(name, phone, email = '', address = '', age = '') {
  const li = document.createElement('li');
  li.innerHTML = `
    <strong>שם:</strong> ${name} |
    <strong>טלפון:</strong> ${phone}
    <button class="showDetails">Show Details</button>
    <button class="deleteDetails">Delete</button>
    <button class="changeDetails">Edit</button>
    <div class="hiddenDetails" style="display:none;" 
      data-name="${name}" 
      data-phone="${phone}" 
      data-email="${email}" 
      data-address="${address}" 
      data-age="${age}">
      <p><strong>אימייל:</strong> ${email}</p>
      <p><strong>כתובת:</strong> ${address}</p>
      <p><strong>גיל:</strong> ${age}</p>
    </div>
  `;

  addListenersToLi(li);
  return li;
}

function addListenersToLi(li) {
  const showBtn = li.querySelector('.showDetails');
  const deleteBtn = li.querySelector('.deleteDetails');
  const changeBtn = li.querySelector('.changeDetails');

  showBtn.addEventListener('click', () => {
    const details = li.querySelector('.hiddenDetails').dataset;
    const infoText = `
שם: ${details.name}
טלפון: ${details.phone}
אימייל: ${details.email || '-'}
כתובת: ${details.address || '-'}
גיל: ${details.age || '-'}
    `;
    showModal(infoText);
  });

  deleteBtn.addEventListener('click', () => {
    if (confirm(`למחוק את איש הקשר: ${li.querySelector('.hiddenDetails').dataset.name}?`)) {
      li.remove();
    }
  });

  changeBtn.addEventListener('click', () => {
    const hidden = li.querySelector('.hiddenDetails').dataset;
    li.innerHTML = `
      <label>שם: <input type="text" class="editName" value="${hidden.name}"></label><br>
      <label>טלפון: <input type="text" class="editPhone" value="${hidden.phone}"></label><br>
      <label>אימייל: <input type="text" class="editEmail" value="${hidden.email}"></label><br>
      <label>כתובת: <input type="text" class="editAddress" value="${hidden.address}"></label><br>
      <label>גיל: <input type="number" class="editAge" value="${hidden.age}"></label><br>
      <button class="saveChange">שמור שינויים</button>
      <button class="cancelChange">בטל</button>
    `;

    const saveBtn = li.querySelector('.saveChange');
    const cancelBtn = li.querySelector('.cancelChange');

    saveBtn.addEventListener('click', () => {
      const newName = li.querySelector('.editName').value.trim();
      const newPhone = li.querySelector('.editPhone').value.trim();
      const newEmail = li.querySelector('.editEmail').value.trim();
      const newAddress = li.querySelector('.editAddress').value.trim();
      const newAge = li.querySelector('.editAge').value.trim();

      if (!newName || !newPhone) {
        alert('שם ומספר טלפון הם שדות חובה!');
        return;
      }

      li.innerHTML = `
        <strong>שם:</strong> ${newName} |
        <strong>טלפון:</strong> ${newPhone}
        <button class="showDetails">Show Details</button>
        <button class="deleteDetails">Delete</button>
        <button class="changeDetails">Edit</button>
        <div class="hiddenDetails" style="display:none;" 
          data-name="${newName}" 
          data-phone="${newPhone}" 
          data-email="${newEmail}" 
          data-address="${newAddress}" 
          data-age="${newAge}">
          <p><strong>אימייל:</strong> ${newEmail}</p>
          <p><strong>כתובת:</strong> ${newAddress}</p>
          <p><strong>גיל:</strong> ${newAge}</p>
        </div>
      `;

      addListenersToLi(li);
    });

    cancelBtn.addEventListener('click', () => {
      li.innerHTML = `
        <strong>שם:</strong> ${hidden.name} |
        <strong>טלפון:</strong> ${hidden.phone}
        <button class="showDetails">Show Details</button>
        <button class="deleteDetails">Delete</button>
        <button class="changeDetails">Edit</button>
        <div class="hiddenDetails" style="display:none;" 
          data-name="${hidden.name}" 
          data-phone="${hidden.phone}" 
          data-email="${hidden.email}" 
          data-address="${hidden.address}" 
          data-age="${hidden.age}">
          <p><strong>אימייל:</strong> ${hidden.email}</p>
          <p><strong>כתובת:</strong> ${hidden.address}</p>
          <p><strong>גיל:</strong> ${hidden.age}</p>
        </div>
      `;
      addListenersToLi(li);
    });
  });
}

addNameBtn.addEventListener('click', () => {
  const name = prompt('הכנס שם:');
  if (!name || !name.trim()) {
    alert('שם לא תקין');
    return;
  }
  const phone = prompt('הכנס טלפון:');
  if (!phone || !phone.trim()) {
    alert('טלפון לא תקין');
    return;
  }
  const email = prompt('הכנס אימייל (אופציונלי):') || '';
  const address = prompt('הכנס כתובת (אופציונלי):') || '';
  const age = prompt('הכנס גיל (אופציונלי):') || '';

  const newLi = createContactItem(name.trim(), phone.trim(), email.trim(), address.trim(), age.trim());
  ListOfPoule.appendChild(newLi);
});

delNameBtn.addEventListener('click', () => {
  if (confirm('האם למחוק את כל רשימת אנשי הקשר?')) {
    ListOfPoule.innerHTML = '';
  }
});

// הוסף מאזינים לפריטים קיימים
document.querySelectorAll('#ListOfPoule > li').forEach(li => {
  addListenersToLi(li);
});
