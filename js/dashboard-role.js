(function() {
  const roleSelector = document.getElementById('roleSelector');
  if (!roleSelector) return;

  const data = {
    citizen: {
      welcome: 'Welcome back, Aarav',
      desc: 'Here is an overview of your civic profile and active applications.',
      email: 'aarav.c@example.com',
      kpi1: { num: '3', label: 'Active Applications' },
      kpi2: { num: '1', label: 'Action Required' },
      kpi3: { num: '12', label: 'Secure Documents' },
      chartApps: [65, 78, 90, 81, 112, 135, 150],
      chartUsage: [35, 25, 20, 20],
      table: `
        <tr>
          <td>#APP-2026-8941</td>
          <td>Passport Renewal (Tatkal)</td>
          <td>Oct 12, 2026</td>
          <td><span class="status-badge status-pending">In Progress</span></td>
          <td><a href="404.html" class="action-link">Track</a></td>
        </tr>
        <tr>
          <td>#TAX-2026-1102</td>
          <td>Property Tax Payment (FY25)</td>
          <td>Sep 28, 2026</td>
          <td><span class="status-badge status-approved">Completed</span></td>
          <td><a href="404.html" class="action-link">Receipt</a></td>
        </tr>
        <tr>
          <td>#LIC-2026-4409</td>
          <td>Driving License Address Update</td>
          <td>Sep 15, 2026</td>
          <td><span class="status-badge status-review">Under Review</span></td>
          <td><a href="404.html" class="action-link">View</a></td>
        </tr>
      `,
      digilocker: `
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Aadhaar Card</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
        </div>
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Driving License</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
        </div>
      `,
      notifications: `
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Your <strong style="color: #6366f1;">Passport Renewal</strong> application is now In Progress.</p>
          <small style="color: #64748b; font-size: 0.75rem;">2 hours ago</small>
        </li>
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">New <strong style="color: #6366f1;">Property Tax</strong> receipt is available for download.</p>
          <small style="color: #64748b; font-size: 0.75rem;">Yesterday</small>
        </li>
        <li>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;"><strong style="color: #ef4444;">System Alert:</strong> Scheduled maintenance on Sunday.</p>
          <small style="color: #64748b; font-size: 0.75rem;">2 days ago</small>
        </li>
      `,
      payments: `
        <tr>
          <td>#TXN-99120</td>
          <td>Property Tax (FY25)</td>
          <td>Sep 28, 2026</td>
          <td>₹12,450</td>
          <td><span class="status-badge status-approved">Success</span></td>
        </tr>
        <tr>
          <td>#TXN-88102</td>
          <td>Passport Processing Fee</td>
          <td>Oct 12, 2026</td>
          <td>₹1,500</td>
          <td><span class="status-badge status-approved">Success</span></td>
        </tr>
      `
    },
    business: {
      welcome: 'Welcome back, TechCorp India',
      desc: 'Manage your business licenses, tax filings, and regulatory compliance.',
      email: 'admin@techcorp.in',
      kpi1: { num: '8', label: 'Active Licenses' },
      kpi2: { num: '2', label: 'Pending Inspections' },
      kpi3: { num: '24', label: 'Corporate Documents' },
      chartApps: [120, 150, 130, 200, 280, 250, 310],
      chartUsage: [15, 50, 30, 5],
      table: `
        <tr>
          <td>#GST-2026-1122</td>
          <td>Monthly GST Return Filing</td>
          <td>Oct 15, 2026</td>
          <td><span class="status-badge status-pending">Draft</span></td>
          <td><a href="404.html" class="action-link">Edit</a></td>
        </tr>
        <tr>
          <td>#FAC-2026-9931</td>
          <td>Factory License Renewal</td>
          <td>Oct 01, 2026</td>
          <td><span class="status-badge status-review">Under Review</span></td>
          <td><a href="404.html" class="action-link">Track</a></td>
        </tr>
        <tr>
          <td>#SHP-2026-3310</td>
          <td>Shop & Establishment Cert.</td>
          <td>Sep 10, 2026</td>
          <td><span class="status-badge status-approved">Approved</span></td>
          <td><a href="404.html" class="action-link">Download</a></td>
        </tr>
      `,
      digilocker: `
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Certificate of Incorporation</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
        </div>
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">GST Registration Certificate</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
        </div>
      `,
      notifications: `
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Your <strong style="color: #6366f1;">Factory License Renewal</strong> is Under Review.</p>
          <small style="color: #64748b; font-size: 0.75rem;">1 hour ago</small>
        </li>
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Reminder: <strong style="color: #6366f1;">Monthly GST Return</strong> is due in 3 days.</p>
          <small style="color: #64748b; font-size: 0.75rem;">5 hours ago</small>
        </li>
        <li>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Your <strong style="color: #10b981;">Shop & Establishment</strong> cert is approved.</p>
          <small style="color: #64748b; font-size: 0.75rem;">1 day ago</small>
        </li>
      `,
      payments: `
        <tr>
          <td>#TXN-BUS-001</td>
          <td>Commercial Property Tax</td>
          <td>Oct 01, 2026</td>
          <td>₹85,000</td>
          <td><span class="status-badge status-approved">Success</span></td>
        </tr>
        <tr>
          <td>#TXN-BUS-002</td>
          <td>Factory License Renewal Fee</td>
          <td>Sep 15, 2026</td>
          <td>₹12,000</td>
          <td><span class="status-badge status-approved">Success</span></td>
        </tr>
      `
    },
    official: {
      welcome: 'Welcome back, Officer Sharma',
      desc: 'Government official portal for application processing and civic management.',
      email: 'r.sharma@gov.in',
      kpi1: { num: '142', label: 'Pending Approvals' },
      kpi2: { num: '45', label: 'Escalated Cases' },
      kpi3: { num: '842', label: 'Resolved Today' },
      chartApps: [450, 500, 550, 600, 480, 700, 842],
      chartUsage: [40, 20, 10, 30],
      table: `
        <tr>
          <td>#LIC-2026-4409</td>
          <td>DL Update (Aarav C.)</td>
          <td>Oct 16, 2026</td>
          <td><span class="status-badge status-review">Needs Review</span></td>
          <td><a href="404.html" class="action-link">Process</a></td>
        </tr>
        <tr>
          <td>#FAC-2026-9931</td>
          <td>Factory License (TechCorp)</td>
          <td>Oct 16, 2026</td>
          <td><span class="status-badge status-pending">Awaiting Insp.</span></td>
          <td><a href="404.html" class="action-link">Assign</a></td>
        </tr>
        <tr>
          <td>#TAX-2026-1102</td>
          <td>Tax Audit (R. Verma)</td>
          <td>Oct 15, 2026</td>
          <td><span class="status-badge status-review">In Progress</span></td>
          <td><a href="404.html" class="action-link">Review</a></td>
        </tr>
      `,
      digilocker: `
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Official Gov ID</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a></div>
        </div>
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Department Access Pass</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Active</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a></div>
        </div>
      `,
      notifications: `
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;"><strong style="color: #ef4444;">Urgent:</strong> 15 new escalated cases require your attention.</p>
          <small style="color: #64748b; font-size: 0.75rem;">10 mins ago</small>
        </li>
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Pending Approval: <strong style="color: #6366f1;">DL Update (Aarav C.)</strong></p>
          <small style="color: #64748b; font-size: 0.75rem;">1 hour ago</small>
        </li>
        <li>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Meeting scheduled with <strong style="color: #10b981;">City Planning Dept</strong> at 2 PM.</p>
          <small style="color: #64748b; font-size: 0.75rem;">3 hours ago</small>
        </li>
      `,
      payments: `
        <tr>
          <td colspan="5" style="text-align:center; padding: 2rem;">No pending payment requests for this department.</td>
        </tr>
      `
    }
  };

  roleSelector.addEventListener('change', (e) => {
    const role = e.target.value;
    const d = data[role];
    if (!d) return;

    // Update Welcome
    const title = document.getElementById('welcomeTitle');
    const desc = document.getElementById('welcomeDesc');
    if (title) title.textContent = d.welcome;
    if (desc) desc.textContent = d.desc;

    // Update Email
    const emails = document.querySelectorAll('.dynamic-user-email');
    emails.forEach(el => {
      const svg = el.querySelector('svg');
      el.innerHTML = '';
      if(svg) el.appendChild(svg);
      el.appendChild(document.createTextNode(' ' + d.email));
    });

    // Update KPIs
    const k1n = document.getElementById('kpi1-num');
    const k1l = document.getElementById('kpi1-label');
    const k2n = document.getElementById('kpi2-num');
    const k2l = document.getElementById('kpi2-label');
    const k3n = document.getElementById('kpi3-num');
    const k3l = document.getElementById('kpi3-label');

    if(k1n) k1n.textContent = d.kpi1.num;
    if(k1l) k1l.textContent = d.kpi1.label;
    if(k2n) k2n.textContent = d.kpi2.num;
    if(k2l) k2l.textContent = d.kpi2.label;
    if(k3n) k3n.textContent = d.kpi3.num;
    if(k3l) k3l.textContent = d.kpi3.label;

    // Update Notifications
    const notifDropdown = document.getElementById('notifDropdown');
    if (notifDropdown && d.notifications) {
      const ul = notifDropdown.querySelector('ul');
      if (ul) ul.innerHTML = d.notifications;
    }

    // Update Tables
    const table1 = document.getElementById('activityTable');
    const table2 = document.getElementById('appViewTable');
    if(table1) table1.innerHTML = d.table;
    if(table2) table2.innerHTML = d.table;
    
    // Update DigiLocker
    const dlGrid = document.getElementById('digilockerGrid');
    if (dlGrid) dlGrid.innerHTML = d.digilocker;

    // Update Payments
    const payTable = document.getElementById('paymentsTable');
    if (payTable) payTable.innerHTML = d.payments;

    // Update Charts
    if (window.appsChart && d.chartApps) {
      window.appsChart.data.datasets[0].data = d.chartApps;
      window.appsChart.update();
    }
    if (window.usageChart && d.chartUsage) {
      window.usageChart.data.datasets[0].data = d.chartUsage;
      window.usageChart.update();
    }
    
    // Add animation
    const contentAreas = document.querySelectorAll('.kpi-card, .table-section');
    contentAreas.forEach(card => {
      card.style.opacity = '0.5';
      card.style.transform = 'scale(0.98)';
      setTimeout(() => {
        card.style.transition = 'all 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, 50);
    });
  });

  // SPA Tab Switching Logic for Dashboard
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-target]');
  const views = document.querySelectorAll('.dashboard-view');
  
  if (navItems.length > 0 && views.length > 0) {
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('data-target');
        
        // Update active nav state
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Update active view
        views.forEach(view => {
          if (view.id === targetId) {
            view.classList.add('active');
          } else {
            view.classList.remove('active');
          }
        });
      });
    });
  }



  // Fire change event immediately on load so the correct data populates immediately!
  setTimeout(() => {
    roleSelector.dispatchEvent(new Event('change'));
  }, 100);

})();

// Notification Dropdown Toggle
(function() {
  const notifBtn = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  if(notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.style.display = notifDropdown.style.display === 'none' ? 'block' : 'none';
    });
    document.addEventListener('click', (e) => {
      if(!notifDropdown.contains(e.target) && e.target !== notifBtn) {
        notifDropdown.style.display = 'none';
      }
    });
  }
})();
