// Load all messages when the page loads
document.addEventListener('DOMContentLoaded', () => {
  loadMessages();

  const form = document.getElementById('messageForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !message) {
      alert("Please enter both name and message.");
      return;
    }

    try {
      const res = await fetch('/messages/new', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message })
      });

      if (!res.ok) throw new Error('Failed to send message.');

      const data = await res.json();
      console.log("✅ Message sent:", data);

      // Clear input fields
      document.getElementById('message').value = '';

      // Reload messages
      loadMessages();
    } catch (err) {
      console.error("❌ Error sending message:", err);
      alert("Failed to send message.");
    }
  });
});

// Function to load messages from the server
async function loadMessages() {
  try {
    const res = await fetch('/messages/all');
    const messages = await res.json();

    if (!Array.isArray(messages)) {
      throw new TypeError("Expected an array of messages, got: " + typeof messages);
    }

    const container = document.getElementById('messages');
    container.innerHTML = '';

    messages.forEach(msg => {
      const messageEl = document.createElement('div');
      messageEl.className = 'message';

      messageEl.innerHTML = `
        <strong>${msg.name}</strong>: ${msg.message}
        <span class="timestamp">${new Date(msg.timestamp).toLocaleString()}</span>
      `;

      container.appendChild(messageEl);
    });
  } catch (err) {
    console.error("❌ Error loading messages:", err);
  }
}
