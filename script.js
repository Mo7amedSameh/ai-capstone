const form = document.getElementById('settings-form');
const status = document.getElementById('save-status');
const resetButton = document.getElementById('reset-btn');
const storageKey = 'settings-form-state';

const defaultValues = {
  fullName: '',
  email: '',
  displayName: '',
  timezone: 'UTC',
  language: 'English',
  darkMode: false,
  emailNotifications: true,
  pushNotifications: true,
  weeklyDigest: false,
  twoFactor: true,
};

function loadSettings() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) {
    return defaultValues;
  }

  try {
    return { ...defaultValues, ...JSON.parse(saved) };
  } catch {
    return defaultValues;
  }
}

function populateForm(values) {
  Object.entries(values).forEach(([name, value]) => {
    const field = form.elements[name];
    if (!field) {
      return;
    }

    if (field.type === 'checkbox') {
      field.checked = Boolean(value);
    } else {
      field.value = value;
    }
  });
}

function updateStatus(message) {
  status.textContent = message;
}

function collectFormData() {
  const data = new FormData(form);
  const values = Object.fromEntries(data.entries());

  values.darkMode = form.elements.darkMode.checked;
  values.emailNotifications = form.elements.emailNotifications.checked;
  values.pushNotifications = form.elements.pushNotifications.checked;
  values.weeklyDigest = form.elements.weeklyDigest.checked;
  values.twoFactor = form.elements.twoFactor.checked;

  return values;
}

function saveSettings() {
  const values = collectFormData();
  localStorage.setItem(storageKey, JSON.stringify(values));
  updateStatus('Saved just now');
}

form.addEventListener('input', () => {
  updateStatus('Unsaved changes');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = collectFormData();
  if (!data.fullName || !data.email || !data.displayName) {
    updateStatus('Please complete the required fields');
    return;
  }

  saveSettings();
});

resetButton.addEventListener('click', () => {
  populateForm(defaultValues);
  localStorage.removeItem(storageKey);
  updateStatus('Reset to defaults');
});

populateForm(loadSettings());
updateStatus('Ready to save');
