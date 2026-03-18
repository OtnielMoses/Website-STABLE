// ===== DATA =====
const DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

const EXERCISE_OPTIONS = [
    // Chest
    "Bench Press", "Incline Bench Press", "Decline Bench Press", "Push Up", "Chest Fly", "Cable Fly", "Dips",
    // Back
    "Pull Up", "Lat Pulldown", "Seated Row", "Bent Over Row", "Deadlift", "T-Bar Row", "Face Pull",
    // Shoulder
    "Overhead Press", "Lateral Raise", "Front Raise", "Rear Delt Fly", "Arnold Press", "Shrugs",
    // Bicep
    "Barbell Curl", "Dumbbell Curl", "Hammer Curl", "Preacher Curl", "Cable Curl", "Concentration Curl",
    // Tricep
    "Triceps Dips", "Skull Crusher", "Tricep Pushdown", "Overhead Tricep Extension", "Close Grip Bench",
    // Legs
    "Squat", "Leg Press", "Lunges", "Romanian Deadlift", "Leg Curl", "Leg Extension", "Calf Raise", "Hip Thrust",
    // Core
    "Plank", "Crunches", "Leg Raise", "Russian Twist", "Ab Wheel", "Mountain Climber",
    // Cardio
    "Running", "Cycling", "Jump Rope", "Rowing", "Elliptical", "HIIT",
    // Rest
    "Rest Day"
];

const SETS_OPTIONS = ["1x8","2x8","3x8","4x8","1x10","2x10","3x10","4x10","1x12","2x12","3x12","4x12","3x15","4x15","3x20","5x5","To Failure"];

let currentDay = null;

// ===== INIT =====
window.onload = function() {
    loadProfile();
    loadAllWorkouts();
    setupPhotoUpload();
};

// ===== PROFILE PHOTO =====
function setupPhotoUpload() {
    document.getElementById('uploadPhoto').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(event) {
            const base64 = event.target.result;
            localStorage.setItem('stable_profilePhoto', base64);
            document.getElementById('profileImg').src = base64;
        };
        reader.readAsDataURL(file);
    });

    // Load saved photo
    const savedPhoto = localStorage.getItem('stable_profilePhoto');
    if (savedPhoto) {
        document.getElementById('profileImg').src = savedPhoto;
    }
}

// ===== NAME =====
function loadProfile() {
    const firstName = localStorage.getItem('stable_firstName') || '';
    const lastName = localStorage.getItem('stable_lastName') || '';

    if (firstName || lastName) {
        document.getElementById('displayName').textContent = `Hey, ${firstName} ${lastName}!`.trim();
    } else {
        document.getElementById('displayName').textContent = 'Hey, User!';
    }

    // Load streak (hitung jumlah hari yang ada workout)
    let filledDays = 0;
    DAYS.forEach(day => {
        const data = JSON.parse(localStorage.getItem('stable_workout_' + day) || 'null');
        if (data && data.exercises && data.exercises.length > 0) filledDays++;
    });
    document.getElementById('streakCount').textContent = filledDays;
}

function openNameModal() {
    document.getElementById('inputFirstName').value = localStorage.getItem('stable_firstName') || '';
    document.getElementById('inputLastName').value = localStorage.getItem('stable_lastName') || '';
    document.getElementById('nameModal').classList.add('active');
}

function closeNameModal() {
    document.getElementById('nameModal').classList.remove('active');
}

function saveName() {
    const firstName = document.getElementById('inputFirstName').value.trim();
    const lastName = document.getElementById('inputLastName').value.trim();
    localStorage.setItem('stable_firstName', firstName);
    localStorage.setItem('stable_lastName', lastName);
    loadProfile();
    closeNameModal();
}

// ===== WORKOUT MODAL =====
function openWorkoutModal(day) {
    currentDay = day;
    document.getElementById('modalDayLabel').textContent = day.toUpperCase();
    document.getElementById('inputWorkoutTitle').value = '';
    document.getElementById('exercisesContainer').innerHTML = '';

    // Load existing data
    const saved = JSON.parse(localStorage.getItem('stable_workout_' + day) || 'null');
    if (saved) {
        document.getElementById('inputWorkoutTitle').value = saved.title || '';
        if (saved.exercises && saved.exercises.length > 0) {
            saved.exercises.forEach(ex => addExerciseRow(ex.name, ex.sets));
        }
    }

    document.getElementById('workoutModal').classList.add('active');
}

function closeWorkoutModal() {
    document.getElementById('workoutModal').classList.remove('active');
    currentDay = null;
}

