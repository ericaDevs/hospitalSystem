// ADMIN DASHBOARD
let rowToDelete = null;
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
            pRow.innerHTML = `<td class="px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums">KV-${randId}</td><td class="px-4 py-3.5 font-body text-body-md text-deep-navy font-medium">${name}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant">${dept}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant">${doc}</td><td class="px-4 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-deep-navy font-label text-label-sm">Active</span></td><td class="px-4 py-3.5 text-right"><button type="button" onclick="requestDelete(this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-on-primary font-label text-label-sm transition-colors duration-state-change"><i data-lucide="trash-2" class="w-3.5 h-3.5" aria-hidden="true"></i><span>Delete</span></button></td>`;
            document.getElementById('patients-tbody').prepend(pRow);

            const aRow = document.createElement('tr');
            aRow.className = 'even:bg-ice-blue/40 hover:bg-ice-blue transition-colors duration-state-change';
            aRow.innerHTML = `<td class="px-4 py-3.5 font-body text-body-md text-deep-navy tabular-nums">APT-${randId - 1100}</td><td class="px-4 py-3.5 font-body text-body-md text-deep-navy font-medium">${name}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant">${dept}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant tabular-nums">${date}</td><td class="px-4 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-deep-navy font-label text-label-sm">Scheduled</span></td><td class="px-4 py-3.5 text-right"><button type="button" onclick="requestDelete(this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-on-primary font-label text-label-sm transition-colors duration-state-change"><i data-lucide="trash-2" class="w-3.5 h-3.5" aria-hidden="true"></i><span>Delete</span></button></td>`;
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
});








// PATIENTS DASHBOARD
let apptToDelete = null;
function requestCancel(btn) {
    apptToDelete = btn.closest('tr');
    document.getElementById('cancel-confirm-modal').showModal();
}
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    const openMenu = document.getElementById('patient-menu-open');
    const closeMenu = document.getElementById('patient-menu-close');
    const mobileDrawer = document.getElementById('patient-mobile-drawer');
    if (openMenu && mobileDrawer) openMenu.addEventListener('click', () => mobileDrawer.toggleAttribute('hidden'));
    if (closeMenu && mobileDrawer) closeMenu.addEventListener('click', () => mobileDrawer.setAttribute('hidden', ''));

    const confirmBtn = document.getElementById('confirm-cancel-btn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            if (apptToDelete) apptToDelete.remove();
            apptToDelete = null;
            document.getElementById('cancel-confirm-modal').close();
        });
    }

    const bookingForm = document.getElementById('patient-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const svc = document.getElementById('book-service').value;
            const doc = document.getElementById('book-doctor').value;
            const dt = document.getElementById('book-date').value;
            const notes = document.getElementById('book-notes').value.trim() || 'General consultation';
            const row = document.createElement('tr');
            row.className = 'even:bg-ice-blue/40 hover:bg-ice-blue transition-colors duration-state-change';
            row.innerHTML = `<td class="px-4 py-3.5 font-body text-body-md text-deep-navy font-medium">${svc}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant">${doc}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant tabular-nums">${dt}</td><td class="px-4 py-3.5 font-body text-body-md text-on-surface-variant">${notes}</td><td class="px-4 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-deep-navy font-label text-label-sm">Upcoming</span></td><td class="px-4 py-3.5 text-right"><button type="button" onclick="requestCancel(this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-on-primary font-label text-label-sm transition-colors duration-state-change"><i data-lucide="trash-2" class="w-3.5 h-3.5" aria-hidden="true"></i><span>Delete</span></button></td>`;
            document.getElementById('patient-appts-tbody').prepend(row);
            if (window.lucide) lucide.createIcons();
            bookingForm.reset();
        });
    }

    const searchInput = document.getElementById('patient-history-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            document.querySelectorAll('#patient-appts-tbody tr').forEach((tr) => {
                if (!q || tr.textContent.toLowerCase().includes(q)) tr.removeAttribute('hidden');
                else tr.setAttribute('hidden', '');
            });
        });
    }
});