document.addEventListener('DOMContentLoaded', () => {
  const signinForm = document.getElementById('signin-form');
  const signinContainer = document.getElementById('signin-container');
  const dashboardContainer = document.getElementById('dashboard-container');
  const reminderForm = document.getElementById('reminder-form');
  const reminderList = document.getElementById('reminder-list');
  const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
  const bookingForm = document.getElementById('booking-form');
  const bookingHeader = document.getElementById('booking-header');
  const analyzeWoundBtn = document.getElementById('analyze-wound-btn');

  // Request notification permission on page load
  if (Notification.permission !== 'granted') {
    Notification.requestPermission();
  }

  signinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    signinContainer.style.display = 'none';
    dashboardContainer.style.display = 'block';
  });

  reminderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const medicineName = document.getElementById('medicine-name').value;
    const dosage = document.getElementById('dosage').value;
    const reminderTime = document.getElementById('reminder-time').value;

    const listItem = document.createElement('li');
    listItem.textContent = `${medicineName} - ${dosage} at ${reminderTime}`;
    reminderList.appendChild(listItem);

    // Schedule notification
    const [hours, minutes] = reminderTime.split(':');
    const now = new Date();
    const reminderDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);

    let timeUntilReminder = reminderDate.getTime() - now.getTime();
    if (timeUntilReminder < 0) {
      // If the time is in the past for today, schedule it for tomorrow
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
    alert(`Booking confirmed for ${selectedDoctor} at ${selectedTime} on ${appointmentDate}!`);
    bookingForm.style.display = 'none';
  });

  analyzeWoundBtn.addEventListener('click', () => {
    const woundImage = document.getElementById('wound-image');
    if (woundImage.files.length > 0) {
      // In a real application, you would send the image to a server
      // with a machine learning model for analysis.
      // For now, we'll simulate the analysis result.
      const woundAnalysisResult = document.getElementById('wound-analysis-result');
      woundAnalysisResult.textContent = 'Simulated Analysis: The model indicates a high probability of a minor abrasion. Suggestion: Clean the area gently with mild soap and water, and cover with a sterile bandage.';
    } else {
      alert('Please select an image first.');
    }
  });
});
