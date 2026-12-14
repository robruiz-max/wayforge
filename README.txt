WAYFORGE FIELD APP - SETUP
==========================

This folder is a complete web app. It needs to live on a website once, so your
phone can install it. After that it runs offline from your phone.

1. PUT IT ONLINE (once, about 10 minutes, free)
   a. Go to github.com and create a free account.
   b. Click "+" (top right) > New repository. Name it: wayforge
      Choose Public (needed for free hosting; your trip data never goes there,
      it stays on your phone). Tick "Add a README file". Create repository.
   c. In the repository click "Add file" > "Upload files".
      Unzip this folder on your computer, then drag all the files inside it
      into the upload box. Click "Commit changes".
   d. Go to Settings > Pages. Under "Branch" choose "main" and "/ (root)", Save.
   e. Wait 1-2 minutes. Your app is at:  https://YOUR-USERNAME.github.io/wayforge/

2. INSTALL ON YOUR PHONE
   iPhone:  open the link in Safari > Share button > "Add to Home Screen".
   Android: open the link in Chrome > three-dot menu > "Install app".
   Always open it from the home-screen icon. On iPhone this also stops the
   phone clearing your saved maps.

3. DOWNLOAD MAPS BEFORE EACH TRIP (at home, on Wi-Fi)
   Map tab > move and zoom to your trip area > "Download area for offline" >
   pick map type and detail level > Start download. Repeat for each area.
   Level 15-16 shows tracks clearly. Big areas: download in several pieces.
   Then turn on flight mode and check the area still shows.

   Map types:
   - Topo all Australia (GA): Geoscience Australia national map. Streets,
     tracks, contours. Can be downloaded for offline.
   - Topo NSW detailed: NSW government topo with 4WD tracks, contours,
     property boundaries. Can be downloaded. Blank outside NSW.
   - Satellite NSW: can be downloaded. Blank outside NSW.
   - OpenStreetMap / OpenTopoMap: their rules don't allow bulk downloads, so
     only the parts you have already looked at are kept for offline.

4. MOVE YOUR ENTRIES FROM THE OLD CLAUDE VERSION
   Old app: Me > Save backup.  New app: Me > Restore backup > pick that file.

5. UPDATING
   Upload the new files over the old ones in GitHub. The app updates the next
   time you open it with reception.

LIMITS TO KNOW
- GPS track recording only runs while the app is open on screen. Phones pause
  web apps in the background.
- This is a field aid, not a rescue service. Carry paper maps, a compass and a PLB.

Map data: Geoscience Australia and NSW Spatial Services (CC BY 4.0),
OpenStreetMap contributors (ODbL), OpenTopoMap (CC BY-SA), Natural Earth.
Map engine: Leaflet (BSD-2).
