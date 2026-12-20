// ADMIN DASHBOARD
let rowToDelete = null;
function createTextCell(text, className) {
    const cell = document.createElement('td');
    cell.className = className;
    cell.textContent = text;
    return cell;
}
function createStatusCell(status) {
    const cell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-deep-navy font-label text-label-sm';
    badge.textContent = status;
    cell.append(badge);
    return cell;
}
function createDeleteCell() {
    const cell = document.createElement('td');
    cell.className = 'px-4 py-3.5 text-right';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-on-primary font-label text-label-sm transition-colors duration-state-change';
    button.addEventListener('click', () => requestDelete(button));

    const icon = document.createElement('i');
    icon.dataset.lucide = 'trash-2';
    icon.className = 'w-3.5 h-3.5';
    icon.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = 'Delete';
    button.append(icon, label);
    cell.append(button);
    return cell;
}
function switchTab(tab) {
    const tabs = {
        patients: ['panel-patients', 'tab-patients'],
        appointments: ['panel-appointments', 'tab-appointments'],
        inquiries: ['panel-inquiries', 'tab-inquiries'],
    };
    const selectedTab = tabs[tab] ? tab : 'patients';
    const activeClass = 'px-4 py-2 rounded-control font-label text-label-md bg-royal-blue text-on-primary transition-colors duration-state-change';
    const inactiveClass = 'px-4 py-2 rounded-control font-label text-label-md bg-ice-blue text-deep-navy hover:bg-primary-container transition-colors duration-state-change';

    Object.keys(tabs).forEach((name) => {
        const [panelId, buttonId] = tabs[name];
        const panel = document.getElementById(panelId);
        const button = document.getElementById(buttonId);
        if (name === selectedTab) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
        button.className = name === selectedTab ? activeClass : inactiveClass;
    });
}
function requestDelete(btn) {
    rowToDelete = btn.closest('tr');
    document.getElementById('delete-confirm-modal').showModal();
}


