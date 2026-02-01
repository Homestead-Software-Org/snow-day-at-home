/* Snow Day at Home - base interactions
   Keep simple; accessibility details for modal in issue #5.
*/

(function () {
  "use strict";

  function setActiveNav() {
    var page = document.body && document.body.dataset && document.body.dataset.page;
    if (!page) return;

    var links = document.querySelectorAll('[data-nav]');
    links.forEach(function (a) {
      var key = a.getAttribute('data-nav');
      var isActive = key === page;
      if (isActive) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      } else {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      }
    });
  }

  // Modal hooks: expected markup
  // <section class="modal" id="modal" hidden>
  //   <div class="modal-backdrop" data-modal-backdrop>
  //     <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  //       ...
  //       <button data-modal-close>Close</button>
  //     </div>
  //   </div>
  // </section>

  function openModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;

    // Hooks for future focus management (issue #5)
    el.dataset.open = 'true';
    document.documentElement.classList.add('modal-open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.dataset.open = 'false';
    document.documentElement.classList.remove('modal-open');
  }

  function wireModals() {
    document.addEventListener('click', function (e) {
      var openBtn = e.target.closest && e.target.closest('[data-modal-open]');
      if (openBtn) {
        var target = openBtn.getAttribute('data-modal-open');
        openModal(target);
        return;
      }

      var closeBtn = e.target.closest && e.target.closest('[data-modal-close]');
      if (closeBtn) {
        var modal = closeBtn.closest('.modal');
        if (modal && modal.id) closeModal(modal.id);
        return;
      }

      var backdrop = e.target.matches && e.target.matches('[data-modal-backdrop]');
      if (backdrop) {
        var modal2 = e.target.closest('.modal');
        if (modal2 && modal2.id) closeModal(modal2.id);
      }
    });

    // Escape to close (fine-tune later in issue #5)
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openModalEl = document.querySelector('.modal[data-open="true"]');
      if (openModalEl && openModalEl.id) closeModal(openModalEl.id);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setActiveNav();
    wireModals();
  });
})();
