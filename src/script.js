const menuBtn = document.getElementById('menuBtn');
const menuDropdown = document.getElementById('menuDropdown');
const editOnlineBtn = document.getElementById('editOnlineBtn');
const addLeaveBtn = document.getElementById('addLeaveBtn');
const removeLeaveBtn = document.getElementById('removeLeaveBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const statusTitle = document.getElementById('statusTitle');
const onlineCount = document.getElementById('onlineCount');
const chatArea = document.getElementById('chatArea');
const nextBtn = document.getElementById('nextBtn');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');
const senderModal = document.getElementById('senderModal');
const chooseSendBtn = document.getElementById('chooseSendBtn');
const chooseRecvBtn = document.getElementById('chooseRecvBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');

let pendingMessage = '';

menuBtn.addEventListener('click', () => {
  menuDropdown.classList.toggle('show');
});

document.addEventListener('click', (e) => {
  if (!menuBtn.contains(e.target) && !menuDropdown.contains(e.target)) {
    menuDropdown.classList.remove('show');
  }
});

editOnlineBtn.addEventListener('click', () => {
  const newCount = prompt('Enter active users:', onlineCount.textContent);
  if (newCount !== null && newCount.trim() !== '') {
    onlineCount.textContent = newCount.trim();
  }
  menuDropdown.classList.remove('show');
});

addLeaveBtn.addEventListener('click', () => {
  if (!document.getElementById('leaveSection')) {
    const leaveDiv = document.createElement('div');
    leaveDiv.id = 'leaveSection';
    leaveDiv.innerHTML = `
      <div class="left-text">Stranger left the chat.</div>
      <div class="chat-over-card">
        <p>Chat over. Talk to someone new?</p>
        <div class="card-btns">
          <button class="btn-home">Home</button>
          <button class="btn-new">New chat</button>
        </div>
        <button class="btn-save">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
          <span>Save chat on this phone</span>
        </button>
      </div>
    `;
    chatArea.appendChild(leaveDiv);
    statusTitle.textContent = 'Stranger left';
    chatArea.scrollTop = chatArea.scrollHeight;
  }
  menuDropdown.classList.remove('show');
});

removeLeaveBtn.addEventListener('click', () => {
  const leaveSection = document.getElementById('leaveSection');
  if (leaveSection) {
    leaveSection.remove();
    statusTitle.textContent = 'Stranger';
  }
  menuDropdown.classList.remove('show');
});

function clearAllChat() {
  chatArea.innerHTML = '<div class="start-notice">You are now chatting with a stranger. Say hi!</div>';
  statusTitle.textContent = 'Stranger';
}

clearChatBtn.addEventListener('click', () => {
  clearAllChat();
  menuDropdown.classList.remove('show');
});

nextBtn.addEventListener('click', () => {
  clearAllChat();
});

function openSenderModal() {
  const text = msgInput.value.trim();
  if (text === '') return;
  pendingMessage = text;
  senderModal.classList.add('show');
}

function addMessage(mode) {
  if (pendingMessage === '') return;

  const row = document.createElement('div');
  row.className = `msg-row ${mode}`;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = pendingMessage;
  row.appendChild(bubble);

  if (mode === 'sent') {
    document.querySelectorAll('.seen').forEach((el) => el.remove());
    const seen = document.createElement('div');
    seen.className = 'seen';
    seen.textContent = 'Seen';
    row.appendChild(seen);
  }

  const leaveSection = document.getElementById('leaveSection');
  if (leaveSection) {
    chatArea.insertBefore(row, leaveSection);
  } else {
    chatArea.appendChild(row);
  }

  pendingMessage = '';
  msgInput.value = '';
  senderModal.classList.remove('show');
  chatArea.scrollTop = chatArea.scrollHeight;
}

sendBtn.addEventListener('click', openSenderModal);

msgInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    openSenderModal();
  }
});

chooseSendBtn.addEventListener('click', () => {
  addMessage('sent');
});

chooseRecvBtn.addEventListener('click', () => {
  addMessage('received');
});

cancelModalBtn.addEventListener('click', () => {
  pendingMessage = '';
  senderModal.classList.remove('show');
});

senderModal.addEventListener('click', (e) => {
  if (e.target === senderModal) {
    pendingMessage = '';
    senderModal.classList.remove('show');
  }
});

function openGithub(){
    window.open("https://github.com/MdMahbubTanmay", "_blank");
}
