(function(){
  const LIMIT = 400;
  const STORAGE_KEY = 'caffeine_total_mg_v1';
  const totalEl = document.getElementById('total');
  const progressEl = document.getElementById('progress');
  const statusText = document.getElementById('statusText');
  const remainingEl = document.getElementById('remaining');
  const drinkButtons = document.querySelectorAll('.drink');
  const resetBtn = document.getElementById('reset');

  function load(){
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? parseInt(raw,10) : 0;
  }

  function save(val){
    localStorage.setItem(STORAGE_KEY, String(val));
  }

  function updateUI(total){
    totalEl.textContent = total + ' mg';
    const pct = Math.min(100, Math.round((total / LIMIT) * 100));
    progressEl.style.width = pct + '%';

    // color logic: green <70%, amber 70-100%, red >100%
    if(total <= LIMIT * 0.7){
      progressEl.style.background = 'linear-gradient(90deg,#4caf50,#8bc34a)';
      statusText.textContent = 'Safe';
    } else if(total <= LIMIT){
      progressEl.style.background = 'linear-gradient(90deg,#ffb74d,#ff9800)';
      statusText.textContent = 'Approaching limit';
    } else {
      progressEl.style.background = 'linear-gradient(90deg,#ef5350,#f44336)';
      statusText.textContent = 'Over limit';
    }

    const remaining = LIMIT - total;
    remainingEl.textContent = remaining >= 0 ? ('Remaining: ' + remaining + ' mg') : ('Over by: ' + Math.abs(remaining) + ' mg');
  }

  function addCaffeine(amount){
    let total = load();
    total += amount;
    save(total);
    updateUI(total);
  }

  // wire up buttons
  drinkButtons.forEach(btn => {
    btn.addEventListener('click', ()=>{
      const mg = Number(btn.dataset.mg) || 0;
      addCaffeine(mg);
    });
  });

  resetBtn.addEventListener('click', ()=>{
    localStorage.removeItem(STORAGE_KEY);
    updateUI(0);
  });

  // init
  updateUI(load());
})();
