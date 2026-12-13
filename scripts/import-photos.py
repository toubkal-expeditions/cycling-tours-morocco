"""Install local tour photos in the 50-page Cycling Tours Morocco theme."""
from pathlib import Path
import re, shutil, json, tempfile, sys, subprocess
home=Path.home()
src=home/'cycling-tours-morocco/images'
root=Path(__file__).resolve().parent.parent
dist=root/'public/images'
images={
'':'atlas-mountains-cycling-morocco.jpg',
'cycling-trips':'cycling-tours-morocco.jpg',
'cycling-trips/mtb':'mountain-biking-morocco.jpg',
'cycling-trips/e-mtb':'group-emtb-tour-morocco.jpg',
'cycling-trips/gravel':'gravel-cycling-tour-morocco.jpg',
'cycling-trips/road-cycling':'road-cycling-tour-morocco.jpg',
'destinations':'morocco-cycling-tours.jpg',
'tailor-made':'adventure-cycling-morocco.jpg',
'about-us':'mtb-cycling-holiday-morocco.jpg',
'plan-your-trip':'cycling-holiday-morocco.jpg',
'journal':'biking-tour-morocco.jpg',
'journal/four-days-on-the-atlantic':'atlantic-coast-cycling-tour.jpg',
'journal/a-day-above-imlil':'imlil biek tour.webp',
'journal/choosing-between-gravel-and-mtb':'gravel-bike-trail-toubkal.jpg'}
for folder,rows in [('destinations','''atlas-mountains mountain-biking-atlas-mountains.jpg
imlil imlil.webp
toubkal toubkal-ebike-tour.jpg
agafay desert cycling.jpg
marrakech cycling-tour-from-marrakech.jpg
essaouira atlantic-coast-cycling-tour.jpg
atlantic-coast atlantic-coast-cycling-tour.jpg
anti-atlas anti-atlas-mountains-cycling.jpg
desert Sahara-tours.webp''')]:
 for line in rows.splitlines():
  category,file=line.split(' ',1)
  images[folder+'/'+category]=file
images['team']='berbre-villages-cycling-morocco.jpg'
images['banner']='freeride-biking-morocco.jpg'
images['activities']='imlil.webp'
import os
os.chdir(root)
extra=['imlil biek tour.webp','kik-plateau.jpg','e-bike-tour-south-morocco.jpg','atlas-enduro-adventure-morocco.jpg','enduro-biking-morocco.jpg','berbre-villages-cycling-morocco.jpg','anti-atlas-mtb-tour.jpg','toubkal-ebike-tour.jpg','mtb-tour-atlas-mountains-morocco.jpg','atlas-mountains-ebike-tour.jpg','atlantic-coast-cycling-tour.jpg','atlas singletrack.webp','mtb-tour-morocco.jpg','gravel-cycling-atlas-mountains.jpg','mountain-biking-atlas-mountains.jpg','enduro-mountain-biking-morocco.jpg','mtb-tour-anti-atlas-mountains.jpg','atlas-desert-mountain-biking-morocco.jpg','saghro-bike-adventure.JPG','atlas-to-sahara-mtb-tour-morocco.jpg']
if not shutil.which('node'):sys.exit('Node.js required for photo import. The included website already works without importing.')
extra+=['road-cycling-tour-morocco.jpg','road-bike-morocco.jpg','morocco-road-cycling.webp','atlas-marrakech-cycling-tour.jpg','atlantic-coast-cycling-tour.jpg','road-cycling-tour-morocco.jpg']
routes=['imlil-and-tizi-ntamatert-1-day', 'kik-plateau-to-ouirgane-1-day', 'agafay-and-lake-lalla-takerkoust-by-e-bike-1-day', 'tizi-nmzik-and-azzaden-enduro-1-day', 'oukaimeden-to-ourika-1-day', 'asni-family-valley-ride-1-day', 'tafraoute-painted-rocks-1-day', 'toubkal-e-mtb-from-marrakech-1-day', 'toubkal-trails-via-imlil-and-azzaden-3-day', 'atlas-e-bike-journey-4-day', 'essaouira-argan-forest-and-atlantic-coast-4-day', 'high-atlas-singletrack-5-day', 'middle-atlas-cedar-forests-5-day', 'tizi-ntest-gravel-crossing-5-day', 'ait-bouguemez-happy-valley-6-day', 'atlas-enduro-week-7-day', 'anti-atlas-from-tafraoute-to-ait-mansour-7-day', 'grand-atlas-traverse-to-ait-ben-haddou-8-day', 'jebel-saghro-and-dades-gorge-8-day', 'atlas-to-sahara-expedition-10-day', 'tizi-ntest-road-climb-1-day', 'dades-gorge-road-ride-1-day', 'around-toubkal-by-road-bike-6-day', 'marrakech-and-atlas-road-cycling-3-day', 'casablanca-to-safi-by-road-bike-4-day', 'imperial-cities-road-cycling-4-day']
for title,file in zip(routes,extra):images['cycling-trips/trip/'+title.lower().replace(' ','-')]=file
out=dist/'tour-photos'
out.mkdir(exist_ok=True)
lookup={}
for key,name in images.items():
 old=home/'cycling-tours-morocco-pages/dist/tour-photos'/name.replace(' ','-')
 previous=home/'cycling-morocco-arch/dist/tour-photos'/name.replace(' ','-').lower()
 origin=previous if previous.is_file() else old if old.is_file() else src/name
 if not origin.is_file():continue
 target=out/name.replace(' ','-').lower()
 if not target.exists():
  if sys.platform=='darwin' and origin!=old and target.suffix=='.jpg':
   subprocess.run(['/usr/bin/sips','-Z','2000',str(origin),'--out',str(target)],stdout=subprocess.DEVNULL)
  if not target.is_file() or not target.stat().st_size:shutil.copyfile(origin,target)
 lookup[('/'+key+'/' if key else '/') if key not in ['banner','team'] else key]='/images/tour-photos/'+target.name
if lookup:
 (root/'src/data/photos.json').write_text(json.dumps(lookup,indent=2))
 print('Local photo placements:',len(lookup))
else: print('Using bundled images.')
