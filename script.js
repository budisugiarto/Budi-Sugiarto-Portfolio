const defaultQuestions = [
  'Perkenalkan diri kamu dalam bahasa Inggris.',
  'Terjemahkan: Saya suka membaca buku.',
  'Sebutkan lima nama benda dalam bahasa Inggris.',
  "Buat satu kalimat menggunakan kata 'happy'.",
  'Terjemahkan: Saya pergi ke sekolah setiap hari.',
  'Sebutkan tiga aktivitas yang kamu lakukan di rumah.',
  "Buat pertanyaan menggunakan kata 'Where'.",
  'Jelaskan makanan favoritmu dalam bahasa Inggris.',
  'Sebutkan lima kata kerja dalam bahasa Inggris.',
  'Terjemahkan: Mereka sedang bermain sepak bola.'
];

const colors = ['#087f79', '#ed725e', '#315b59', '#f2bf4b', '#7c5d50', '#3b8b82', '#d85f50', '#526f63'];
const participantKey = 'english-spin-participants';
let participants = loadParticipants();
let usedQuestionIndexes = [];
let selectedParticipant = '';
let currentRotation = 0;
let isSpinning = false;

const wheel = document.querySelector('#wheel');
const participantList = document.querySelector('#participantList');
const participantCount = document.querySelector('#participantCount');
const questionCount = document.querySelector('#questionCount');
const participantInput = document.querySelector('#participantInput');
const participantMessage = document.querySelector('#participantMessage');
const wheelMessage = document.querySelector('#wheelMessage');
const spinButton = document.querySelector('#spinButton');
const questionButton = document.querySelector('#questionButton');
const questionText = document.querySelector('#questionText');
const winnerModal = document.querySelector('#winnerModal');
const winnerName = document.querySelector('#winnerName');
const deleteWinnerButton = document.querySelector('#deleteWinnerButton');

function loadParticipants() {
  try {
    const saved = JSON.parse(localStorage.getItem(participantKey));
    return Array.isArray(saved) ? saved.filter(Boolean) : [];
  } catch (error) {
    return [];
  }
}

function saveParticipants() {
  localStorage.setItem(participantKey, JSON.stringify(participants));
}

function render() {
  participantCount.textContent = participants.length;
  questionCount.textContent = defaultQuestions.length - usedQuestionIndexes.length;
  spinButton.disabled = participants.length < 2 || isSpinning;
  questionButton.disabled = !selectedParticipant || usedQuestionIndexes.length === defaultQuestions.length;
  deleteWinnerButton.disabled = !selectedParticipant;
  renderParticipants();
  renderWheel();
}

function renderParticipants() {
  participantList.innerHTML = '';
  if (participants.length === 0) {
    participantList.innerHTML = '<li class="empty-list">Belum ada peserta.</li>';
    return;
  }
  participants.forEach((participant, index) => {
    const item = document.createElement('li');
    item.className = 'participant-item';
    item.innerHTML = `<span>${escapeHtml(participant)}</span><button class="remove-button" type="button" data-index="${index}" aria-label="Hapus ${escapeHtml(participant)}">&times;</button>`;
    participantList.appendChild(item);
  });
}

