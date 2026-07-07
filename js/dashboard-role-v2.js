(function() {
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
          <td><span class="status-badge status-approved">Paid</span></td>
          <td><a href="404.html" class="action-link">Receipt</a></td>
        </tr>
        <tr>
          <td>#LIC-2026-4409</td>
          <td>Driving License Update</td>
          <td>Sep 15, 2026</td>
          <td><span class="status-badge status-review">Under Review</span></td>
          <td><a href="404.html" class="action-link">Track</a></td>
        </tr>
      `,
      digilocker: `
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">Aadhaar Card</h3>
          <span class="status-badge status-approved" style="margin-bottom: 1rem;">Verified</span>
          <div style="display:flex; gap:1rem;"><a href="404.html" class="action-link">View</a> <a href="404.html" class="action-link">Share</a></div>
        </div>
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">PAN Card</h3>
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
          <td>#TXN-88219</td>
          <td>Property Tax FY25</td>
          <td>Sep 28, 2026</td>
          <td>₹12,500</td>
          <td><span class="status-badge status-approved">Success</span></td>
        </tr>
        <tr>
          <td>#TXN-87402</td>
          <td>Water Bill (Q3)</td>
          <td>Sep 10, 2026</td>
          <td>₹850</td>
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
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Upcoming deadline: <strong style="color: #ef4444;">GST Return</strong> due in 3 days.</p>
          <small style="color: #64748b; font-size: 0.75rem;">4 hours ago</small>
        </li>
        <li>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Your Shop & Establishment Cert. has been <strong style="color: #10b981;">Approved</strong>.</p>
          <small style="color: #64748b; font-size: 0.75rem;">Yesterday</small>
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
          <td>Trade License Fee</td>
          <td>Sep 15, 2026</td>
          <td>₹5,500</td>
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
          <td>Oct 15, 2026</td>
          <td><span class="status-badge status-review">Needs Review</span></td>
          <td><a href="404.html" class="action-link">Process</a></td>
        </tr>
        <tr>
          <td>#TAX-2026-1102</td>
          <td>Property Tax Dispute</td>
          <td>Oct 14, 2026</td>
          <td><span class="status-badge status-pending">Escalated</span></td>
          <td><a href="404.html" class="action-link">Review</a></td>
        </tr>
      `,
      digilocker: `
        <div class="kpi-card" style="flex-direction: column; align-items: flex-start;">
          <h3 style="margin-bottom: 0.5rem; font-size: 1rem; color: #94a3b8;">Department Docs</h3>
          <p style="font-size: 0.85rem; color: #cbd5e1;">Access restricted to Citizen/Business profiles.</p>
        </div>
      `,
      notifications: `
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;"><strong style="color: #ef4444;">Urgent:</strong> 12 escalated tax disputes require review.</p>
          <small style="color: #64748b; font-size: 0.75rem;">10 mins ago</small>
        </li>
        <li style="border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">New batch of 50 <strong style="color: #6366f1;">Driving License</strong> applications assigned.</p>
          <small style="color: #64748b; font-size: 0.75rem;">1 hour ago</small>
        </li>
        <li>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1;">Department meeting at 3:00 PM today.</p>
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

  const updateDashboard = (role) => {
    const d = data[role];
    if (!d) return;


    // Update Welcome
    const title = document.getElementById('welcomeTitle');
    const desc = document.getElementById('welcomeDesc');
    if(title) title.textContent = d.welcome;
    if(desc) desc.textContent = d.desc;

    // Update User Emails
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

    // Update DigiLocker / Docs
    const digi = document.getElementById('digiDocs');
    if (digi) digi.innerHTML = d.digilocker;

    // Update Charts
    if (window.appsChart && window.appsChart.data && d.chartApps) {
      window.appsChart.data.datasets[0].data = d.chartApps;
      try { window.appsChart.update(); } catch(e){}
    }
    if (window.usageChart && window.usageChart.data && d.chartUsage) {
      window.usageChart.data.datasets[0].data = d.chartUsage;
      try { window.usageChart.update(); } catch(e){}
    }

    // Update Tables
    const table1 = document.getElementById('activityTable');
    const table2 = document.getElementById('appViewTable');
    if(table1) table1.innerHTML = d.table;
    if(table2) table2.innerHTML = d.table;

    // Update Payments
    const payTable = document.getElementById('paymentsTable');
    if(payTable) payTable.innerHTML = d.payments;
  };

  // SPA Tab Switching Logic for Dashboard
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-target]');
  const views = document.querySelectorAll('.dashboard-view');
  
  if (navItems.length > 0 && views.length > 0) {
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        const targetId = item.getAttribute('data-target');
        views.forEach(view => {
          view.classList.remove('active');
          if (view.id === 'view-' + targetId) {
            view.classList.add('active');
            view.style.animation = 'none';
            view.offsetHeight; // trigger reflow
            view.style.animation = null;
          }
        });
      });
    });
  }



  // Determine role based on email and update immediately
  setTimeout(() => {
    const urlParams = new URLSearchParams(window.location.search);
    let email = urlParams.get('email');
    
    if (!email) {
      email = localStorage.getItem('userEmail');
    } else {
      localStorage.setItem('userEmail', email);
    }
    
    if (!email) {
      email = 'user@example.com';
    }

    let determinedRole = 'citizen';
    if (email.includes('gov.in')) {
      determinedRole = 'official';
    } else if (email.includes('corp') || email.includes('business')) {
      determinedRole = 'business';
    }

    // Override the default email in the data object with the actual logged-in email
    data[determinedRole].email = email;

    // Update all dynamic-user-email displays on the page
    const emailDisplays = document.querySelectorAll('.dynamic-user-email');
    emailDisplays.forEach(display => {
      if (display.innerHTML.includes('<svg')) {
        display.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          ${email}
        `;
      } else {
        display.innerText = email;
      }
    });

    updateDashboard(determinedRole);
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
