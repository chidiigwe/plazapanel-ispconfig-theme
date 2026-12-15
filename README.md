# PlazaPanel theme for ISPConfig

Repository: `plazapanel-ispconfig-theme` · Version: 2.3.6 (`v2.3.6`)

PlazaPanel is an independent theme and plugin product. ISPConfig itself
is not sold, bundled or endorsed here; a working ISPConfig installation
is a separate prerequisite. This theme is not endorsed by the ISPConfig
project.

A modern, calm theme for ISPConfig 3: the Harbour teal colours, a
grouped dashboard, an icon sidebar that collapses to a rail, and a
cleaner login page. It is only a theme. It adds no pages, no database
tables, no background jobs, and it makes no calls home. There is no
update checker and no tracking.

Administrators see a small Donate button linking to
https://plazapanel.com/donate/ . Clients and resellers do not see it.
Nothing is loaded from that site; the button is a plain link.

This free theme does not include the paid PlazaPanel modules (such as
the file manager, custom colours or company logo). Those are separate
and are not in this repository.

## What it was tested on

The combined PlazaPanel 2.3.6 release candidate, from which this theme
was exported, was tested in isolated cells on Ubuntu 24.04 and 26.04,
Apache, MariaDB, ISPConfig 3.3.3p3, single management server. This
standalone free export also passed isolated install tests on 13 and
15 December 2026: administrator and client logins and dashboards, the
Donate script for the administrator only, referenced theme assets, and
clean uninstall. The honest caveat is that the test cell was a
disposable clone of an earlier ISPConfig 3.3.3p3 test cell, with the
paid theme and services removed first, not a fresh ISPConfig
installation. Testing was at HTTP form, session and asset level, not a
browser visual test of every page. Debian, nginx, multi-server and
other ISPConfig versions are untested.

## Install

Back up first, then copy the theme in and choose it in the panel:

    sudo cp -a /usr/local/ispconfig/interface/web/themes /root/themes-backup
    sudo cp -a plazapanel /usr/local/ispconfig/interface/web/themes/
    sudo chown -R ispconfig:ispconfig /usr/local/ispconfig/interface/web/themes/plazapanel

Then in ISPConfig go to Tools > User Settings and select the
`plazapanel` theme (an administrator can also set the default theme
under System > Interface Config). Ownership may differ on some
installs; match the owner of the neighbouring `default` theme folder
if `ispconfig:ispconfig` is not right on your server.

An ISPConfig upgrade may leave the folder in place but can change what
the panel expects from a theme, so check the panel after upgrading and
switch back to `default` if anything looks wrong.

## Uninstall

Switch every user (and the default) back to the `default` theme first,
then remove the folder:

    sudo rm -rf /usr/local/ispconfig/interface/web/themes/plazapanel

That is all. The theme stored nothing anywhere else, apart from small
display preferences (such as collapsed sections) in your own browser.

## Support

Best-effort community support for the theme on the tested setup above.
It does not cover ISPConfig itself, your server, or other panels.
Please include your ISPConfig version, operating system and a
screenshot when reporting a problem. Never post passwords or keys.

## Licence

See LICENSE and NOTICES.md. ISPConfig-derived files keep ISPConfig's
exact BSD 3-Clause terms, including the no-endorsement condition;
bundled libraries keep their own licences. Paid PlazaPanel plugins are
separate products and are not included in this theme.
