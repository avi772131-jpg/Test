let dataAdmin;
fetch('data.json')
  .then(res => res.json())
  .then(d => {
    dataAdmin = d;
    renderGames();
    renderUsers();
    renderSatta();
  });

// Update Home Heading
function updateHeading() {
  const val = document.getElementById('newHeading').value;
  dataAdmin.pages.home.heading = val;
  saveData();
  alert('Home heading updated!');
}

// Games Functions
function renderGames() {
  const div = document.getElementById('gamesListAdmin');
  div.innerHTML = '';
  dataAdmin.pages.games.games.forEach((g,i) => {
    const input = document.createElement('input');
    input.value = g.name;
    input.onchange = e => {
      dataAdmin.pages.games.games[i].name = e.target.value;
      saveData();
    };
    const timeInput = document.createElement('input');
    timeInput.value = g.time;
    timeInput.onchange = e => {
      dataAdmin.pages.games.games[i].time = e.target.value;
      saveData();
    };
    div.appendChild(input);
    div.appendChild(timeInput);
    div.appendChild(document.createElement('br'));
  });
}

function addGameAdmin() {
  const name = document.getElementById('newGameName').value;
  const time = document.getElementById('newGameTime').value;
  if(name && time) {
    dataAdmin.pages.games.games.push({name, time});
    saveData();
    renderGames();
  }
}

// Users Functions
function renderUsers() {
  const div = document.getElementById('usersAdmin');
  div.innerHTML = '';
  dataAdmin.users.forEach((u,i) => {
    const nameInput = document.createElement('input');
    nameInput.value = u.name;
    nameInput.onchange = e => { dataAdmin.users[i].name = e.target.value; saveData(); };
    const scoreInput = document.createElement('input');
    scoreInput.value = u.score;
    scoreInput.onchange = e => { dataAdmin.users[i].score = parseInt(e.target.value); saveData(); };
    div.appendChild(nameInput);
    div.appendChild(scoreInput);
    div.appendChild(document.createElement('br'));
  });
}

// Satta Names Functions
function renderSatta() {
  const div = document.getElementById('sattaAdmin');
  div.innerHTML = '';
  dataAdmin.pages.search.sattaNames.forEach((s,i)=>{
    const nameInput = document.createElement('input');
    nameInput.value = s.name;
    nameInput.onchange = e => { dataAdmin.pages.search.sattaNames[i].name = e.target.value; saveData(); };
    const statusSelect = document.createElement('select');
    const opt1 = document.createElement('option'); opt1.value='active'; opt1.text='Active';
    const opt2 = document.createElement('option'); opt2.value='inactive'; opt2.text='Inactive';
    statusSelect.add(opt1); statusSelect.add(opt2);
    statusSelect.value = s.status;
    statusSelect.onchange = e => { dataAdmin.pages.search.sattaNames[i].status = e.target.value; saveData(); };
    div.appendChild(nameInput);
    div.appendChild(statusSelect);
    div.appendChild(document.createElement('br'));
  });
}

function addSattaAdmin() {
  const name = document.getElementById('newSattaName').value;
  const status = document.getElementById('newSattaStatus').value;
  if(name && status) {
    dataAdmin.pages.search.sattaNames.push({name, status});
    saveData();
    renderSatta();
  }
}

// Save Data Function
function saveData() {
  // For demo, save to localStorage
  localStorage.setItem('data', JSON.stringify(dataAdmin));
  console.log('Data saved!');
}