function addExerciseRow(selectedName = '', selectedSets = '') {
    const container = document.getElementById('exercisesContainer');
    const row = document.createElement('div');
    row.className = 'exercise-row';

    // Exercise select
    const nameSelect = document.createElement('select');
    nameSelect.className = 'exercise-name-select';
    nameSelect.style.flex = '1';
    nameSelect.style.background = 'rgba(255,255,255,0.05)';
    nameSelect.style.border = '1px solid #2a3a4a';
    nameSelect.style.borderRadius = '10px';
    nameSelect.style.padding = '12px 10px';
    nameSelect.style.color = '#ffffff';
    nameSelect.style.fontFamily = 'Montserrat, sans-serif';
    nameSelect.style.fontSize = '13px';
    nameSelect.style.outline = 'none';
    nameSelect.style.cursor = 'pointer';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = 'Pilih latihan...';
    defaultOpt.style.background = '#131e2e';
    nameSelect.appendChild(defaultOpt);

    EXERCISE_OPTIONS.forEach(opt => {
        const o = document.createElement('option');
        o.value = opt;
        o.textContent = opt;
        o.style.background = '#131e2e';
        if (opt === selectedName) o.selected = true;
        nameSelect.appendChild(o);
    });

    // Sets select
    const setsSelect = document.createElement('select');
    setsSelect.className = 'exercise-sets-select';
    setsSelect.style.background = 'rgba(255,255,255,0.05)';
    setsSelect.style.border = '1px solid #2a3a4a';
    setsSelect.style.borderRadius = '10px';
    setsSelect.style.padding = '12px 10px';
    setsSelect.style.color = '#ffffff';
    setsSelect.style.fontFamily = 'Montserrat, sans-serif';
    setsSelect.style.fontSize = '12px';
    setsSelect.style.outline = 'none';
    setsSelect.style.cursor = 'pointer';
    setsSelect.style.minWidth = '90px';

    SETS_OPTIONS.forEach(s => {
        const o = document.createElement('option');
        o.value = s;
        o.textContent = s;
        o.style.background = '#131e2e';
        if (s === selectedSets) o.selected = true;
        setsSelect.appendChild(o);
    });

    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn-remove-exercise';
    removeBtn.textContent = '×';
    removeBtn.onclick = () => row.remove();

    row.appendChild(nameSelect);
    row.appendChild(setsSelect);
    row.appendChild(removeBtn);
    container.appendChild(row);
}

function saveWorkout() {
    const title = document.getElementById('inputWorkoutTitle').value.trim();
    const rows = document.querySelectorAll('.exercise-row');
    const exercises = [];

    rows.forEach(row => {
        const name = row.querySelector('.exercise-name-select').value;
        const sets = row.querySelector('.exercise-sets-select').value;
        if (name) exercises.push({ name, sets });
    });

    const data = { title, exercises };
    localStorage.setItem('stable_workout_' + currentDay, JSON.stringify(data));

    renderWorkoutCard(currentDay, data);
    loadProfile(); // update streak
    closeWorkoutModal();
}

// ===== RENDER =====
function renderWorkoutCard(day, data) {
    const titleEl = document.getElementById('title-' + day);
    const listEl = document.getElementById('list-' + day);

    titleEl.textContent = data.title || 'Tambah Latihan';

    if (!data.exercises || data.exercises.length === 0) {
        if (day === 'sunday' && !data.title) {
            listEl.innerHTML = '<p class="empty-text rest-text">rest day</p>';
            titleEl.textContent = 'Rest';
        } else {
            listEl.innerHTML = '<p class="empty-text">Belum ada latihan</p>';
        }
        return;
    }

    listEl.innerHTML = '';
    data.exercises.forEach(ex => {
        const item = document.createElement('div');
        item.className = 'exercise-item';
        item.innerHTML = `<span>${ex.name}</span><span class="exercise-sets">${ex.sets}</span>`;
        listEl.appendChild(item);
    });
}

function loadAllWorkouts() {
    DAYS.forEach(day => {
        const saved = JSON.parse(localStorage.getItem('stable_workout_' + day) || 'null');
        if (saved) {
            renderWorkoutCard(day, saved);
        }
    });
}

// Close modal when clicking outside
document.getElementById('nameModal').addEventListener('click', function(e) {
    if (e.target === this) closeNameModal();
});
document.getElementById('workoutModal').addEventListener('click', function(e) {
    if (e.target === this) closeWorkoutModal();
});