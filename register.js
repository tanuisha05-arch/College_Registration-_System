  function showSection(id) {
      document.querySelectorAll('.section').forEach((sec) =>
        sec.classList.remove('active')
      );
      document.getElementById(id).classList.add('active');
      if (id === 'view') loadData();
    }

    function previewImage() {
      const file = document.getElementById('photo').files[0];
      const reader = new FileReader();
      reader.onloadend = function () {
        const img = document.getElementById('imagePreview');
        img.src = reader.result;
        img.style.display = 'block';
      };
      if (file) reader.readAsDataURL(file);
    }

    function toggleDarkMode() {
      document.body.classList.toggle('dark-mode');
    }

    document.getElementById('regForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const course = document.getElementById('course').value;

      if (!name || !email || !phone || !course) {
        alert('Please fill all fields correctly.');
        return;
      }

      const student = { name, email, phone, course };
      let students = JSON.parse(localStorage.getItem('registrations')) || [];
      students.push(student);
      localStorage.setItem('registrations', JSON.stringify(students));

      document.getElementById('confirmation').innerText = '✔️ Successfully Registered!';
      document.getElementById('regForm').reset();
      document.getElementById('imagePreview').style.display = 'none';
    });

    function loadData() {
      const container = document.getElementById('dataDisplay');
      container.innerHTML = '';
      const students = JSON.parse(localStorage.getItem('registrations')) || [];
      if (students.length === 0) {
        container.innerHTML = '<p>No registrations found.</p>';
        return;
      }
      const list = document.createElement('ul');
      students.forEach((s) => {
        const item = document.createElement('li');
        item.textContent = `${s.name} (${s.course}) - ${s.email}, ${s.phone}`;
        list.appendChild(item);
      });
      container.appendChild(list);
    }