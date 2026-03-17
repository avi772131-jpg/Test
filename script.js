let data;
fetch('data.json')
.then(res => res.json())
.then(d => {
  data = d;

  document.getElementById('logo').src = data.logo;
  document.getElementById('heading').innerText = data.pages.home.heading;
  document.getElementById('contentText').innerText = data.pages.home.content;

  // Sidebar
  const sidebar = document.getElementById('sidebar');
  data.menu.forEach(item => {
    const btn = document.createElement('button');
    btn.innerText = item.title;
    btn.onclick = () => alert(item.title + ' clicked');
    sidebar.appendChild(btn);
  });

  // Charts
  const scoreCtx = document.getElementById('scoreChart').getContext('2d');
  new Chart(scoreCtx, {
    type:'bar',
    data:{
      labels:data.pages.stats.charts.scoreChart.map(c=>c.name),
      datasets:[{label:'Score', data:data.pages.stats.charts.scoreChart.map(c=>c.score), backgroundColor:'blue'}]
    }
  });

  const timeCtx = document.getElementById('timeChart').getContext('2d');
  new Chart(timeCtx, {
    type:'line',
    data:{
      labels:data.pages.stats.charts.timePlayedChart.map(c=>c.day),
      datasets:[{label:'Minutes Played', data:data.pages.stats.charts.timePlayedChart.map(c=>c.minutes), borderColor:'green', fill:false}]
    }
  });

  // Games
  const gamesDiv = document.getElementById('gamesList');
  data.pages.games.games.forEach(g => {
    const div = document.createElement('div');
    div.innerText = g.name + ' - ' + g.time;
    gamesDiv.appendChild(div);
  });

  // Users
  const usersDiv = document.getElementById('usersList');
  data.users.forEach(u => {
    const div = document.createElement('div');
    div.innerText = u.name + ' | Score: ' + u.score + ' | Last Played: ' + u.lastPlayed;
    usersDiv.appendChild(div);
  });

  // Satta Search
  const searchInput = document.getElementById('sattaSearch');
  const searchResults = document.getElementById('searchResults');
  document.getElementById('searchHeading').innerText = data.pages.search.heading;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    searchResults.innerHTML = '';
    data.pages.search.sattaNames.forEach(item => {
      if(item.name.toLowerCase().includes(query)) {
        const div = document.createElement('div');
        div.innerText = item.name + " (" + item.status + ")";
        searchResults.appendChild(div);
      }
    });