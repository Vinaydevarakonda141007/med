document.addEventListener('DOMContentLoaded', () => {
  const mainNav = document.getElementById('main-nav');
  const sections = document.querySelectorAll('main > section');
  const todayMedicinesList = document.getElementById('today-medicines');
  const appointmentsList = document.getElementById('appointments-list');

  // Sample data
  let todayMedicines = [];
  let appointments = [];
  let prescriptions = [];

  function populateDashboard() {
    todayMedicinesList.innerHTML = '';
    appointmentsList.innerHTML = '';
    todayMedicines.forEach(med => {
      const listItem = document.createElement('li');
      listItem.textContent = `${med.name} - ${med.dosage} at ${med.time}`;
      todayMedicinesList.appendChild(listItem);
    });

    appointments.forEach(appt => {
      const listItem = document.createElement('li');
      listItem.textContent = `Appointment with ${appt.doctor} at ${appt.time} on ${appt.date} (${appt.type})`
      appointmentsList.appendChild(listItem);
    });
  }

  function renderPrescriptions() {
    const prescriptionList = document.getElementById('prescription-list');
    prescriptionList.innerHTML = '';
    prescriptions.forEach(p => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `<strong>${p.medicine}</strong> - ${p.dosage}, ${p.frequency}<br><small>${p.notes}</small>`;
        prescriptionList.appendChild(listItem);
    });
  }

  mainNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      const targetId = e.target.getAttribute('href').substring(1);
      sections.forEach(section => {
        if (section.id === targetId) {
          section.classList.add('active');
        } else {
          section.classList.remove('active');
        }
      });
    }
  });

  const reminderForm = document.getElementById('reminder-form');
  const reminderList = document.getElementById('reminder-list');
  const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
  const bookingForm = document.getElementById('booking-form');
  const bookingHeader = document.getElementById('booking-header');
  const analyzeWoundBtn = document.getElementById('analyze-wound-btn');
  const doctorSearchInput = document.getElementById('doctor-search-input');
  const doctorList = document.getElementById('doctor-list');
  const prescriptionForm = document.getElementById('prescription-form');
  const profileForm = document.getElementById('profile-form');
  const genderSelect = document.getElementById('gender');
  const heightInput = document.getElementById('height');
  const weightInput = document.getElementById('weight');
  const bmiInput = document.getElementById('bmi');
  const dashboardBmi = document.getElementById('dashboard-bmi');
  const submenuNav = document.querySelector('.submenu-nav');
  const submenuViews = document.querySelectorAll('.submenu-view');
  const connectDeviceBtn = document.getElementById('connect-device-btn');
  const disconnectDeviceBtn = document.getElementById('disconnect-device-btn');
  const connectionStatus = document.getElementById('connection-status');


  doctorSearchInput.addEventListener('keyup', () => {
    const searchTerm = doctorSearchInput.value.toLowerCase();
    const doctors = doctorList.querySelectorAll('li');

    doctors.forEach(doctor => {
      const name = doctor.dataset.name.toLowerCase();
      const specialty = doctor.dataset.specialty.toLowerCase();
      if (name.includes(searchTerm) || specialty.includes(searchTerm)) {
        doctor.style.display = 'block';
      } else {
        doctor.style.display = 'none';
      }
    });
  });

  submenuNav.addEventListener('click', (e) => {
      if(e.target.tagName === 'A') {
          const targetId = e.target.getAttribute('href').substring(1);

          submenuViews.forEach(view => {
              if (view.id === targetId) {
                  view.classList.add('active');
              } else {
                  view.classList.remove('active');
              }
          });

          submenuNav.querySelectorAll('a').forEach(a => a.classList.remove('active'));
          e.target.classList.add('active');

      }
  });


  // Request notification permission on page load
  if (Notification.permission !== 'granted') {
    Notification.requestPermission();
  }

  reminderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const medicineName = document.getElementById('medicine-name').value;
    const dosage = document.getElementById('dosage').value;
    const reminderTime = document.getElementById('reminder-time').value;

    const newReminder = { name: medicineName, dosage, time: reminderTime };
    todayMedicines.push(newReminder);
    saveData();

    const listItem = document.createElement('li');
    listItem.textContent = `${medicineName} - ${dosage} at ${reminderTime}`;
    reminderList.appendChild(listItem);

    // Schedule notification
    const [hours, minutes] = reminderTime.split(':');
    const now = new Date();
    const reminderDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);

    let timeUntilReminder = reminderDate.getTime() - now.getTime();
    if (timeUntilReminder < 0) {
      timeUntilReminder += 24 * 60 * 60 * 1000;
    }

    setTimeout(() => {
      new Notification('Medicine Reminder', {
        body: `It's time to take your ${medicineName} (${dosage}).`,
      });
    }, timeUntilReminder);


    reminderForm.reset();
  });

  let selectedDoctor = '';
  let selectedTime = '';

  timeSlotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDoctor = btn.dataset.doctor;
      selectedTime = btn.dataset.time;
      bookingHeader.textContent = `Book appointment with ${selectedDoctor} at ${selectedTime}`;
      bookingForm.style.display = 'block';
    });
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const appointmentDate = document.getElementById('appointment-date').value;
    const consultationType = document.getElementById('consultation-type').value;
    alert(`Booking confirmed for ${selectedDoctor} at ${selectedTime} on ${appointmentDate} (${consultationType})!`);
    bookingForm.style.display = 'none';

    appointments.push({ doctor: selectedDoctor, time: selectedTime, date: appointmentDate, type: consultationType });
    saveData();
    populateDashboard();
  });

  prescriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const medicine = document.getElementById('prescription-medicine').value;
    const dosage = document.getElementById('prescription-dosage').value;
    const frequency = document.getElementById('prescription-frequency').value;
    const notes = document.getElementById('prescription-notes').value;

    prescriptions.push({ medicine, dosage, frequency, notes });
    saveData();
    renderPrescriptions();
    prescriptionForm.reset();
  });

  analyzeWoundBtn.addEventListener('click', () => {
    const woundImage = document.getElementById('wound-image');
    if (woundImage.files.length > 0) {
      const woundAnalysisResult = document.getElementById('wound-analysis-result');
      woundAnalysisResult.textContent = 'Simulated Analysis: The model indicates a high probability of a minor abrasion. Suggestion: Clean the area gently with mild soap and water, and cover with a sterile bandage.';
    } else {
      alert('Please select an image first.');
    }
  });

  connectDeviceBtn.addEventListener('click', () => {
      connectionStatus.textContent = 'Connecting...';
      connectionStatus.classList.add('connecting');
      connectionStatus.classList.remove('connected');

      setTimeout(() => {
          connectionStatus.textContent = 'Connected';
          connectionStatus.classList.remove('connecting');
          connectionStatus.classList.add('connected');
          connectDeviceBtn.style.display = 'none';
          disconnectDeviceBtn.style.display = 'inline-block';
      }, 2000);
  });

  disconnectDeviceBtn.addEventListener('click', () => {
      connectionStatus.textContent = 'Not Connected';
      connectionStatus.classList.remove('connecting');
      connectionStatus.classList.remove('connected');
      connectDeviceBtn.style.display = 'inline-block';
      disconnectDeviceBtn.style.display = 'none';
  });

  // Profile management
  genderSelect.addEventListener('change', () => {
    if (genderSelect.value === 'female') {
      document.body.classList.add('female-theme');
    } else {
      document.body.classList.remove('female-theme');
    }
  });

  function calculateBmi() {
    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);
    if (height > 0 && weight > 0) {
        const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
        bmiInput.value = bmi;
        dashboardBmi.textContent = bmi;
    }
  }

  heightInput.addEventListener('input', calculateBmi);
  weightInput.addEventListener('input', calculateBmi);

  function saveProfileData() {
    const profileData = {
        fullName: document.getElementById('full-name').value,
        email: document.getElementById('email').value,
        gender: document.getElementById('gender').value,
        age: document.getElementById('age').value,
        height: document.getElementById('height').value,
        weight: document.getElementById('weight').value,
        bloodType: document.getElementById('blood-type').value,
        healthConditions: document.getElementById('health-conditions').value,
        allergies: document.getElementById('allergies').value,
        emergencyName: document.getElementById('emergency-name').value,
        emergencyPhone: document.getElementById('emergency-phone').value,
    };
    localStorage.setItem('profileData', JSON.stringify(profileData));
    alert('Profile saved!');
  }

  function loadProfileData() {
    const profileData = JSON.parse(localStorage.getItem('profileData'));
    if (profileData) {
        document.getElementById('full-name').value = profileData.fullName || '';
        document.getElementById('email').value = profileData.email || '';
        document.getElementById('gender').value = profileData.gender || 'male';
        document.getElementById('age').value = profileData.age || '';
        document.getElementById('height').value = profileData.height || '';
        document.getElementById('weight').value = profileData.weight || '';
        document.getElementById('blood-type').value = profileData.bloodType || '';
        document.getElementById('health-conditions').value = profileData.healthConditions || '';
        document.getElementById('allergies').value = profileData.allergies || '';
        document.getElementById('emergency-name').value = profileData.emergencyName || '';
        document.getElementById('emergency-phone').value = profileData.emergencyPhone || '';

        if (profileData.gender === 'female') {
            document.body.classList.add('female-theme');
        }

        calculateBmi();
    }
  }

  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveProfileData();
  });

  function saveData() {
      localStorage.setItem('todayMedicines', JSON.stringify(todayMedicines));
      localStorage.setItem('appointments', JSON.stringify(appointments));
      localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
  }

  function loadData() {
      todayMedicines = JSON.parse(localStorage.getItem('todayMedicines')) || [];
      appointments = JSON.parse(localStorage.getItem('appointments')) || [];
      prescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];

      populateDashboard();
      renderPrescriptions();
      loadProfileData();
  }

  loadData();
});
