let contacts = [];
let editingIndex = null;

const form = document.getElementById('contact-form');
const tbody = document.getElementById('contact-tbody');
const nameInput = document.getElementById('contact-name');
const phoneInput = document.getElementById('contact-phone');
const emailInput = document.getElementById('contact-email');
const submitBtn = document.querySelector('.btn-add');

function renderTable() {
  tbody.innerHTML = '';

  contacts.forEach((contact, index) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
          <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function validateContact(name, phone, email, isAdding = true) {
  if (!name) {
    alert('Họ tên không được để trống!');
    return false;
  }

  if (name.length < 2) {
    alert('Họ tên phải có ít nhất 2 ký tự!');
    return false;
  }

  const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
  if (!nameRegex.test(name)) {
    alert('Họ tên không hợp lệ!');
    return false;
  }

  if (!phone) {
    alert('Số điện thoại không được để trống!');
    return false;
  }

  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  if (!phoneRegex.test(phone)) {
    alert('Số điện thoại không hợp lệ!');
    return false;
  }

  if (!email) {
    alert('Email không được để trống!');
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Email không hợp lệ!');
    return false;
  }

  if (isAdding) {
    if (contacts.some(c => c.email.toLowerCase() === email.toLowerCase())) {
      alert('Email đã tồn tại!');
      return false;
    }
  } else {
    if (contacts.some((c, i) => i !== editingIndex && c.email.toLowerCase() === email.toLowerCase())) {
      alert('Email đã tồn tại!');
      return false;
    }
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  const isAdding = editingIndex === null;

  if (!validateContact(name, phone, email, isAdding)) return;

  const newContact = { name, phone, email };

  if (editingIndex !== null) {
    contacts[editingIndex] = newContact;
    alert("Cập nhật thành công!");
    editingIndex = null;
    submitBtn.textContent = "Thêm";
  } else {
    contacts.push(newContact);
    alert("Thêm thành công!");
  }

  form.reset();
  renderTable();
});

function editContact(index) {
  const c = contacts[index];

  nameInput.value = c.name;
  phoneInput.value = c.phone;
  emailInput.value = c.email;

  editingIndex = index;
  submitBtn.textContent = "Cập nhật";
}

function deleteContact(index) {
  const confirmDelete = confirm("Bạn có chắc muốn xóa?");

  if (confirmDelete) {
    contacts.splice(index, 1);
    alert("Xóa thành công!");
    renderTable();
  }
}