function renderWheel() {
  wheel.innerHTML = '';
  if (!participants.length) {
    wheel.style.background = '#dfe7df';
    return;
  }
  const angle = 360 / participants.length;
  const stops = participants.map((_, index) => `${colors[index % colors.length]} ${index * angle}deg ${(index + 1) * angle}deg`).join(', ');
  wheel.style.background = `conic-gradient(${stops})`;
  participants.forEach((participant, index) => {
    const label = document.createElement('span');
    label.className = 'wheel-label';
    label.textContent = participant;
    label.style.transform = `rotate(${index * angle + angle / 2}deg) translateY(-50%)`;
    wheel.appendChild(label);
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function openWinnerModal() {
  winnerName.textContent = selectedParticipant;
  winnerModal.hidden = false;
  deleteWinnerButton.focus();
}

function closeWinnerModal() {
  winnerModal.hidden = true;
}

document.querySelector('#participantForm').addEventListener('submit', event => {
  event.preventDefault();
  const names = participantInput.value
    .split(/\r?\n/)
    .map(name => name.trim())
    .filter(Boolean);
  participantMessage.textContent = '';
  if (!names.length) {
    participantMessage.textContent = 'Masukkan minimal satu nama peserta.';
    return;
  }
  const existingNames = new Set(participants.map(participant => participant.toLowerCase()));
  const newNames = [];
  const duplicateNames = [];
  names.forEach(name => {
    const normalizedName = name.toLowerCase();
    if (existingNames.has(normalizedName) || newNames.some(newName => newName.toLowerCase() === normalizedName)) {
      duplicateNames.push(name);
      return;
    }
    newNames.push(name);
  });
  if (!newNames.length) {
    participantMessage.textContent = 'Semua nama tersebut sudah ada.';
    return;
  }
  participants.push(...newNames);
  saveParticipants();
  participantInput.value = '';
  wheelMessage.textContent = participants.length < 2 ? 'Tambahkan setidaknya dua peserta untuk memutar roda.' : 'Roda siap diputar.';
  participantMessage.textContent = duplicateNames.length
    ? `${newNames.length} peserta ditambahkan. ${duplicateNames.length} nama duplikat diabaikan.`
    : `${newNames.length} peserta ditambahkan.`;
  render();
  participantInput.focus();
});

participantList.addEventListener('click', event => {
  const button = event.target.closest('[data-index]');
  if (!button || isSpinning) return;
  participants.splice(Number(button.dataset.index), 1);
  if (selectedParticipant && !participants.includes(selectedParticipant)) {
    closeWinnerModal();
    resetSelection();
  }
  saveParticipants();
  render();
});

spinButton.addEventListener('click', () => {
  if (isSpinning || participants.length < 2) return;
  isSpinning = true;
  selectedParticipant = '';
  questionText.textContent = 'Peserta terpilih akan mendapatkan pertanyaan...';
  const winnerIndex = Math.floor(Math.random() * participants.length);
  const angle = 360 / participants.length;
  const targetAngle = 0 - (winnerIndex * angle + angle / 2);
  const extraTurns = 5 + Math.floor(Math.random() * 3);
  currentRotation += extraTurns * 360 + targetAngle - (currentRotation % 360);
  wheel.style.transform = `rotate(${currentRotation}deg)`;
  wheelMessage.textContent = 'Roda sedang berputar...';
  render();
  window.setTimeout(() => {
    selectedParticipant = participants[winnerIndex];
    isSpinning = false;
    wheelMessage.textContent = `${selectedParticipant} terpilih! Silakan acak pertanyaan.`;
    questionText.textContent = 'Klik tombol untuk mengambil tantangan bahasa Inggris.';
    render();
    openWinnerModal();
  }, 4900);
});

questionButton.addEventListener('click', () => {
  const available = defaultQuestions.map((_, index) => index).filter(index => !usedQuestionIndexes.includes(index));
  if (!available.length) return;
  const randomIndex = available[Math.floor(Math.random() * available.length)];
  usedQuestionIndexes.push(randomIndex);
  questionText.textContent = defaultQuestions[randomIndex];
  questionButton.textContent = 'Acak Pertanyaan Lagi';
  render();
});

document.querySelector('#resetParticipantsButton').addEventListener('click', () => {
  participants = [];
  closeWinnerModal();
  resetSelection();
  saveParticipants();
  wheelMessage.textContent = 'Daftar peserta sudah dikosongkan.';
  render();
});

document.querySelector('#resetQuestionsButton').addEventListener('click', () => {
  usedQuestionIndexes = [];
  questionText.textContent = selectedParticipant ? 'Klik tombol untuk mengambil tantangan bahasa Inggris.' : 'Pilih peserta terlebih dahulu, lalu acak sebuah pertanyaan.';
  questionButton.textContent = 'Acak Pertanyaan';
  render();
});

deleteWinnerButton.addEventListener('click', () => {
  const winnerIndex = participants.indexOf(selectedParticipant);
  if (winnerIndex === -1) {
    closeWinnerModal();
    resetSelection();
    render();
    return;
  }
  const removedName = participants.splice(winnerIndex, 1)[0];
  saveParticipants();
  closeWinnerModal();
  resetSelection();
  wheelMessage.textContent = participants.length < 2
    ? `${removedName} dihapus. Tambahkan peserta lain untuk melanjutkan undian.`
    : `${removedName} dihapus. Roda siap untuk undian berikutnya.`;
  render();
});

document.querySelector('#closeWinnerButton').addEventListener('click', closeWinnerModal);
document.querySelector('#closeWinnerButtonSecondary').addEventListener('click', closeWinnerModal);
winnerModal.addEventListener('click', event => {
  if (event.target === winnerModal) closeWinnerModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !winnerModal.hidden) closeWinnerModal();
});

function resetSelection() {
  selectedParticipant = '';
  questionText.textContent = 'Pilih peserta terlebih dahulu, lalu acak sebuah pertanyaan.';
}

render();