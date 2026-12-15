/* PlazaPanel Donate buttons.
 * This script is included by main.tpl.htm only inside ISPConfig's
 * is_admin template condition, so clients and resellers never receive
 * it. If that variable is absent the buttons simply do not appear.
 * No tracking and no network call: plain links, opened only by a click.
 * ISPConfig's own donation notice is untouched.
 */
(function () {
  'use strict';

  function donateLink(cls) {
    var a = document.createElement('a');
    a.className = cls;
    a.href = 'https://plazapanel.com/donate/';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.title = 'Donate — support PlazaPanel development';
    a.setAttribute('aria-label', 'Donate — support PlazaPanel development');
    var icon = document.createElement('span');
    icon.className = 'fa fa-heart-o pp-donate-icon';
    icon.setAttribute('aria-hidden', 'true');
    a.appendChild(icon);
    var label = document.createElement('span');
    label.className = 'pp-donate-label';
    label.textContent = 'Donate';
    a.appendChild(label);
    return a;
  }

  function addButtons() {
    document.body.classList.add('pp-donate-shown');
    /* Top bar: before the account link, so search keeps its place
       and the button never pushes logout off the bar. */
    var actions = document.querySelector('.pp-header-actions');
    if (actions && !actions.querySelector('.pp-donate-top')) {
      var account = actions.querySelector('.pp-header-account');
      actions.insertBefore(donateLink('pp-donate-btn pp-donate-top'), account || null);
    }
    /* Sidebar: its own row outside #sidebar, whose contents ISPConfig
       replaces on every navigation, so the button persists. Above
       the sub-navigation on desktop; below the main menu in the
       mobile drawer. */
    var sidebar = document.getElementById('pp-sidebar');
    if (sidebar && !sidebar.querySelector('.pp-donate-sidebar')) {
      var wrap = document.createElement('div');
      wrap.className = 'pp-donate-sidebar-wrap';
      wrap.appendChild(donateLink('pp-donate-btn pp-donate-sidebar'));
      var sub = document.getElementById('sidebar');
      sidebar.insertBefore(wrap, sub || null);
    }
    /* The top-bar button changes the room the main nav has, so the
       overflow menu is measured again. */
    window.dispatchEvent(new Event('resize'));
  }


  addButtons();
})();
