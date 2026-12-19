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
    const pPanel = document.getElementById('panel-patients');
    const aPanel = document.getElementById('panel-appointments');
    const pBtn = document.getElementById('tab-patients');
    const aBtn = document.getElementById('tab-appointments');
    if (tab === 'patients') {
        pPanel.removeAttribute('hidden'); aPanel.setAttribute('hidden', '');
        pBtn.className = 'px-4 py-2 rounded-control font-label text-label-md bg-royal-blue text-on-primary transition-colors duration-state-change';
        aBtn.className = 'px-4 py-2 rounded-control font-label text-label-md bg-ice-blue text-deep-navy hover:bg-primary-container transition-colors duration-state-change';
    } else {
        aPanel.removeAttribute('hidden'); pPanel.setAttribute('hidden', '');
        aBtn.className = 'px-4 py-2 rounded-control font-label text-label-md bg-royal-blue text-on-primary transition-colors duration-state-change';
        pBtn.className = 'px-4 py-2 rounded-control font-label text-label-md bg-ice-blue text-deep-navy hover:bg-primary-container transition-colors duration-state-change';
    }
}
function requestDelete(btn) {
    rowToDelete = btn.closest('tr');
    document.getElementById('delete-confirm-modal').showModal();
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    const openMenu = document.getElementById('dash-menu-open');
    const closeMenu = document.getElementById('dash-menu-close');
    const mobileDrawer = document.getElementById('dash-mobile-drawer');
    if (openMenu && mobileDrawer) openMenu.addEventListener('click', () => mobileDrawer.toggleAttribute('hidden'));
    if (closeMenu && mobileDrawer) closeMenu.addEventListener('click', () => mobileDrawer.setAttribute('hidden', ''));

    const addBtn = document.getElementById('open-add-modal');
    const addModal = document.getElementById('add-record-modal');
    if (addBtn && addModal) addBtn.addEventListener('click', () => addModal.showModal());

    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', () => {
            if (rowToDelete) rowToDelete.remove();
            rowToDelete = null;
            document.getElementById('delete-confirm-modal').close();
        });
    }

    const addForm = document.getElementById('add-record-form');
    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('new-patient-name').value.trim();
            const dept = document.getElementById('new-patient-dept').value;
            const date = document.getElementById('new-appt-date').value;
            const doc = document.getElementById('new-patient-doc').value.trim();
            const randId = Math.floor(2044 + Math.random() * 90);
            const pRow = document.createElement('tr');
            pRow.className = 'even:bg-ice-blue/40 hover:bg-ice-blue transition-colors duration-state-change';
            pRow.append(
                createTextCell(`KV-${randId}`, 'px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums'),
                createTextCell(name, 'px-4 py-3.5 font-body text-body-md text-deep-navy font-medium'),
                createTextCell(dept, 'px-4 py-3.5 font-body text-body-md text-on-surface-variant'),
                createTextCell(doc, 'px-4 py-3.5 font-body text-body-md text-on-surface-variant'),
                createStatusCell('Active'),
                createDeleteCell()
            );
            document.getElementById('patients-tbody').prepend(pRow);

            const aRow = document.createElement('tr');
            aRow.className = 'even:bg-ice-blue/40 hover:bg-ice-blue transition-colors duration-state-change';
            aRow.append(
                createTextCell(`APT-${randId - 1100}`, 'px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums'),
                createTextCell(name, 'px-4 py-3.5 font-body text-body-md text-deep-navy font-medium'),
                createTextCell(dept, 'px-4 py-3.5 font-body text-body-md text-on-surface-variant'),
                createTextCell(date, 'px-4 py-3.5 font-body text-body-md text-on-surface-variant tabular-nums'),
                createStatusCell('Scheduled'),
                createDeleteCell()
            );
            document.getElementById('appointments-tbody').prepend(aRow);
            if (window.lucide) lucide.createIcons();
            addForm.reset();
            addModal.close();
        });
    }

    const filterTables = (q) => {
        const term = q.trim().toLowerCase();
        document.querySelectorAll('#patients-tbody tr, #appointments-tbody tr').forEach((tr) => {
            if (!term || tr.textContent.toLowerCase().includes(term)) tr.removeAttribute('hidden');
            else tr.setAttribute('hidden', '');
        });
    };
    const tSearch = document.getElementById('table-search');
    const gSearch = document.getElementById('global-admin-search');
    if (tSearch) tSearch.addEventListener('input', (e) => filterTables(e.target.value));
    if (gSearch) gSearch.addEventListener('input', (e) => filterTables(e.target.value));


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
