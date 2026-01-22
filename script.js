function showPage(page) {
  const content = document.getElementById("content");

 if (page === "home") {
  content.innerHTML = `
    <h2 class="section-title">PulsePoint Home</h2>
    <div class="card-grid">
      <div class="magic-card" onclick="showModal('Barangay Cleanup Drive','Join the community cleanup this Saturday.','Date: 2026-01-22')">
        <h3>🧹 Barangay Cleanup Drive</h3>
        <p>Let’s beautify our community together this Saturday morning.</p>
        <span class="card-tag">📅 Jan 22, 2026</span>
      </div>
      <div class="magic-card" onclick="showModal('Water Interruption Notice','Scheduled maintenance on pipelines.','Date: 2026-01-24')">
        <h3>🚰 Water Interruption Notice</h3>
        <p>Heads up! Temporary water outage due to pipeline maintenance.</p>
        <span class="card-tag">📅 Jan 24, 2026</span>
      </div>
      <div class="magic-card">
        <h3>📱 Connect via Smartphone</h3>
        <p>Scan the QR to view details, vote in polls, or submit feedback.</p>
        <div class="qr-box">QR CODE</div>
      </div>
    </div>
  `;
}


else if (page === "announcements") {
  content.innerHTML = `
    <h2 class="section-title">📢 Announcements</h2>
    <div class="card-grid">
      <div class="magic-card" onclick="showModal('Barangay Cleanup Drive','Community cleanup this Saturday.','Date: 2026-01-22')">
        <h3>🧹 Barangay Cleanup Drive</h3>
        <p>Let’s beautify our barangay together this weekend.</p>
        <span class="card-tag">📅 Jan 22, 2026</span>
      </div>
      <div class="magic-card" onclick="showModal('Water Interruption Notice','Pipeline maintenance scheduled.','Date: 2026-01-24')">
        <h3>🚰 Water Interruption Notice</h3>
        <p>Expect temporary water outage due to scheduled maintenance.</p>
        <span class="card-tag">📅 Jan 24, 2026</span>
      </div>
    </div>
  `;
}


else if (page === "events") {
  content.innerHTML = `
    <h2 class="section-title">🎉 Upcoming Events</h2>
    <div class="card-grid">
      <div class="magic-card" onclick="showModal('Health Check Camp','Free basic health check for residents.','🕘 9:00 AM • Covered Court')">
        <h3>🩺 Health Check Camp</h3>
        <p>Get your vitals checked by licensed professionals — no cost!</p>
        <span class="card-tag">🕘 9:00 AM • Covered Court</span>
      </div>
      <div class="magic-card" onclick="showModal('Youth Sports Day','Basketball, volleyball, and fun games.','🕑 2:00 PM • Municipal Field')">
        <h3>🏀 Youth Sports Day</h3>
        <p>Join the fun and compete in friendly barangay tournaments.</p>
        <span class="card-tag">🕑 2:00 PM • Municipal Field</span>
      </div>
    </div>
  `;
}


else if (page === "polls") {
  content.innerHTML = `
    <h2>Community Poll</h2>
    <div class="card poll-card">
      <p class="poll-question">Which event should be prioritized next month?</p>
      <div class="poll-options">
        <label><input type="radio" name="poll"> Job Fair</label>
        <label><input type="radio" name="poll"> Tree Planting</label>
        <label><input type="radio" name="poll"> Tech Workshop</label>
      </div>
      <button class="poll-submit" onclick="alert('Vote submitted!')">Submit Vote</button>
    </div>
  `;
}


else if (page === "feedback") {
  content.innerHTML = `
    <h2>Feedback</h2>
    <div class="feedback-card">
      <p class="feedback-label">We value your thoughts! Share your feedback below:</p>
      <textarea class="feedback-input" rows="4" placeholder="Type your feedback here..."></textarea>
      <button class="feedback-submit" onclick="alert('Feedback submitted!')">Submit</button>
    </div>
  `;
}


else if (page === "admin") {
  content.innerHTML = `
    <h2 class="section-title">🛠️ Admin Dashboard</h2>
    <div class="admin-grid">
      <div class="admin-card">
        <h3>📢 Manage Announcements</h3>
        <p>Review, edit, or publish new announcements for the community.</p>
        <button class="admin-btn" onclick="alert('Publishing Announcement...')">Publish New</button>
      </div>
      <div class="admin-card">
        <h3>📅 Manage Events</h3>
        <p>Organize upcoming events and keep residents informed.</p>
        <button class="admin-btn" onclick="alert('Publishing Event...')">Publish New</button>
      </div>
    </div>
  `;
}

}

/* 🔹 Modal functions */
function showModal(title, description, extra) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";

  overlay.innerHTML = `
    <div class="modal-card">
      <h2>${title}</h2>
      <p>${description}</p>
      <small>${extra}</small>
      <button onclick="closeModal()">Close</button>
    </div>
  `;

  document.body.appendChild(overlay);
}

function closeModal() {
  const overlay = document.querySelector(".modal-overlay");
  if (overlay) overlay.remove();
}
