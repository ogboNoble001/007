window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  const data = {
    labels: ['', 'Days', ''],
    datasets: [
      {
        data: [400, 500, 600],
        borderColor: '#0D6978',
        tension: 0.3,
      },
      {
        data: [400, 500, 400],
        borderColor: 'tomato',
        tension: 0.3,
      }
    ]
  };

  const options = {
    responsive: false,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: false
      },
      legend: {
        display: false
      },
      tooltip: {
        bodyFont: {
          family: 'Poppins'
        },
        titleFont: {
          family: 'Poppins'
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          autoSkip: false,
          font: {
            family: 'Poppins'
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: { display: false },
        ticks: {
          font: {
            family: 'Poppins'
          }
        }
      }
    }
  };

  const ctx1 = document.querySelector('#incomeChart').getContext('2d');
  const ctx2 = document.querySelector('#expenseChart').getContext('2d');

  new Chart(ctx1, { type: 'line', data, options });
  new Chart(ctx2, { type: 'line', data, options });
});