// MAIN DASHBOATD SCRIPT FILE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    const openMenu = document.getElementById('dash-menu-open');
    const closeMenu = document.getElementById('dash-menu-close');
    const mobileDrawer = document.getElementById('dash-mobile-drawer');
    if (openMenu && mobileDrawer) openMenu.addEventListener('click', () => mobileDrawer.toggleAttribute('hidden'));
    if (closeMenu && mobileDrawer) closeMenu.addEventListener('click', () => mobileDrawer.setAttribute('hidden', ''));


    // 1. Patients records
    async function loadOverview() {
        const patientBody = document.getElementById('patients-tbody');
        const appointmentBody = document.getElementById('appointments-tbody');
        const inquiryBody = document.getElementById('inquiries-tbody');
        const metricIds = ['kpi-patients', 'kpi-appointments', 'kpi-contacts'];

        try {
            const response = await fetch('../php/overview.php', {
                headers: { Accept: 'application/json' },
            });
            if (!response.ok) throw new Error(`Overview request failed with status ${response.status}`);

            const data = await response.json();
            if (!data.success) throw new Error(data.error || 'Overview data could not be loaded');
            if (!data.metrics || !Array.isArray(data.latest_patients) ||
                !Array.isArray(data.latest_appointments) || !Array.isArray(data.latest_contacts)) {
                throw new Error('Overview response has an invalid format');
            }
            const metricValues = [
                data.metrics.patients,
                data.metrics.appointments,
                data.metrics.today_appointments,
                data.metrics.contacts,
            ];
            if (!metricValues.every((value) => typeof value === 'number' && Number.isFinite(value))) {
                throw new Error('Overview response contains invalid metric values');
            }

            document.getElementById('kpi-patients').textContent = new Intl.NumberFormat().format(data.metrics.patients);
            document.getElementById('kpi-appointments').textContent = new Intl.NumberFormat().format(data.metrics.appointments);
            document.getElementById('kpi-contacts').textContent = new Intl.NumberFormat().format(data.metrics.contacts);
            document.getElementById('kpi-today-appointments').textContent =
                `${new Intl.NumberFormat().format(data.metrics.today_appointments)} scheduled for today`;

            const rowClass = 'even:bg-ice-blue/40 hover:bg-ice-blue transition-colors duration-state-change';
            const cellClass = 'px-4 py-3.5 font-body text-body-md text-on-surface-variant';
            const actionClass = 'px-4 py-3.5 text-right text-on-surface-variant';

            patientBody.replaceChildren();
            if (data.latest_patients.length) {
                data.latest_patients.forEach((patient) => {
                    const row = document.createElement('tr');
                    row.className = rowClass;
                    const rawStatus = String(patient.patient_status || '').trim().toLowerCase();
                    const status = rawStatus === 'impatient' ? 'inpatient' : rawStatus;
                    const statusLabel = status ? status[0].toUpperCase() + status.slice(1) : 'Unknown';
                    row.append(
                        createTextCell(patient.id, 'px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums'),
                        createTextCell(patient.full_name, 'px-4 py-3.5 font-body text-body-md text-deep-navy font-medium'),
                        createTextCell(patient.department, cellClass),
                        createTextCell(patient.assigned_doctor, cellClass),
                        createStatusCell(statusLabel),
                        createTextCell('-', actionClass)
                    );
                    patientBody.append(row);
                });
            } else {
                patientBody.innerHTML = '<tr><td colspan="6" class="py-8 px-4 text-center text-on-surface-variant">No patient records found.</td></tr>';
            }

            appointmentBody.replaceChildren();
            if (data.latest_appointments.length) {
                data.latest_appointments.forEach((appointment) => {
                    const row = document.createElement('tr');
                    row.className = rowClass;
                    row.append(
                        createTextCell(`APT-${appointment.id}`, 'px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums'),
                        createTextCell(appointment.patient_name, 'px-4 py-3.5 font-body text-body-md text-deep-navy font-medium'),
                        createTextCell(appointment.services, cellClass),
                        createTextCell(appointment.appointment_date, cellClass),
                        createTextCell(appointment.appointment_time, cellClass),
                        createTextCell('-', actionClass)
                    );
                    appointmentBody.append(row);
                });
            } else {
                appointmentBody.innerHTML = '<tr><td colspan="6" class="py-8 px-4 text-center text-on-surface-variant">No appointments found.</td></tr>';
            }

            inquiryBody.replaceChildren();
            if (data.latest_contacts.length) {
                data.latest_contacts.forEach((inquiry) => {
                    const row = document.createElement('tr');
                    row.className = rowClass;
                    row.append(
                        createTextCell(inquiry.full_name, 'px-4 py-3.5 font-body text-body-md text-deep-navy font-medium'),
                        createTextCell(inquiry.email_address, cellClass),
                        createTextCell(inquiry.subject_note, cellClass)
                    );
                    inquiryBody.append(row);
                });
            } else {
                inquiryBody.innerHTML = '<tr><td colspan="3" class="py-8 px-4 text-center text-on-surface-variant">No inquiries found.</td></tr>';
            }
        } catch (error) {
            console.error('Unable to load admin overview data:', error);
            metricIds.forEach((id) => {
                document.getElementById(id).textContent = '-';
            });
            document.getElementById('kpi-today-appointments').textContent = 'Data unavailable';
            patientBody.innerHTML = '<tr><td colspan="6" class="py-8 px-4 text-center text-on-surface-variant">Unable to load patient records.</td></tr>';
            appointmentBody.innerHTML = '<tr><td colspan="6" class="py-8 px-4 text-center text-on-surface-variant">Unable to load appointments.</td></tr>';
            inquiryBody.innerHTML = '<tr><td colspan="3" class="py-8 px-4 text-center text-on-surface-variant">Unable to load inquiries.</td></tr>';
        }
    }

    loadOverview();


    // SEARCH AND FILTER
    const filterTables = (q) => {
        const term = q.trim().toLowerCase();
        document.querySelectorAll('#patients-tbody tr, #appointments-tbody tr, #inquiries-tbody tr').forEach((tr) => {
            if (!term || tr.textContent.toLowerCase().includes(term)) tr.removeAttribute('hidden');
            else tr.setAttribute('hidden', '');
        });
    };
    const tSearch = document.getElementById('table-search');
    const gSearch = document.getElementById('global-admin-search');
    if (tSearch) tSearch.addEventListener('input', (e) => filterTables(e.target.value));
    if (gSearch) gSearch.addEventListener('input', (e) => filterTables(e.target.value));



    // LOGOUT
    document.querySelectorAll('.logout-trigger').forEach((logoutButton) => {
        logoutButton.addEventListener('click', async () => {
            logoutButton.disabled = true;
            try {
                const response = await fetch('../../api/logout.php', { method: 'POST' });
                if (!response.ok) throw new Error(`Logout failed with status ${response.status}`);

                const result = await response.json();
                if (!result.success) throw new Error('Logout endpoint did not confirm sign out');

                window.location.href = '../../public/html/login.html';
            } catch (error) {
                console.error('Unable to sign out:', error);
                logoutButton.disabled = false;
                alert('Unable to sign out. Please try again.');
            }
        });
    });
});
