// Display current date
document.getElementById('currentDate').textContent =
  new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// Performance chart
const perfCtx = document.getElementById('performanceChart').getContext('2d');
new Chart(perfCtx, {
  type: 'line',
  data: {
    labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      {
        label: 'Portfolio',
        data: [100, 103.2, 101.8, 106.4, 108.1, 111.5, 113.4],
        borderColor: '#58a6ff',
        backgroundColor: '#58a6ff22',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Benchmark (S&P 500)',
        data: [100, 101.5, 100.2, 103.8, 105.0, 106.9, 108.2],
        borderColor: '#8b949e',
        borderDash: [5, 5],
        fill: false,
        tension: 0.3,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#8b949e' } }
    },
    scales: {
      x: { ticks: { color: '#8b949e' }, grid: { color: '#21262d' } },
      y: { ticks: { color: '#8b949e' }, grid: { color: '#21262d' } }
    }
  }
});

// Allocation chart
const allocCtx = document.getElementById('allocationChart').getContext('2d');
new Chart(allocCtx, {
  type: 'doughnut',
  data: {
    labels: ['Equities', 'Crypto', 'Bonds', 'Cash'],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: ['#58a6ff', '#bc8cff', '#3fb950', '#8b949e'],
      borderColor: '#161b22',
      borderWidth: 3,
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#8b949e', padding: 16 }
      }
    }
  }
});
