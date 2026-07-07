/**
 * Dashboard Charts for Stackly
 * Initializes Chart.js instances for the dashboard view
 */

document.addEventListener('DOMContentLoaded', () => {
  // Chart Global Defaults for Dark Theme
  Chart.defaults.color = 'rgba(255, 255, 255, 0.6)';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';
  Chart.defaults.scale.grid.borderColor = 'rgba(255, 255, 255, 0.1)';

  // 1. Applications Over Time (Line Chart)
  const ctxApps = document.getElementById('applicationsChart');
  if (ctxApps) {
    window.appsChart = new Chart(ctxApps, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
          label: 'Applications Submitted',
          data: [65, 78, 90, 81, 112, 135, 150],
          borderColor: '#4f46e5', // Primary indigo
          backgroundColor: 'rgba(79, 70, 229, 0.2)', // Semi-transparent primary
          borderWidth: 3,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4 // Smooth curves
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false // Hide legend for cleaner look
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: '#cbd5e1',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return context.parsed.y + ' Applications';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              padding: 10
            }
          },
          x: {
            ticks: {
              padding: 10
            }
          }
        }
      }
    });
  }

  // 2. Service Usage (Doughnut Chart)
  const ctxUsage = document.getElementById('usageChart');
  if (ctxUsage) {
    window.usageChart = new Chart(ctxUsage, {
      type: 'doughnut',
      data: {
        labels: ['Passports', 'Licenses', 'Tax', 'Certificates'],
        datasets: [{
          data: [35, 25, 20, 20],
          backgroundColor: [
            '#4f46e5', // Indigo
            '#0ea5e9', // Sky blue
            '#10b981', // Emerald
            '#8b5cf6'  // Violet
          ],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%', // Thin doughnut
        plugins: {
          legend: {
            position: 'right',
            labels: {
              padding: 20,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: '#cbd5e1',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: function(context) {
                return ' ' + context.label + ': ' + context.parsed + '%';
              }
            }
          }
        }
      }
    });
  }
});
