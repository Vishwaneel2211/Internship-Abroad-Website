/* Flying Interns card for InternAbroads
   Use:  <script src="/flying-interns-card.js" defer></script>
         <flying-interns-card destinations-href="/destinations" departments-href="/departments"></flying-interns-card>
   Optional attribute: start="UAE" picks the first destination shown.
   Styles live in a shadow root, so the site's CSS and this card cannot affect each other. */
(()=>{
if(typeof window==='undefined'||customElements.get('flying-interns-card'))return;

// EDIT HERE: country, city, airport, latitude, longitude, distance in km, flight time, time zone
// UAE and Malaysia match the original site. The other flight times are estimates to confirm
// (Miami, Berlin, Lisbon, Dublin, Dammam and Auckland have no nonstop flight from Mumbai: their times are estimated flying time).
//
// WINDOW VIDEOS: each route also has
//   videoUrl         loops in the centre window
//   landingVideoUrl  loops after landing or "Skip to landing" ('' or a missing file = keeps videoUrl)
//   posterUrl        the landmark: side windows, the landing, and the picture that stays
//   airportUrl       shown for a moment after touchdown ('' or a missing file = straight to the landmark)
//   posterCredit, airportCredit   see PHOTO CREDITS below
// Upload files with these names, or change the paths. A route with no files keeps its drawn city.
// Best video: MP4 (H.264), no sound track, 5-15 s, 540x756 (5:7 portrait), 24-30 fps, under about 1.5 MB, "fast start" on.
// Best poster: JPG or WebP, 540x756, under 80 KB, ideally the first frame of the video.
// MUMBAI OPENING: every flight starts with these pictures, then the plane, then the destination.
// Add, remove or reorder them freely (540x756 JPG is ideal). A missing picture is skipped.
// PHOTO CREDITS: by(photographer, page, licence, title) makes the small line shown with a photo.
// Those photos' licences require it: only remove a credit together with its photo.
const by=(who,page,lic,title)=>`Photo: <a href="${page}" title="${title} (cropped, colour adjusted)" target="_blank" rel="noopener">${who}</a>, <a href="https://creativecommons.org/licenses/by/${lic}/" target="_blank" rel="noopener license">CC BY ${lic}</a>`;
const WIKI='https://commons.wikimedia.org/wiki/File:',FLICKR='https://www.flickr.com/photos/';
const MUMBAI=[
{src:'/images/bom-1.jpg'}, // Gateway of India at sunset
{src:'/images/bom-2.jpg',credit:by('Sailko',WIKI+'Mumbai,_aeroporto,_terminal_2,_zona_del_check-in,_01.jpg','3.0','Mumbai, aeroporto, terminal 2, zona del check-in, 01')}]; // Mumbai Airport, Terminal 2
const MUMBAI_SECONDS=2.4; // seconds per picture
const DESTINATIONS=[
['Canada','Toronto','YYZ',43.7,-79.6,12500,'15h 30m','America/Toronto',
 {videoUrl:'/videos/yyz-skyline.mp4',landingVideoUrl:'/videos/yyz-landing.mp4',posterUrl:'/images/yyz-poster.jpg',airportUrl:'/images/yyz-airport.jpg',
  airportCredit:by('AcidBomber at English Wikipedia',WIKI+'Pearson_International.JPG','3.0','Pearson International'),
  posterCredit:by('MSVG',FLICKR+'13907834@N00/4940352380','2.0','Toronto')}],
['UAE','Dubai','DXB',25.3,55.4,1930,'2h 50m','Asia/Dubai',
 {videoUrl:'/videos/dxb-skyline.mp4',landingVideoUrl:'/videos/dxb-landing.mp4',posterUrl:'/images/dxb-poster.jpg',airportUrl:''}], // lands straight on the Burj Khalifa
['Sharjah','Sharjah','SHJ',25.3,55.5,1910,'2h 50m','Asia/Dubai',
 {videoUrl:'/videos/shj-skyline.mp4',landingVideoUrl:'/videos/shj-landing.mp4',posterUrl:'/images/shj-poster.jpg',airportUrl:''}], // no airport photo yet
['Ajman','Ajman','SHJ',25.4,55.5,1910,'2h 50m','Asia/Dubai', // Ajman has no passenger airport: flights use Sharjah (SHJ)
 {videoUrl:'/videos/ajm-skyline.mp4',landingVideoUrl:'/videos/ajm-landing.mp4',posterUrl:'/images/ajm-poster.jpg',airportUrl:''}], // no airport photo yet
['Abu Dhabi','Abu Dhabi','AUH',24.4,54.7,1970,'3h 05m','Asia/Dubai',
 {videoUrl:'/videos/auh-skyline.mp4',landingVideoUrl:'/videos/auh-landing.mp4',posterUrl:'/images/auh-poster.jpg',airportUrl:''}], // no airport photo yet
['USA','Miami','MIA',25.8,-80.3,14250,'17h 50m','America/New_York',
 {videoUrl:'/videos/mia-skyline.mp4',landingVideoUrl:'/videos/mia-landing.mp4',posterUrl:'/images/mia-poster.jpg',airportUrl:'/images/mia-airport.jpg',
  airportCredit:by('Jeff Kern',FLICKR+'35602564@N00/33735164821','2.0','Miami International Airport Terminal D at sunset')}],
['New York','New York','JFK',40.6,-73.8,12530,'15h 35m','America/New_York',
 {videoUrl:'/videos/jfk-skyline.mp4',landingVideoUrl:'/videos/jfk-landing.mp4',posterUrl:'/images/jfk-poster.jpg',airportUrl:''}], // no airport photo yet
['Germany','Berlin','BER',52.4,13.5,6300,'8h 35m','Europe/Berlin',
 {videoUrl:'/videos/ber-skyline.mp4',landingVideoUrl:'/videos/ber-landing.mp4',posterUrl:'/images/ber-poster.jpg',airportUrl:'/images/ber-airport.jpg'}],
['France','Paris','CDG',49,2.5,6990,'9h 25m','Europe/Paris',
 {videoUrl:'/videos/cdg-skyline.mp4',landingVideoUrl:'/videos/cdg-landing.mp4',posterUrl:'/images/cdg-poster.jpg',airportUrl:''}], // no airport photo yet
['UK','London','LHR',51.5,-0.5,7210,'9h 45m','Europe/London',
 {videoUrl:'/videos/lhr-skyline.mp4',landingVideoUrl:'/videos/lhr-landing.mp4',posterUrl:'/images/lhr-poster.jpg',airportUrl:''}], // no airport photo yet
['Switzerland','Zurich','ZRH',47.5,8.6,6540,'8h 50m','Europe/Zurich',
 {videoUrl:'/videos/zrh-skyline.mp4',landingVideoUrl:'/videos/zrh-landing.mp4',posterUrl:'/images/zrh-poster.jpg',airportUrl:''}], // no airport photo yet
['Italy','Rome','FCO',41.8,12.2,6190,'8h 25m','Europe/Rome',
 {videoUrl:'/videos/fco-skyline.mp4',landingVideoUrl:'/videos/fco-landing.mp4',posterUrl:'/images/fco-poster.jpg',airportUrl:''}], // no airport photo yet
['Portugal','Lisbon','LIS',38.8,-9.1,8020,'10h 45m','Europe/Lisbon',
 {videoUrl:'/videos/lis-skyline.mp4',landingVideoUrl:'/videos/lis-landing.mp4',posterUrl:'/images/lis-poster.jpg',airportUrl:''}], // no airport photo yet
['Ireland','Dublin','DUB',53.4,-6.2,7600,'10h 15m','Europe/Dublin',
 {videoUrl:'/videos/dub-skyline.mp4',landingVideoUrl:'/videos/dub-landing.mp4',posterUrl:'/images/dub-poster.jpg',airportUrl:''}], // no airport photo yet
['Greece','Athens','ATH',37.9,23.9,5150,'7h 35m','Europe/Athens',
 {videoUrl:'/videos/ath-skyline.mp4',landingVideoUrl:'/videos/ath-landing.mp4',posterUrl:'/images/ath-poster.jpg',airportUrl:'/images/ath-airport.jpg',
  airportCredit:by('Netuser',FLICKR+'7989328@N02/6578031851','2.0','Athens International Airport')}],
['Turkey','Istanbul','IST',41.3,28.8,4850,'7h 00m','Europe/Istanbul',
 {videoUrl:'/videos/ist-skyline.mp4',landingVideoUrl:'/videos/ist-landing.mp4',posterUrl:'/images/ist-poster.jpg',airportUrl:'/images/ist-airport.jpg',
  airportCredit:by('Sharon Hahn Darlin',WIKI+'Istanbul_Airport_(IST)_Turkey,_interior,_2_February_2022_.jpg','2.0','Istanbul Airport (IST) Turkey, interior, 2 February 2022')}],
['Malaysia','Kuala Lumpur','KUL',2.8,101.7,3600,'4h 55m','Asia/Kuala_Lumpur',
 {videoUrl:'/videos/kul-skyline.mp4',landingVideoUrl:'/videos/kul-landing.mp4',posterUrl:'/images/kul-poster.jpg',airportUrl:'/images/kul-airport.jpg',
  posterCredit:by('Leshaines123',FLICKR+'46018453@N06/23652156079','2.0','Petronas Towers Kuala Lumpur')}],
['Singapore','Singapore','SIN',1.4,104,3900,'5h 25m','Asia/Singapore',
 {videoUrl:'/videos/sin-skyline.mp4',landingVideoUrl:'/videos/sin-landing.mp4',posterUrl:'/images/sin-poster.jpg',airportUrl:'/images/sin-airport.jpg',
  airportCredit:by('George Tan',WIKI+'Singapore_Changi_Airport_with_Jewel_in_the_background.jpg','2.0','Singapore Changi Airport with Jewel in the background')}],
['Saudi Arabia','Dammam','DMM',26.5,49.8,2500,'3h 25m','Asia/Riyadh',
 {videoUrl:'/videos/dmm-skyline.mp4',landingVideoUrl:'/videos/dmm-landing.mp4',posterUrl:'/images/dmm-poster.jpg',airportUrl:'/images/dmm-airport.jpg',
  airportCredit:by('Francisco Anzola',WIKI+'Empty_DMM_airport_terminal_(31214713321).jpg','2.0','Empty DMM airport terminal'),
  posterCredit:by('Ali Lajami',WIKI+'King_Abdulaziz_Center_for_World_Culture_(Ithra)_(cropped).png','2.0','King Abdulaziz Center for World Culture (Ithra)')}],
['Qatar','Doha','DOH',25.3,51.6,2300,'3h 35m','Asia/Qatar',
 {videoUrl:'/videos/doh-skyline.mp4',landingVideoUrl:'/videos/doh-landing.mp4',posterUrl:'/images/doh-poster.jpg',airportUrl:'/images/doh-airport.jpg'}],
['Oman','Muscat','MCT',23.6,58.3,1590,'2h 35m','Asia/Muscat',
 {videoUrl:'/videos/mct-skyline.mp4',landingVideoUrl:'/videos/mct-landing.mp4',posterUrl:'/images/mct-poster.jpg',airportUrl:''}], // no airport photo yet
['Kuwait','Kuwait City','KWI',29.2,48,2760,'4h 00m','Asia/Kuwait',
 {videoUrl:'/videos/kwi-skyline.mp4',landingVideoUrl:'/videos/kwi-landing.mp4',posterUrl:'/images/kwi-poster.jpg',airportUrl:''}], // no airport photo yet
['Australia','Sydney','SYD',-33.9,151.2,10160,'12h 15m','Australia/Sydney',
 {videoUrl:'/videos/syd-skyline.mp4',landingVideoUrl:'/videos/syd-landing.mp4',posterUrl:'/images/syd-poster.jpg',airportUrl:''}], // no airport photo yet
['New Zealand','Auckland','AKL',-37,174.8,12300,'14h 45m','Pacific/Auckland',
 {videoUrl:'/videos/akl-skyline.mp4',landingVideoUrl:'/videos/akl-landing.mp4',posterUrl:'/images/akl-poster.jpg',airportUrl:''}]]; // no airport photo yet

const FLAGS={
YYZ:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWNhIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE1MC4yIDBoMzM5Ljd2NDgwSDE1MC4yeiIvPgogIDxwYXRoIGZpbGw9IiNkNTJiMWUiIGQ9Ik0wIDBoMTUwLjJ2NDgwSDB6bTQ4OS45IDBINjQwdjQ4MEg0ODkuOXpNMzI2LjIgMzc0bC0zLTU5LjdhNi42IDYuNiAwIDAgMSA3LjYtNi44bDU5LjUgMTAuNC04LTIyLjFhNSA1IDAgMCAxIDEuMy01bDY1LjItNTIuOC0xNC44LTdhNC41IDQuNSAwIDAgMS0yLjQtNS41bDEzLTM5LjYtMzcuNiA4YTQuNSA0LjUgMCAwIDEtNS0yLjZsLTcuMy0xNy4xLTI5LjMgMzEuNGE0LjUgNC41IDAgMCAxLTcuNy00bDE0LjEtNzIuOC0yMi42IDEzLjFhNC41IDQuNSAwIDAgMS02LjMtMS45TDMyMCA5NWwtMjMgNDUuMWE0LjUgNC41IDAgMCAxLTYuMyAybC0yMi42LTEzLjIgMTQuMSA3Mi45YTQuNSA0LjUgMCAwIDEtNy43IDMuOWwtMjkuMy0zMS40LTcuMiAxN2E0LjUgNC41IDAgMCAxLTUgMi43bC0zNy42LTggMTIuOSAzOS42YTQuNSA0LjUgMCAwIDEtMi40IDUuNWwtMTQuNyA2LjkgNjUuMiA1Mi43YTUgNSAwIDAgMSAxLjQgNWwtOCAyMi4yIDU5LjQtMTAuNGE2LjYgNi42IDAgMCAxIDcuNyA2LjhsLTMuMSA1OS43eiIvPgo8L3N2Zz4K",
MIA:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXVzIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2JkM2Q0NCIgZD0iTTAgMGg2NDB2NDgwSDAiLz4KICA8cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMzciIGQ9Ik0wIDU1LjNoNjQwTTAgMTI5aDY0ME0wIDIwM2g2NDBNMCAyNzdoNjQwTTAgMzUxaDY0ME0wIDQyNWg2NDAiLz4KICA8cGF0aCBmaWxsPSIjMTkyZjVkIiBkPSJNMCAwaDM2NC44djI1OC41SDAiLz4KICA8bWFya2VyIGlkPSJ1cy1hIiBtYXJrZXJIZWlnaHQ9IjMwIiBtYXJrZXJXaWR0aD0iMzAiPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE0IDAgOSAyN0wwIDEwaDI4TDUgMjd6Ii8+CiAgPC9tYXJrZXI+CiAgPHBhdGggZmlsbD0ibm9uZSIgbWFya2VyLW1pZD0idXJsKCN1cy1hKSIgZD0ibTAgMCAxNiAxMWg2MSA2MSA2MSA2MSA2MEw0NyAzN2g2MSA2MSA2MCA2MUwxNiA2M2g2MSA2MSA2MSA2MSA2MEw0NyA4OWg2MSA2MSA2MCA2MUwxNiAxMTVoNjEgNjEgNjEgNjEgNjBMNDcgMTQxaDYxIDYxIDYwIDYxTDE2IDE2Nmg2MSA2MSA2MSA2MSA2MEw0NyAxOTJoNjEgNjEgNjAgNjFMMTYgMjE4aDYxIDYxIDYxIDYxIDYweiIvPgo8L3N2Zz4K",
BER:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWRlIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2ZmY2UwMCIgZD0iTTAgMzIwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMCAwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjZGQwMDAwIiBkPSJNMCAxNjBoNjQwdjE2MEgweiIvPgo8L3N2Zz4K",
ATH:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWdyIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iIzBkNWVhZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAwaDY0MHY1My4zSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCA1My4zaDY0MHY1My40SDB6Ii8+CiAgPHBhdGggZmlsbD0iIzBkNWVhZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAxMDYuN2g2NDBWMTYwSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAxNjBoNjQwdjUzLjNIMHoiLz4KICA8cGF0aCBmaWxsPSIjMGQ1ZWFmIiBkPSJNMCAwaDI2Ni43djI2Ni43SDB6Ii8+CiAgPHBhdGggZmlsbD0iIzBkNWVhZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAyMTMuM2g2NDB2NTMuNEgweiIvPgogIDxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMjY2LjdoNjQwVjMyMEgweiIvPgogIDxwYXRoIGZpbGw9IiMwZDVlYWYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMzIwaDY0MHY1My4zSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAzNzMuM2g2NDB2NTMuNEgweiIvPgogIDxnIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIxLjMiPgogICAgPHBhdGggZD0iTTEwNi43IDBIMTYwdjI2Ni43aC01My4zeiIvPgogICAgPHBhdGggZD0iTTAgMTA2LjdoMjY2LjdWMTYwSDB6Ii8+CiAgPC9nPgogIDxwYXRoIGZpbGw9IiMwZDVlYWYiIGQ9Ik0wIDQyNi43aDY0MFY0ODBIMHoiLz4KPC9zdmc+Cg==",
IST:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXRyIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2UzMGExNyIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+CiAgPGNpcmNsZSBjeD0iMjU2IiBjeT0iMjQwIiByPSIxMjAiIGZpbGw9IiNmZmYiLz4KICA8Y2lyY2xlIGN4PSIyODYiIGN5PSIyNDAiIHI9Ijk2IiBmaWxsPSIjZTMwYTE3Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTM1MCAyNDAgMTA4LjUtMzUuMy02NyA5Mi40VjE4Mi45bDY3IDkyLjR6Ii8+Cjwvc3ZnPgo=",
DXB:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWFlIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iIzAwODQzZCIgZD0iTTAgMGg2NDB2MTYwSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTYwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMCAzMjBoNjQwdjE2MEgweiIvPgogIDxwYXRoIGZpbGw9IiNjODEwMmUiIGQ9Ik0wIDBoMjIwdjQ4MEgweiIvPgo8L3N2Zz4K",
KUL:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLW15IiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGcgY2xpcC1wYXRoPSJ1cmwoI215LWEpIj4KICAgIDxwYXRoIGZpbGw9IiNjMDAiIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPgogICAgPHBhdGggZmlsbD0iI2MwMCIgZD0iTTAgMGg2NDB2MzQuM0gweiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMzQuM2g2NDB2MzQuM0gweiIvPgogICAgPHBhdGggZmlsbD0iI2MwMCIgZD0iTTAgNjguNmg2NDB2MzQuM0gweiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTAyLjloNjQwVjEzN0gweiIvPgogICAgPHBhdGggZmlsbD0iI2MwMCIgZD0iTTAgMTM3LjFoNjQwdjM0LjNIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE3MS40aDY0MHYzNC4zSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjYzAwIiBkPSJNMCAyMDUuN2g2NDBWMjQwSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAyNDBoNjQwdjM0LjNIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNjMDAiIGQ9Ik0wIDI3NC4zaDY0MHYzNC4zSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAzMDguNmg2NDB2MzQuM0gweiIvPgogICAgPHBhdGggZmlsbD0iI2MwMCIgZD0iTTAgMzQyLjloNjQwVjM3N0gweiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMzc3LjFoNjQwdjM0LjNIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNjMDAiIGQ9Ik0wIDQxMS40aDY0MHYzNC4zSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCA0NDUuN2g2NDBWNDgwSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjMDA2IiBkPSJNMCAuNWgzMjB2Mjc0LjNIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNmYzAiIGQ9Im0yMDcuNSA3My44IDYgNDAuNyAyMy0zNC0xMi40IDM5LjIgMzUuNS0yMC44LTI4LjEgMzAgNDEtMy4yLTM4LjMgMTQuOCAzOC4zIDE0LjgtNDEtMy4yIDI4LjEgMzAtMzUuNS0yMC44IDEyLjMgMzkuMy0yMy0zNC4xLTYgNDAuNy01LjktNDAuNy0yMyAzNCAxMi40LTM5LjItMzUuNSAyMC44IDI4LTMwLTQxIDMuMiAzOC40LTE0LjgtMzguMy0xNC44IDQxIDMuMi0yOC4xLTMwIDM1LjUgMjAuOC0xMi40LTM5LjMgMjMgMzQuMXptLTMzLjMgMS43YTcxIDcxIDAgMCAwLTEwMCA2NSA3MSA3MSAwIDAgMCAxMDAgNjUgODAgODAgMCAwIDEtODMuMiA2LjIgODAgODAgMCAwIDEtNDMuNC03MS4yIDgwIDgwIDAgMCAxIDEyNi42LTY1Ii8+CiAgPC9nPgogIDxkZWZzPgogICAgPGNsaXBQYXRoIGlkPSJteS1hIj4KICAgICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+CiAgICA8L2NsaXBQYXRoPgogIDwvZGVmcz4KPC9zdmc+Cg==",
SIN:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXNnIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGRlZnM+CiAgICA8Y2xpcFBhdGggaWQ9InNnLWEiPgogICAgICA8cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz4KICAgIDwvY2xpcFBhdGg+CiAgPC9kZWZzPgogIDxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI3NnLWEpIj4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0tMjAgMGg3MjB2NDgwSC0yMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNlZDI5MzkiIGQ9Ik0tMjAgMGg3MjB2MjQwSC0yMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDYgNDAuMmE4NC40IDg0LjQgMCAwIDAgLjggMTY1LjIgODYgODYgMCAwIDEtMTA2LjYtNTkgODYgODYgMCAwIDEgNTktMTA2YzE2LTQuNiAzMC44LTQuNyA0Ni45LS4yeiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEzMyAxMTAgNC45IDE1LTEzLTkuMi0xMi44IDkuNCA0LjctMTUuMi0xMi44LTkuMyAxNS45LS4yIDUtMTUgNSAxNWgxNS44em0xNy41IDUyIDUgMTUuMS0xMy05LjItMTIuOSA5LjMgNC44LTE1LjEtMTIuOC05LjQgMTUuOS0uMSA0LjktMTUuMSA1IDE1aDE2em01OC41LS40IDQuOSAxNS4yLTEzLTkuMy0xMi44IDkuMyA0LjctMTUuMS0xMi44LTkuMyAxNS45LS4yIDUtMTUgNSAxNWgxNS44em0xNy40LTUxLjYgNC45IDE1LjEtMTMtOS4yLTEyLjggOS4zIDQuOC0xNS4xLTEyLjktOS40IDE2LS4xIDQuOC0xNS4xIDUgMTVoMTZ6bS00Ni4zLTM0LjMgNSAxNS4yLTEzLTkuMy0xMi45IDkuNCA0LjgtMTUuMi0xMi44LTkuNCAxNS44LS4xIDUtMTUuMSA1IDE1aDE2eiIvPgogIDwvZz4KPC9zdmc+Cg==",
DMM:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXNhIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGRlZnM+CiAgICA8Y2xpcFBhdGggaWQ9InNhLWEiPgogICAgICA8cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNLTg1LjMgMGg2ODIuNnY1MTJILTg1LjN6Ii8+CiAgICA8L2NsaXBQYXRoPgogIDwvZGVmcz4KICA8ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNzYS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODApc2NhbGUoLjkzNzUpIj4KICAgIDxwYXRoIGZpbGw9IiMxNjVkMzEiIGQ9Ik0tMTI4IDBoNzY4djUxMmgtNzY4eiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY1LjUgMTQ1LjFjLS44IDEyLTIgMzMgOC4zIDM1LjIgMTIuMyAxLjIgNS41LTIwLjggMTAtMjQuOC44LTIgMi4zLTIgMi40LjV2MTguN2MwIDYgNCA3LjggNyA5IDMuMi0uMiA1LjQgMCA2LjYgM2wxLjYgMzIuM3M3LjQgMi4yIDcuOC0xOC4xYy4zLTEyLTIuNC0yMS45LS44LTI0LjIgMC0yLjMgMy0yLjQgNS0xLjMgMy4yIDIuMiA0LjYgNSA5LjYgNCA3LjYtMi4yIDEyLjItNS45IDEyLjMtMTEuN2E0NyA0NyAwIDAgMC0zLjUtMTYuNmMuNC0xLTEuNC0zLjctMS00LjcgMS4zIDIuMiAzLjQgMiAzLjggMC0xLjMtNC4yLTMuMy04LjMtNi41LTEwLTIuNy0yLjQtNi43LTItOCAzLS44IDUuNyAyIDEyLjQgNi4xIDE4IC45IDIuMSAyLjEgNS43IDEuNiA4LjlxLTMuNCAxLjgtNi4zLTEuMnMtNi00LjUtNi01LjZjMS42LTEwLjIuMy0xMS40LS42LTE0LjMtLjYtMy45LTIuNS01LjItNC03LjgtMS41LTEuNi0zLjUtMS42LTQuNSAwLTIuNyA0LjYtMS40IDE0LjUuNSAxOSAxLjQgNC4xIDMuNSA2LjcgMi41IDYuNy0uOCAyLjMtMi41IDEuNy0zLjgtMWE2NyA2NyAwIDAgMS0yLjEtMTcuNGMtLjUtNC42LTEuMS0xNC40LTQuMi0xNy0xLjgtMi40LTQuNS0xLjItNS41IDFhODIgODIgMCAwIDAgLjMgMTMuNGMyIDcuNCAyLjcgMTQgMy43IDIxLjUuMyAxMC4xLTUuOCA0LjQtNS41LS43YTQ1IDQ1IDAgMCAwLS4zLTE5LjRjLTEtMi42LTIuMS0zLjItNC42LTIuOC0xLjkgMC02LjggNS4zLTguMiAxNC4zIDAgMC0xLjIgNC42LTEuNyA4LjctLjcgNC42LTMuNyA4LTUuOS0uNi0xLjgtNi4zLTMtMjEuNi02LTE4eiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTk5IDE5NC4yLTMyIDE1LjRjLjMtNy4zIDE1LjEtMjAuNCAyNS4zLTIwLjUgNi41LjEgNC45IDIuNSA2LjYgNS4xeiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkzLjMgMjA0LjJjLTE2LjggNDMuNSAzOS41IDQ5LjYgNDUuOCAxLjguNi0yIDMtMy45IDMuNC0uNy0xLjMgNDMuMy00My42IDQ2LjItNTAuOCAzMi42YTQyIDQyIDAgMCAxLTIuNS0xNC42Yy0xLTguNS01LjUtNS4yLTYuMiAzLjItLjcgNC43LS41IDYtLjUgMTAuNSAyLjIgMzQuMiA1Ni43IDE5LjUgNjUuNi04LjcgNC43LTE1LjYtLjgtMjcuMSAxLjctMjcuMSA1LjQgNS44IDEzIC44IDE0LjctMS4yLjctMSAyLjUtMS43IDMuNy0uNCA0LjIgMyAxMS42IDEuNiAxMy4yLTMuN3ExLjQtOCAxLjgtMTYuMmMtMy41IDEtNiAxLjctNi4zIDMuMmwtLjcgNC42Yy0uMyAxLjUtMy4yIDEuNS0zLjQtLjQtMS4zLTYtNi43LTYuNy0xMCAyLjUtMi4xIDEuOC02LjEgMi4yLTYuNS0uNS41LTYuMi0yLTctNy00LjFsLTQuOC0zNi4yYzIgMCA0IDEuNSA1LjktLjktMi02LjUtNi41LTE5LjctOS0yMC43LTEuMS0xLjQtMi4xLS41LTMuNy0uMS0yLjYuOC01IDMtNC4yIDcuNCAzIDE4LjggNSAzMy4xIDguMSA1MiAuNSAyLjEtMS4zIDUtMy43IDQuNy00LTIuNy01LTguMi0xMi04LTUgMC0xMC42IDUuNS0xMS4zIDEwLjctLjkgNC4yLTEuMiA4LjcgMCAxMi4zIDMuNSA0LjIgNy43IDMuOCAxMS40IDIuOSAzLTEuMyA1LjUtNC4zIDYuNi0zLjYuNy45LjEgMTAuOS0xNC4zIDE4LjUtOC43IDQtMTUuNyA0LjgtMTkuNC0yLjMtMi4zLTQuNS4yLTIxLjQtNS42LTE3LjUiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNjUgMTYwYzMuMy0xLjIgMTkuMy0xOS42IDE5LjMtMTkuNmwtMi40LTJxLTEuMy0xLjEgMC0yLjJjNC0yLjQgMi43LTcuNC43LTkuOGExMCAxMCAwIDAgMC04LjcuMWMtMi44IDIuNy0zLjQgNy0xLjIgOS42IDIuMSAxIDQuMiAzLjIgMi44IDQuNC02LjYgNy0yNC41IDE5LjEtMjIuNCAxOS41LjQuNiAxMS41LjYgMTEuOCAwem0tOTcgNjVjLTYgOS42LTYuNSAyMy45LTMuMiAyOC4yIDEuOCAyIDQuNyAyLjkgNi44IDIuMiAzLjgtMS42IDUuNS05LjMgNC42LTEycS0xLjgtMy0zLjYtLjdjLTIuNiA1LjQtMy43IDEuNy00LTEuM2E3MCA3MCAwIDAgMSAuOC0xNS4yYy43LTQuMiAwLTMtMS40LTEuMm0yNTcuMS0xNS4zYy01LjgtMTIuNi0xMy45LTI1LTE2LjQtMjkuN2E1NTggNTU4IDAgMCAwLTI0LjgtMzZjLTYuMi03LjQgMTAuMiAzLjEtMi0xMS43bC04LjktNy41Yy0yLTEuNC02LjgtNC03LjYuMi0uNCAzLjgtLjIgNS44LjQgOC45LjUgMiAzLjUgNS41IDUgNy41YTU2NSA1NjUgMCAwIDEgNTMuOCA4Ni41YzIuNi0xLjMgMi0xNi4xLjUtMTguMiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI5OS42IDI1MS41Yy0xLjIgMS4zIDIuOCA2LjggOCA2LjggOC42LTEgMTYuMi01LjggMjMuMi0xOC42YTMzIDMzIDAgMCAwIDUuMy0xNC4yIDMxNyAzMTcgMCAwIDAtNS44LTcyLjRjLS4zLTIgMC00LjQuMi01IC42LS43IDIuNSAwIDMuNS0xLjcgMS41LTEuNS00LTE0LTctMTguNy0xLTIuMi0xLjUtMy42LTMuMy4yYTI3IDI3IDAgMCAwLTMgMTMuNmM0LjEgMjguNSA1LjQgNTMuNCA4IDgxLjkuMyAyLjgtLjEgNi44LTIgOC40YTgwIDgwIDAgMCAxLTI3LjEgMTkuN20xMTYuNS0uMWMtNi4yIDMuNi02LjIgNy43LTEuMiA3LjggOC42LTEgMTguOC0xLjcgMjUuOC0xMi4zYTQxIDQxIDAgMCAwIDQuMi0xNiAzMDMgMzAzIDAgMCAwLTQuNy03MS40Yy0uMi0yLTEuMS02LjctLjgtNy4zLjYtMS40IDMuNC4xIDQuNC0xLjUgMS40LTEuNS03LjMtMTIuNy0xMC40LTE3LjUtMS0yLjItMS40LTMuNi0zLjMuMmEyMiAyMiAwIDAgMC0xLjggMTMuNmM0LjYgMzEgOCA1NC4yIDguNyA4MS42LS40IDIuNi0uNSA0LTEuNyA3LjMtMi43IDMuNC01LjcgNy44LTguNSA5LjktMi44IDItOC44IDQtMTAuNyA1LjYiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00MjAuNyAyMjMuN3EuMS0xMC45LS4xLTE5YTM0IDM0IDAgMCAwLTMtMTMuNWMtMS44LTQuMS0uNy03LjQtMS42LTExLjgtLjgtNC40LS42LTExLTEuOC0xNi4xLS40LTItMS40LTguNS0xLjEtOS4yLjUtMS40IDIuNCAwIDMuNC0xLjYgMS40LTEuNS01LTE4LTguMi0yMi43LTEuMS0yLjEtMy4zLTEuNC01LjggMi0yLjUgMi4zLTEuNiA3LjQtLjYgMTIuMyA2LjEgMzIuMyAxMC44IDYxLjYgOS44IDkyLjMtLjQgMi42IDktNy44IDktMTIuN20tNDUuNy00MGMtMy45LS4yLTEyLTcuNy0xNC40LTEyYTggOCAwIDAgMSAuNC02LjVjMS41LTEgMy43LTIgNS40LTEgMCAwIDEuNyAyLjQgMS40IDIuNyAyIDEgMyAuNSAzLjItLjQuMS0xLjUtLjYtMi40LS42LTQgLjktNC42IDYtNS4zIDgtMi40IDEuNCAxLjggMiA1LjUgMi4xIDggMCAxLjMtMi0uMi0zLjMgMC0xLjEuNC0xLjQgMS44LTEuNSAzLS4yIDMuMy0uNiA4LjYtLjcgMTIuNXptLTcxLjggNDhjMS05LjgtLjQtMjcuMy0uNS0zMy4xQTQ3NyA0NzcgMCAwIDAgMjk5IDE1NGMtMS4yLTguNCAzLjQuOSAyLjgtNC0xLjUtOC4zLTYuMS0xNC0xMS42LTIxLjUtMS43LTIuNS0xLjctMy00LjQuNi0zIDYuNy0uNCAxMS40LjQgMTYuNyAzLjkgMTcuMiA2LjIgMzMgNy4zIDQ4LjdhMzkzIDM5MyAwIDAgMSAuNCA0OWMzIC4xIDcuNi00LjcgOS4zLTExLjgiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00MzQgMjE2Yy02LjktMTEuNi0xNy4yLTI0LTIwLTI4LjdhNjU4IDY1OCAwIDAgMC0yOS4yLTM3LjhjLTguNS05IDQtMS41LTEuNi04LjUtNC43LTUuMS02LTYuOC0xMC4xLTkuOS0yLTEuMy0zLjItMy44LTQgLjVhODMgODMgMCAwIDAtLjIgMTEuMmMwIDEuNyAxLjggNSAzLjQgNyAyMC43IDI1LjUgNDMuNCA1MS41IDYxLjYgODQuMiAyLjYtMS4zIDEuNy0xNiAwLTE4eiIvPgogICAgPHBhdGggZmlsbD0iIzE2NWQzMSIgZD0iTTEyMi42IDE5NC43Yy0uNS45LTEuNiAyLTEuMiAzLjFxMSAxLjQgMi42IDEuM2MxLjEgMCAyLjcuMyAzLS4zcTEtMS4yLjYtMy4zYy0xLjItMy00LjQtMS44LTUtLjgiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNTQuMiAzNjIuNWM5LjIuNCAxNS4yLjUgMjMuMyAxLjRsOS42LTFjMTAuNi0xIDExIDE1LjEgMTEgMTUuMSAwIDkuNS0zLjcgMTAtOC40IDExLTIuNy40LTQtMS42LTUuNS0zLjZhMTQgMTQgMCAwIDEtNyAuNGwtMTEuNS0uNWMtNC0uMy02LjIuNS0xMC4zLjEtLjggMS4zLTIgMy4xLTQuNCAyLjYtMi0uMy00LjUtNi0zLjgtMTAuNSAxLjUtMy4yIDEtMi4xIDEtMy41LTM3LjYtMS03NS41LTIuNy0xMTIuMy0yLjItMjguOC4xLTU3LjIgMS4zLTg1LjcgMi41LTE1LjItLjItMjYuOC0yLjYtMzQuOC0xNC4zLjggMCAzOC44IDIuMSA0OS45IDEuNCAyMC41LS4yIDM5LjMtMS45IDYwLjItMi41IDQxLjIuNyA4Mi4xLjcgMTIzLjMgMy42LTQtMi43LTQtOSAyLTEwLjYuNS0uNC44IDMuMSAxLjcgMyA0LjktLjMgMi43IDYuMyAxLjcgNy42TTE4OC42IDEzNS4zYy02LjIgMTcuOCAzLjYgMzcuNCAxMC40IDM1LjUgNSAyIDgtNy40IDEwLTE3LjYgMS41LTIuOSAyLjUtMy4yIDMuMi0xLjctLjIgMTMuNiAxIDE2LjcgNC41IDIwLjggNy44IDYgMTQuMy44IDE0LjguM2w2LTYuMXEyLjItMi4yIDUuMS0uM2MxLjkgMS43IDEuNiA0LjYgNS42IDYuNiAzLjQgMS40IDEwLjUuNCAxMi4yLTIuNSAyLjItMy45IDIuOC01LjIgMy44LTYuNiAxLjYtMi4xIDQuMy0xLjIgNC4zLS41LS4zIDEuMi0xLjkgMi4zLS44IDQuNSAyIDEuNCAyLjQuNSAzLjUuMiA0LTIgNy0xMC42IDctMTAuNi4xLTMuMi0xLjctMy0yLjktMi4ybC0zLjEgMi4xYy0yIC4zLTUuNyAxLjYtNy42LTEuMy0xLjktMy40LTEuOS04LjMtMy4zLTExLjggMC0uMi0yLjYtNS41LS4yLTUuOCAxLjIuMiAzLjcuOSA0LjEtMS4yIDEuMi0yLjEtMi42LTgtNS4zLTExLTIuMy0yLjUtNS41LTIuOC04LjYtLjItMi4yIDItMS45IDQuMi0yLjMgNi4zYTEwIDEwIDAgMCAwIDIgOC43YzIuMiA0LjIgNi4xIDkuNyA0LjggMTcuNSAwIDAtMi4zIDMuNi02LjMgMy4xLTEuNy0uMy00LjQtMS01LjgtMTEuOC0xLjEtOCAuMi0xOS40LTMuMi0yNC43LTEuMy0zLjMtMi4yLTYuNC01LjItLjktLjggMi4yLTQuMyA1LjUtMS44IDEyLjJhMzYgMzYgMCAwIDEgMiAxOWMtMS41IDIuMi0xLjggMi45LTMuNyA1LTIuNiAzLTUuNSAyLjItNy43IDEuMS0yLTEuMy0zLjYtMi00LjYtNi41LjItNyAuNi0xOC41LS43LTIwLjktMS45LTMuOC01LTIuNC02LjMtMS4yYTQ4IDQ4IDAgMCAwLTExLjUgMjMuNWMtMS44IDUuOC0zLjcgNC4xLTUgMS44LTMuMi0zLTMuNS0yNi43LTcuNC0yMi44Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjA3LjQgMTc0LjFjMi45LTIgMS42LTMuNCA1LjguOGE3MiA3MiAwIDAgMSA5LjIgMzEuM2MtLjIgMi42IDEuNiA0LjIgMi41IDMuNi40LTYgMTUuMS0xNC40IDI4LjYtMTUuNiAyLS41IDEtNC40IDEuMy02LjQtLjgtNy41IDQuMi0xNC4zIDExLjItMTQuOCA5LjYgMS40IDEyLjggNi41IDEzIDE0LjItMS4xIDE1LTE2LjcgMTcuNS0yNS40IDE4LjctMS4zLjUtMS45IDEuMSAwIDEuOGwzNi42LjIgMS45IDFjLjIgMS0uNi4yLTIgMi42YTMwIDMwIDAgMCAwLTMuNyAxMS41Yy0xMC45IDMuNi0yMi4yIDUtMzMuNiA2LjUtNCAyLTYgNC43LTUuMiA3LjcgMS40IDMuMyAxMC4yIDYuNyAxMC4yIDYuOCAxLjcgMSAzLjYgMy41LS41IDguNi0xNy44LS44LTMxLjctOC40LTM2LjUtMTkuMS0xLjQtMS4xLTMgMC00IDEuNC03IDktMTMuOCAxNy0yNS43IDIxLjQtNyAxLjgtMTQuMy0xLjEtMTcuNy01LjctMi4zLTIuNy0yLjItNS42LTMtNi4yLTMuOSAxLjctMzYuOSAxNS43LTMyLjcgOS4xIDgtOC41IDIyLTE0LjkgMzQuMi0yMy4zLjktMi45IDIuNS0xMi41IDcuMy0xNS42LjMgMC0uNyA1LjYtLjYgOCAwIDItLjIgMi43LjIgMi4yLjktLjUgMTUuNy0xMi4yIDE3LTE1LjggMS40LTIgLjMtNy4yLjMtNy40LTIuOC03LjItNi43LTcuOC04LjEtMTEuNC0xLjMtNC43LS43LTEwLjEgMi0xMS43cTMuNy0zLjEgNy45LjVjMyAyLjcgNS42IDggNi40IDExLjktLjUgMS41LTQtMS01LS4zYTE2IDE2IDAgMCAxIDMuNyA3LjhjMiA4LjIgMS40IDExLjQtLjYgMTYuNy02LjYgMTMuOS0xNSAxOC0yMi40IDIzLjItLjIgMC0uMyAzLjUgMi40IDUuNCAxIDEgNC45IDEuNSA5LjQgMGE1NSA1NSAwIDAgMCAyMi4zLTIzLjMgNTEgNTEgMCAwIDAtMi40LTIyLjJjLTIuOS02LjctNi4zLTE2LjItNi4zLTE2LjQtLjEtNC4yLjItNS42IDItNy43bS05NS44LTM4LjZjNC4yIDIgMTIuMiAxLjEgMTEuOC01LjdsLS4yLTMuMWMtLjgtMi0zLjItMS41LTMuNy41LS4yLjcuMyAxLjgtLjMgMi4xLS40LjQtMS43LjItMS43LTEuN3EtLjEtMS0uNy0xLjYtLjItLjItLjktLjJjLS42IDAtLjYuMS0uOS42bC0uMyAxLjZxLS4xLjktLjggMWMtLjYgMC0uNSAwLTEtLjJxLS40LS4zLS41LTFsLS4zLTEuNnEtLjMtLjQtMS0uNmMtMi4zIDAtMi41IDIuNy0yLjMgMy43LS4yLjItLjMgNC45IDIuOCA2LjIiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMzUuMSAxODcuN2M0LjIgMiAxNC4zLjkgMTEuOC01LjZsLS4yLTMuMmMtLjktMi0zLjItMS41LTMuNy42LS4yLjYuMyAxLjctLjQgMi0uMy40LTEuNy4yLTEuNi0xLjZxLS4xLTEtLjctMS43LS4zLS4yLTEtLjJjLS41IDAtLjUuMi0uOC43cS0uMy43LS4zIDEuNi0uMi44LS45IDFjLS41IDAtLjQgMC0uOC0uM3EtLjUtLjMtLjYtLjlsLS4zLTEuNnEtLjMtLjUtMS0uNmMtMi4zIDAtMi41IDIuNi0yLjQgMy42LS4xLjItLjIgNSAzIDYuMnptNzItMjEuNmM0LjIgMiAxMi4xIDEuMSAxMS44LTUuNmwtLjItMy4yYy0uOS0yLTMuMi0xLjUtMy43LjUtLjIuNy4zIDEuOC0uNCAyLjItLjMuMy0xLjcuMS0xLjYtMS44cS0uMS0xLS43LTEuNi0uMy0uMi0xLS4ydC0uOC43bC0uMyAxLjVxLS4xIDEtLjkgMWMtLjggMC0uNCAwLS44LS4ycS0uNS0uMy0uNi0uOSAwLTEtLjMtMS43LS40LS40LTEtLjVjLTIuMyAwLTIuNSAyLjYtMi40IDMuNi0uMS4yLS4yIDQuOSAzIDYuMnptMzcuMyA1NC4zYy03LjMgOC4zLTQuMSAyMi0yLjQgMjUgMi40IDQuOCA0LjMgNy45IDkgMTAuMyA0LjMgMy4xIDcuNyAxLjIgOS41LTEgNC4zLTQuNSA0LjQtMTYgNi40LTE4LjIgMS40LTQuMiA1LTMuNSA2LjctMS42YTE3IDE3IDAgMCAwIDYuMiA1LjNjNCAzLjUgOC44IDQuMiAxMy42IDEgMy4yLTEuOSA1LjMtNC4yIDcuMi04LjkgMi01LjYgMS0zMS42LjUtNDdsLTQuMi0yMS41YzAtLjItLjUtMTAuMi0xLTEyLjUgMC0xLS4zLTEuMy43LTEuMiAxLjEgMSAxLjIgMSAyIDEuMyAxIC4yIDItMS43IDEuMy0zLjNsLTEwLTE4LjZjLS44LS44LTEuOS0xLjYtMy4yLjJhNyA3IDAgMCAwLTIuNCA1LjVsMS4zIDEzLjMgNCAyMi42YzEuMyAxNiAxLjYgMjkuMiAyLjkgNDUuMy0uMiA2LjgtMi4zIDEyLjctNC4zIDEzLjYgMCAwLTMgMS43LTUtLjItMS41LS42LTcuNC05LjktNy40LTkuOS0zLTIuNy01LTItNy4xIDAtNiA1LjgtOC42IDE2LjQtMTIuNyAyMy44LTEgMS43LTQgMy03LjItLjEtOC4yLTExLjMtMy40LTI3LjMtNC40LTIzLjJNMzA5IDEyNi43YzMuOCAxLjUgNi40IDkuMiA1LjYgMTMtLjggNC41LTIuOCA5LjUtNC4yIDguOS0xLjYtLjYgMS00LjYtLjUtOC44LS44LTIuOC02LTcuOC01LjQtOS4yLTEtMy4xIDIuMi00LjUgNC41LTR6Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzU2LjYgMjI1Yy43LTkuMi0uNi0xNC44LS44LTIwLjJzLTYuMS00Ni42LTcuMy01MC42Yy0xLjUtNy44IDUuNy0xIDQuOS01LjYtMi41LTUuNi04LjYtMTMuOS0xMC41LTE4LjgtMS4yLTItLjctNC0zLjMtLjVhNDIgNDIgMCAwIDAtMi4zIDE5LjJjNi4yIDMyLjMgMTIuNSA1OS4xIDExLjUgODkuOCAzIDAgNi4zLTYuNyA3LjgtMTMuM202NC40LTg1LjNjMy41IDEuNyA1LjUgMTEuMyA1LjEgMTQtLjcgNS0yLjUgMTAuNC0zLjggOS43LTEuNS0uNi4zLTcuNC0uNC05LjUtLjgtMy01LjUtOC40LTUtMTAtMS0zLjQgMi00LjggNC4xLTQuMm0tMjU1LjcgNjcuOWMzLjMgMS4zIDUuMyA4LjMgNSAxMC4zLS44IDMuNy0yLjUgNy43LTMuOCA3LjEtMS4zLS40LjMtNS40LS4zLTctLjMtMy43LTQuOS01LjctNC44LTcuMy0uOC0zIDItMy41IDQtMy4xeiIvPgogICAgPHBhdGggZmlsbD0iIzE2NWQzMSIgZD0iTTI0NC45IDIxOC4yYzQuMi4yIDYuMyAzLjYgMi40IDUtNCAxLjMtNy43IDIuNC03LjggOCAxLjUgOC0yIDUuMi00IDQuMi0yLjQtMS44LTkuMi02LTEwLjItMTUtLjEtMi4xIDEuNi00IDQuMy00IDQgMS4xIDEwIDEuMiAxNS4zIDEuOCIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc3LjQgMTI0LjRjNC44IDEuNCA1LjEgOC42IDQuOCAxMC43LS43IDMuOC0yLjQgNy45LTMuNiA3LjQtMS40LS41IDAtNS43LS43LTcuMy0uNy0yLjItNC44LTYuNC00LjQtNy42LS45LTIuNSAyLTMuNyAzLjktMy4ybTk1LjkgMzMuNmMtMy44IDItNS4yIDgtMi45IDExLjYgMi4yIDMgNS42IDEuOSA2IDEuOSAzLjcuNCA1LjktNi45IDUuOS02LjlzLjEtMi00LjIgMS45Yy0xLjkuMy0yLS40LTIuNS0xLjRhOSA5IDAgMCAxIC41LTUuN2MuNy0xLjgtLjctMi42LTIuOC0xLjRtMjgtMzYuNGMtMiAxLjMtNS43IDUuMi01LjggOS42LS4xIDIuNS0uNiAyLjUgMSA0IDEuMyAxLjggMi40IDEuNyA0LjguNGE1IDUgMCAwIDAgMi4zLTMuNGMuNi0yLjgtMyAxLjQtMy40LTEuOC0uOC0zIDEuNS00LjIgMy43LTcgMC0yIDAtMy4zLTIuNy0xLjh6bTIyLjQgNGE2MCA2MCAwIDAgMC0xLjYgMTEuMWMtLjYgMi44IDMgNCA0LjUuNCAyLjQtNi41IDIuNC05LjMgMi42LTEyLS43LTQuMy0zLjYtNC4yLTUuNS41bTE0MiA3Mi4zYy40LS41IDIwLTE0LjQgMjAtMTQuNCAyLS43IDEuNSA3LjIuNiA3LjFhNzggNzggMCAwIDEtMjAuNyAxNC4zYy0xIC43LTEuOS01LjMgMC03em0xNy43LS4yYzMuNSAxLjcgNC45IDExLjggNC41IDE0LjUgMCA1LjQtMy4zIDkuNi00LjcgOS0xLjQtLjcuMi02LjctLjUtOC44LS44LTMtMy43LTguNS0zLjItMTAuMS0xLTMuNCAxLjgtNS4yIDQtNC42em0tMTE2IDQzLjRhMjYgMjYgMCAwIDEgNS42LTQuOWMyLTEgMy44LjggMy43LjcuMyAyLTEuMiAzLjctLjcgNi4zLjQgMSAuNyAyLjIgMi42IDEuOCAzLjEtMi41IDYtMi43IDktMi44IDIuNS4xIDIuNiA0LjIgMSA0LjItNS43IDEuMi04LjIgMi44LTEyLjMgNC4zLTIgMS4yLTMuNi0uMy0zLjYtLjRzLTEuMS0xLjEtLjQtMy43cS4zLTMuMi0yLjQtM2MtMS4yLjgtMi40IDEuMi0zLS4zcS0uNi0xLjQuNS0yLjJtMTM2LjYgNS40Yy44IDEgMS40IDItLjEgMy44bC0zLjcgMy4yYy0uNiAxLTEgMi44IDEgMy4zIDMuNiAxIDEyLTQuNSAxMi00LjYgMS40LTEgMS0zIC44LTMtLjgtLjktMi42LS4zLTMuOC0uNS0uNiAwLTIuNS0uMi0xLjYtMmExMSAxMSAwIDAgMCAxLjYtMi45cS45LTEuNy0yLTIuN2MtMi4xLS40LTMtLjItNS4zIDBxLTEuNi4yLTEuOSAyLjNjLjEgMi4zIDEuNSAyLjIgMyAzeiIvPgogICAgPHBhdGggZmlsbD0iIzE2NWQzMSIgZD0iTTI2OC4xIDE4OS43Yy0uNSAxLTIuMyAxLTQgMHMtMi43LTIuNi0yLjEtMy41IDIuMy0uOSA0IDAgMi42IDIuNiAyLjEgMy41bS04OS01My42Yy0xIC4zLTIuNC0uNi0zLTJzLS4zLTIuNi43LTIuOSAyLjMuNyAzIDIgLjMgMi43LS44IDN6TTM1NS4yIDM3NWM5LjQuNCAxOC4yIDAgMjcuNS41IDEuNyAxLjUuNSA1LS42IDQuOGwtNy44LS4zYy0uMS0zLTcuNy0yLjUtNy41LjEtNC4xLjUtNy44LS4xLTEyLS4zLTEuMi0xLjUtMS00LjIuNC00LjgiLz4KICA8L2c+Cjwvc3ZnPgo=",
DOH:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXFhIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iIzhkMWIzZCIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMHY0ODBoMTU4LjRsOTcuOC0yNi43LTk3LjgtMjYuNiA5Ny43LTI2LjctOTcuNy0yNi43IDk3LjctMjYuNi05Ny43LTI2LjcgOTcuOC0yNi43LTk3LjgtMjYuNiA5Ny43LTI2LjctOTcuNy0yNi43IDk3LjctMjYuNi05Ny43LTI2LjcgOTcuOC0yNi43LTk3LjgtMjYuNkwyNTYuMSA4MGwtOTcuNy0yNi43IDk3LjgtMjYuNkwxNTguMyAweiIvPgo8L3N2Zz4K"
};

const CSS=`:host{display:block;width:100%;max-width:660px;margin-inline:auto;container-type:inline-size;--orange:#f97316;--burnt:#c2410c;--ink:#0b2559;--big:var(--fi-heading-font,Poppins),"Segoe UI",system-ui,sans-serif;--txt:var(--fi-body-font,Manrope),system-ui,sans-serif}
*{box-sizing:border-box;min-width:0}
h2,h3,p,ul,dl,dd{margin:0;padding:0}ul{list-style:none}
button,a{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}button{cursor:pointer;border:0;background:none;padding:0}
:focus-visible{outline:3px solid #fdba74;outline-offset:3px}
.card{--w:clamp(146px,29cqw,182px);position:relative;overflow:hidden;border-radius:28px;color:#fff;font:500 16px/1.4 var(--txt);text-align:left;box-shadow:0 24px 50px -12px #0a1f4d73;
background:radial-gradient(70% 30% at 50% 82%,#ffb45e,#f9731699 45%,#0000),linear-gradient(#081a45,#12296b 36%,#33306f 58%,#7d3a5f 74%,#d9632f 88%)}
.card>:not(.banks){position:relative}
.banks{position:absolute;left:0;bottom:70px;width:100%;height:170px;pointer-events:none}.b1{fill:#8a3d5c}.b2{fill:#5a2f63}.b3{fill:#1b2459}
.head{z-index:2;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:22px 24px 0}
h2{font:700 clamp(21px,4.5cqw,29px)/1.12 var(--big);letter-spacing:-.03em}h2 em{color:var(--orange)}
.head p{margin-top:4px;font-size:15px;color:#d6e0f5}
.side{flex:none;text-align:center}.side p{font-size:14px;font-variant-numeric:tabular-nums}
.tour{min-height:44px;padding:0 18px;border-radius:22px;background:var(--orange);color:var(--ink);font-weight:800;box-shadow:0 5px 18px #f9731659}
.row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:-50px;padding:64px calc(50% - var(--w)/2 - 20px) 60px}
.row::-webkit-scrollbar{display:none}
.row li{flex:none;scroll-snap-align:center;padding:0 20px;border-right:1px solid #ffffff2e}.row li:last-child{border:0}
.win{display:block;width:var(--w);aspect-ratio:5/7;padding:calc(var(--w)*.05);border-radius:46%/35%;background:linear-gradient(160deg,#b9c6e0,#fff 45%);box-shadow:0 0 0 6px #f1f5fd,0 0 0 8px #ffffff38,0 10px 20px 5px #04102e80;transition:transform .6s cubic-bezier(.3,.9,.3,1),box-shadow .6s}
.on .win{box-shadow:0 0 0 6px #fff,0 0 0 9px var(--orange),0 0 40px 10px #f9731659}
.row li:not(.on) .win{transform:scale(.86)}
.pane{position:relative;isolation:isolate;display:block;height:100%;overflow:hidden;border-radius:45%/34%;background:#6cbcf5;box-shadow:0 0 0 2px #8fa0c4}
.pane::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 7px 11px #0b255966,inset 0 -3px 6px #fff6}
.view{display:block;height:100%}.pane svg{display:block;width:100%;height:100%}
.film{position:absolute;inset:0;border-radius:inherit}
.snap,.clip{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit;opacity:0;transition:opacity .5s;pointer-events:none}.snap.ready,.clip.ready{opacity:1}
.film{transform:scale(1.1)}
.home-city{position:absolute;inset:0;border-radius:inherit;overflow:hidden}.home-city img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;will-change:transform,opacity}
.flight{position:absolute;inset:0;border-radius:inherit;overflow:hidden}.flight canvas{display:block;width:100%;height:100%}
.on .snap{animation:breathe 18s ease-in-out infinite alternate}@keyframes breathe{to{transform:scale(1.09)}}
.live .view{visibility:hidden;transition:visibility 0s .5s}
.shade{position:absolute;inset:0;background:repeating-linear-gradient(#eaf0fb 0 15px,#d5dff2 15px 17px);border-bottom:9px solid #b9c7e2;transform:translateY(-46%);transition:transform .9s cubic-bezier(.6,0,.2,1)}
.shade::after{content:"";position:absolute;left:36%;right:36%;bottom:-6px;height:3px;border-radius:2px;background:var(--orange)}
.on .shade{transform:translateY(-103%);transition-delay:.15s}
.on.shut .shade{transform:none;transition:transform .5s ease-in;transition-delay:0s}
.drift{animation:drift 26s ease-in-out infinite alternate}li:not(.on) .drift{animation:none}
@keyframes drift{from{transform:translateX(-26px)}to{transform:translateX(30px)}}
.name{z-index:2;display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;max-width:470px;margin:-42px auto 0;padding-inline:12px;text-align:center}
.name button{width:44px;height:44px;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center}
.name svg{width:20px;fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
h3{margin:0;font:700 clamp(29px,6.4cqw,42px)/1.1 var(--big);letter-spacing:-.04em}
.trip{max-width:440px;margin:6px auto 0;padding-inline:16px;display:grid;grid-template-columns:86px minmax(0,1fr) 86px;gap:0 14px;align-items:end}
.trip b{font:700 20px/1 var(--big)}.trip b small{display:block;margin-top:2px;font:600 13px/1.15 var(--txt);white-space:nowrap}.trip b:last-of-type{text-align:right}
.arc{display:block;width:100%;overflow:visible}.arc path{fill:none;stroke-linecap:round}
.arc .all{stroke:#c3d2f2;stroke-width:4;stroke-dasharray:.1 11}.arc .done{stroke:var(--orange);stroke-width:7}.arc .jet{fill:#fff;stroke:none}
.ctl{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;margin-top:10px;padding-inline:20px}
.ctl img{justify-self:end;width:32px;height:24px;border-radius:4px}
.ctl button{min-height:44px;padding:0 22px;border-radius:22px;background:var(--burnt);color:#fff;font-weight:800;box-shadow:0 5px 18px #f9731659}
.ctl p{font-weight:600;font-size:15px;line-height:1.25}
.ctl small{position:absolute;left:0;right:0;top:calc(100% + 1px);font:600 12px/14px var(--txt);text-align:center;white-space:nowrap}.ctl small a{text-underline-offset:2px}
.seats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:17px auto 0;padding-inline:clamp(8px,4cqw,28px)}
.seat{overflow:hidden;padding:0 9% 12px;border-radius:32px 32px 0 0;background:linear-gradient(90deg,#173b94,#2657c9 14% 86%,#173b94);box-shadow:inset 0 4px 0 #5f8af0}
.cloth{display:flex;flex-direction:column-reverse;background:#fff;color:var(--ink);border-radius:0 0 12px 12px;padding:12px 2px 8px;text-align:center;box-shadow:0 3px 0 var(--orange)}
.cloth dd{font:700 clamp(17px,4cqw,25px)/1.1 var(--big);letter-spacing:-.04em;white-space:nowrap;font-variant-numeric:tabular-nums}
.cloth dt{font-size:14px;line-height:1.25}
.acts{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:13px clamp(12px,4cqw,28px);background:#0a1f4d;border-top:2px solid var(--orange)}
.acts a{display:flex;align-items:center;justify-content:center;gap:10px;min-height:46px;padding:4px 10px;border:1px solid #ffffff38;border-radius:14px;background:#ffffff1a;font-weight:800;text-decoration:none;line-height:1.2}
.acts a:hover{background:#ffffff2b}
.acts svg{flex:none;width:30px;height:30px;padding:7px;border-radius:8px;background:linear-gradient(145deg,var(--orange),var(--burnt));fill:#fff}
@container(max-width:440px){.head{padding:18px 16px 0}.head p{font-size:14px}.tour{padding:0 14px;font-size:15px}.ctl{grid-template-columns:auto auto;justify-content:center}.ctl p{grid-column:1/-1;text-align:center}.seat{padding-inline:4%;border-radius:24px 24px 0 0}.acts{gap:8px}.acts a{font-size:14px;gap:6px;padding-inline:4px;white-space:nowrap}.acts svg{width:26px;height:26px;padding:6px}.cloth dt{font-size:13px}.row li{padding:0 15px}.row{padding-inline:calc(50% - var(--w)/2 - 15px)}}
@container(max-width:345px){.acts{grid-template-columns:1fr 1.18fr;padding-inline:10px}.acts a{font-size:13px;gap:5px}.acts svg{width:22px;height:22px;padding:5px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const HTML=`<section class="card" id="card" aria-label="Flying interns worldwide">
<svg class="banks" viewBox="0 0 1400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="b1"><circle cx="-40" cy="145" r="59"/><circle cx="27" cy="159" r="50"/><circle cx="84" cy="151" r="69"/><circle cx="163" cy="138" r="53"/><circle cx="223" cy="136" r="48"/><circle cx="278" cy="153" r="69"/><circle cx="357" cy="161" r="62"/><circle cx="428" cy="143" r="47"/><circle cx="482" cy="153" r="77"/><circle cx="570" cy="144" r="67"/><circle cx="647" cy="162" r="55"/><circle cx="710" cy="144" r="50"/><circle cx="767" cy="136" r="57"/><circle cx="832" cy="161" r="60"/><circle cx="901" cy="142" r="61"/><circle cx="971" cy="145" r="54"/><circle cx="1033" cy="156" r="62"/><circle cx="1104" cy="138" r="67"/><circle cx="1181" cy="146" r="82"/><circle cx="1275" cy="152" r="68"/><circle cx="1353" cy="141" r="59"/><circle cx="1420" cy="151" r="59"/><rect y="150" width="1400" height="400"/></g><g class="b2"><circle cx="-40" cy="193" r="57"/><circle cx="22" cy="217" r="75"/><circle cx="104" cy="191" r="59"/><circle cx="168" cy="209" r="58"/><circle cx="231" cy="218" r="59"/><circle cx="295" cy="197" r="72"/><circle cx="374" cy="204" r="66"/><circle cx="446" cy="204" r="58"/><circle cx="509" cy="196" r="68"/><circle cx="583" cy="200" r="54"/><circle cx="642" cy="217" r="56"/><circle cx="703" cy="193" r="42"/><circle cx="749" cy="205" r="42"/><circle cx="795" cy="207" r="57"/><circle cx="857" cy="211" r="74"/><circle cx="938" cy="213" r="70"/><circle cx="1015" cy="195" r="61"/><circle cx="1082" cy="193" r="52"/><circle cx="1139" cy="197" r="66"/><circle cx="1211" cy="199" r="68"/><circle cx="1285" cy="202" r="51"/><circle cx="1341" cy="214" r="67"/><circle cx="1414" cy="211" r="60"/><rect y="205" width="1400" height="400"/></g><g class="b3"><circle cx="-40" cy="254" r="53"/><circle cx="18" cy="258" r="64"/><circle cx="88" cy="274" r="39"/><circle cx="130" cy="270" r="37"/><circle cx="170" cy="256" r="43"/><circle cx="217" cy="266" r="60"/><circle cx="283" cy="275" r="55"/><circle cx="343" cy="251" r="43"/><circle cx="390" cy="253" r="46"/><circle cx="440" cy="262" r="45"/><circle cx="489" cy="249" r="36"/><circle cx="528" cy="270" r="47"/><circle cx="579" cy="276" r="38"/><circle cx="620" cy="257" r="66"/><circle cx="692" cy="269" r="59"/><circle cx="756" cy="258" r="66"/><circle cx="828" cy="258" r="36"/><circle cx="867" cy="258" r="45"/><circle cx="916" cy="252" r="66"/><circle cx="988" cy="268" r="60"/><circle cx="1054" cy="275" r="49"/><circle cx="1107" cy="275" r="66"/><circle cx="1179" cy="269" r="55"/><circle cx="1239" cy="250" r="62"/><circle cx="1307" cy="267" r="45"/><circle cx="1356" cy="276" r="42"/><circle cx="1402" cy="257" r="50"/><circle cx="1457" cy="256" r="40"/><rect y="262" width="1400" height="400"/></g></svg>
<header class="head"><div><h2>Flying Interns <em>Worldwide</em></h2><p>Routes from Mumbai to our destinations</p></div><div class="side"><button class="tour" id="tour" type="button">Start tour</button><p id="count"></p></div></header>
<ul class="row" id="row"></ul>
<div class="name"><button id="prev" type="button" aria-label="Previous destination"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h3 id="country" aria-live="polite"></h3><button id="next" type="button" aria-label="Next destination"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div class="trip"><b>BOM<small>Mumbai</small></b><svg class="arc" viewBox="0 0 440 74" aria-hidden="true"><path class="all" id="all" d="M8 66Q220-34 432 66"/><path class="done" id="done" d="M8 66Q220-34 432 66" pathLength="1"/><path class="jet" id="jet" d="M0-19c2 0 3 3 3 6v7l15 10v4L3 4v8l5 4v3l-8-2-8 2v-3l5-4V4l-15 4V4L-3-6v-7c0-3 1-6 3-6z"/></svg><b><span id="code"></span><small id="city"></small></b></div>
<div class="ctl"><img id="flag" alt=""><button id="fly" type="button">Fly there</button><p id="phase" role="status"></p><small id="credit"></small></div>
<dl class="seats"><div class="seat"><div class="cloth"><dt id="l1"></dt><dd id="km"></dd></div></div><div class="seat"><div class="cloth"><dt id="l2"></dt><dd id="air"></dd></div></div><div class="seat"><div class="cloth"><dt id="there"></dt><dd id="now"></dd></div></div></dl>
<nav class="acts" aria-label="Explore internships"><a id="toDest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1a8 8 0 00-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 00-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z"/></svg>Destinations</a><a id="toDept"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1L1 7l11 6 11-6zM3.600 10.600L1 12l11 6 11-6-2.600-1.400L12 15.200zM3.600 15.600L1 17l11 6 11-6-2.600-1.400L12 20.200z"/></svg>12 Departments</a></nav>
</section>`;

/* The view from the seat, ray-traced on the graphics chip: runway, coast, sky and real volumes of cloud.
   X distance flown (km), H height (km), B horizon tilt, P where we look, V speed, W white-out, A how far the clouds have parted */
const VIEW=`precision highp float;
uniform vec2 R;uniform sampler2D N;uniform float T,X,H,B,P,V,W,A,M,Q,F,L;uniform vec3 C;uniform sampler2D U;
float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 g=texture2D(N,(p.xy+vec2(37.,239.)*p.z+f.xy+.5)/256.).yx;return mix(g.x,g.y,f.z);}
float n2(vec2 x){return n3(vec3(x,7.));}
float fb(vec2 p){return n2(p)*.5+n2(p*2.1+9.)*.27+n2(p*4.3+3.)*.15+n2(p*8.9)*.08;}
vec3 SUN;
float den(vec3 p,float fine){float y=(p.y-1.5)/1.35;if(y<0.||y>1.)return 0.;
 float b=n3(p*vec3(.75,1.1,.75))*.46+n3(p*1.9+4.)*.27+n3(p*4.3)*.14;
 b+=fine>.5?n3(p*9.6)*.08+n3(p*21.)*.045:.06;
 float e=smoothstep(0.,.18,y)*smoothstep(1.,.3,y);return clamp((b-.66+.25*e)*5.5,0.,1.);}
vec3 sky(vec3 d){float u=max(d.y,0.);vec3 c=mix(vec3(.80,.885,.955),vec3(.16,.41,.76),pow(u,.5)*1.12);
 c=mix(c,vec3(.10,.27,.60),smoothstep(2.,4.4,H)*smoothstep(.05,.7,u)*.6);
 float s=max(dot(d,SUN),0.);return c+vec3(1.,.86,.62)*(pow(s,6.)*.13+pow(s,60.)*.22);}
vec3 land(vec3 o,vec3 d){float t=o.y/-d.y;vec3 q=o+d*t;float z=-q.z;
 // seen from height: city blocks, green and the coast
 float g=fb(q.xz*1.7),k=fb(q.xz*13.+3.),m=n2(q.xz*70.);
 // rooftops on a street grid that turns from district to district, broken up by parks
 float an=floor(n2(q.xz*.8+20.)*7.)*.55;vec2 r2=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz*vec2(19.,26.);vec2 id=floor(r2),fr=fract(r2);
 float rf=n2(id*3.7+.5),st=smoothstep(.0,.16,fr.x)*smoothstep(.0,.16,fr.y),fd=exp(-t*.16);
 vec3 c=mix(vec3(.49,.485,.47),mix(vec3(.50,.45,.41),vec3(.80,.79,.76),rf),(.35+.65*st));c=mix(vec3(.60,.59,.565),c,.25+.75*fd);
 c=mix(c,mix(vec3(.27,.33,.24),vec3(.36,.40,.29),m),smoothstep(.56,.66,g+k*.12)*.85);c*=.9+.2*k;
 c=mix(c,vec3(.17,.35,.44)+.04*k,smoothstep(4.6,4.75,z+g*2.2));
 // close up: tarmac, painted line and grass, smeared sideways by speed
 if(z<1.2){float fx=1./(1.+V*26.);
  float a=n2(vec2(q.x*2600.*fx,z*2600.)),b=n2(vec2(q.x*420.*fx,z*900.)),h=n2(vec2(q.x*60.,z*90.));
  float near=exp(-t*16.);
  vec3 tar=vec3(.33,.335,.345)*(.86+.2*b+.2*(a-.5)*near);
  vec3 gr=mix(vec3(.36,.40,.25),vec3(.52,.50,.34),h*.75+b*.25)*(.82+.2*b+.25*(a-.5)*near);
  vec3 l=mix(tar,gr,smoothstep(.0285,.0295,z));
  l=mix(l,vec3(.90),smoothstep(.0235,.0239,z)*smoothstep(.0252,.0248,z)*.9);
  l=mix(l,tar*1.12,smoothstep(.115,.118,z)*smoothstep(.146,.143,z));
  c=mix(l,c,smoothstep(.35,1.2,z));}
 return mix(c,vec3(.775,.86,.93),1.-exp(-t*.14));}
// The jet, in metres: nose +x, up +y. Signed distances, so every curve is a real surface
float wing(vec3 p){float s=clamp(p.z,0.,17.),k=s/17.,ch=mix(6.4,1.7,k)+max(0.,5.5-s)*.28,le=5.2-.5*s,c=clamp((le-p.x)/ch,0.,1.),y=p.y+1.05-.085*s-F*k*k*1.7;
 return max(max(abs(y)-ch*.15*sqrt(c+.0005)*(1.-c)-.015,max(p.x-le,le-ch-p.x)),p.z-17.)*.62;}
float slab(float x,float y,float t,float le,float ch,float v,float hgt){return max(max(abs(t)-.05-ch*.035*max(0.,1.-abs((le-x)/ch*2.-.8)),max(x-le,le-ch-x)*.8),max(-v,v-1.)*hgt)*.8;}
vec2 jet(vec3 p){vec3 a=vec3(p.x,p.y,abs(p.z));vec2 b=vec2(wing(a),2.);
 float v=(a.y-.4-F*1.7)/2.3,d=slab(a.x,a.y,a.z-17.-.45*v,-3.3-1.5*v,mix(1.7,.65,clamp(v,0.,1.)),v,2.3);if(d<b.x)b=vec2(d,5.);
 // engines
 vec3 e=a-vec3(4.2,-2.45,5.7);float ex=e.x/2.3,er=1.12-.16*ex*ex-.22*max(0.,-ex);d=max(length(e.yz)-er,abs(e.x)-2.3);d=max(d,-max(length(e.yz)-er+.13,1.5-e.x));d*=.85;if(d<b.x)b=vec2(d,3.);
 d=max(max(abs(e.z)-.12,abs(e.x+.9)-1.9),abs(e.y-1.15)-.5)*.8;if(d<b.x)b=vec2(d,2.);
 if(M<.5)return b;
 float n=clamp((p.x-11.5)/6.6,0.,1.),t=clamp((-7.-p.x)/12.,0.,1.),rr=2.02*sqrt(max(1.-n*n,0.))*mix(1.,.13,t*t*(1.6-.6*t)),cy=-.35*n*n+1.25*t*t;
 d=max((length(vec2(p.y-cy,p.z))-rr)*.72,abs(p.x+.45)-18.55);if(d<b.x)b=vec2(d,1.);
 v=(p.y-1.7)/6.1;d=slab(p.x,p.y,p.z,-11.8-4.9*v,mix(5.7,2.2,clamp(v,0.,1.)),v,6.1);if(d<b.x)b=vec2(d,4.);
 v=a.z/6.3;d=slab(a.x,a.z,a.y-1.25-.09*a.z,-14.2-3.4*v,mix(3.7,1.5,clamp(v,0.,1.)),v,6.3);if(d<b.x)b=vec2(d,6.);
 return b;}
vec3 paint(vec3 q,vec3 n,float id,vec3 d,vec3 su){
 vec3 navy=vec3(.045,.12,.33),org=vec3(.98,.42,.05),k=vec3(.93,.94,.96);float gl=.35;
 if(id<1.5){float y=q.y;k=mix(vec3(.70,.73,.78),k,smoothstep(-1.3,-.9,y));
  float w=clamp((3.-q.x)/20.,0.,1.),m=-1.55+w*w*4.6;k=mix(k,org,smoothstep(m+.62,m+.52,y)*smoothstep(3.,1.,q.x));k=mix(k,navy,smoothstep(m+.08,m,y)*smoothstep(1.5,-1.,q.x));
  float wx=abs(fract(q.x/.62)-.5),win=smoothstep(.30,.24,wx)*smoothstep(.27,.21,abs(y-.42))*step(-13.5,q.x)*step(q.x,12.6);k=mix(k,vec3(.05,.07,.11),win);
  float cp=smoothstep(14.7,14.85,q.x)*smoothstep(16.75,16.6,q.x)*smoothstep(.42,.5,y)*smoothstep(1.28,1.2,y-(15.7-q.x)*.38);k=mix(k,vec3(.03,.05,.08),cp);gl+=.6*max(cp,win);
  if(q.z>0.){vec2 tx=vec2((q.x+.6)/11.4,(y-.86)/1.06);if(tx.x>0.&&tx.x<1.&&tx.y>0.&&tx.y<1.){vec4 l=texture2D(U,tx);k=mix(k,l.rgb/max(l.a,.01),l.a);}}
  float dr=smoothstep(.05,.02,abs(abs(q.x-13.3)-.42))*step(abs(y),1.05);k*=1.-.22*dr;}
 else if(id<2.5){k=vec3(.77,.795,.83);float s=abs(q.z),ch=mix(6.4,1.7,s/17.)+max(0.,5.5-s)*.28,c=(5.2-.5*s-q.x)/ch;
  k=mix(k,vec3(.93,.945,.96),smoothstep(.10,.07,c));k*=1.-.35*smoothstep(.012,.004,abs(c-.70))*step(3.,s);k*=1.-.16*smoothstep(.01,.003,abs(c-.16));
  k*=1.-.28*smoothstep(.05,.02,abs(fract(s/3.4)-.5)*3.4)*smoothstep(.68,.71,c);k*=.96+.05*n2(q.xz*vec2(3.,.8));gl=.25;}
 else if(id<3.5){vec3 e=vec3(q.x-4.2,q.y+2.45,abs(q.z)-5.7);float rd=length(e.yz);k=mix(navy,vec3(.86,.88,.91),smoothstep(1.75,1.8,e.x));k=mix(k,org,smoothstep(1.35,1.4,e.x)*smoothstep(1.7,1.65,e.x));
  if(e.x<1.7&&n.x>.6&&rd<.95){float an=atan(e.y,e.z);k=vec3(.10,.11,.13)*(.7+.6*step(.5,fract(an*3.5+rd*.6+T*3.)));k=mix(k,vec3(.8),step(rd,.24));gl=.1;}if(n.x<-.6)k=vec3(.15);}
 else if(id<4.5){float g=q.y-1.7+(q.x+15.)*.42;k=mix(navy,org,smoothstep(2.0,2.06,g)*smoothstep(3.5,3.44,g));k=mix(k,vec3(.95),smoothstep(3.5,3.56,g)*smoothstep(3.85,3.79,g));}
 else if(id<5.5)k=org;
 float df=max(dot(n,su),0.),up=n.y*.5+.5;
 if(df>0.){float t=.35,sh=1.;for(int i=0;i<11;i++){float h=jet(q+su*t).x;sh=min(sh,9.*h/t);t+=clamp(h,.25,2.2);if(sh<.02)break;}df*=clamp(sh,0.,1.);}
 vec3 am=mix(vec3(.62,.67,.74),vec3(.40,.55,.80),up);vec3 o=k*(am*.62+vec3(1.,.93,.80)*df*.98);
 vec3 rf=reflect(d,n);float fr=.03+.97*pow(1.-max(dot(-d,n),0.),5.);o=mix(o,mix(vec3(.84,.88,.94),vec3(.35,.56,.86),smoothstep(-.05,.5,rf.y)),clamp(fr*gl*1.5,0.,.75));
 return o+vec3(1.,.95,.85)*pow(max(dot(rf,su),0.),60.)*gl*1.6*step(.01,df);}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y,u0=u;bool ext=M>.5;SUN=ext?normalize(vec3(.30,.62,.72)):vec3(-.52,.5,-.69);float cb=cos(B),sb=sin(B);u=mat2(cb,-sb,sb,cb)*u;
 vec3 d=normalize(vec3(u.x*.82,u.y*.82+P,-1.)),o=vec3(X,H,0.);
 // where the jet is seen from: a chase camera, or a seat over the wing
 vec3 jo,jd,su=SUN;
 if(ext){vec3 f=normalize(vec3(C.x/length(C)*7.5-.6,.7,0.)-C),rt=normalize(cross(f,vec3(0.,1.,0.))),upv=cross(rt,f);d=normalize(f*1.22+rt*u.x+upv*u.y);
  float cq=cos(Q),sq=sin(Q);mat3 ro=mat3(1.,0.,0.,0.,cq,sq,0.,-sq,cq);jo=ro*C;jd=ro*d;su=ro*SUN;}
 else{float g=smoothstep(0.,.5,A);su=normalize(vec3(-.30,.80,.52));jo=vec3(-3.9-1.5*g,1.15+.5*g,-2.3);jd=normalize(vec3(u0.x*.82-.16*g,u0.y*.82-.12+.17*g,-1.));}
 float jt=ext?max(length(C)-24.,1.):.6,hit=0.,far=ext?length(C)+24.:26.;vec2 jm;
 for(int i=0;i<76;i++){jm=jet(jo+jd*jt);if(jm.x<.0012*jt){hit=1.;break;}jt+=jm.x;if(jt>far)break;}
 vec3 c;
 if(d.y<-.0004)c=land(o,d);else{c=sky(d);float t=(9.-H)/max(d.y,.02);vec2 q=(o+d*t).xz;float w=fb(q*vec2(.10,.26))*.7+fb(q*vec2(.5,.9))*.3;c=mix(c,vec3(.97,.98,1.),smoothstep(.5,.78,w)*.42*smoothstep(.03,.22,d.y));}
 // tree line and towers beyond the airfield
 if(H<1.4){vec2 e=d.xy/-d.z;vec3 hz=vec3(.775,.86,.93);
  float x=X+e.x*2.6,y=H+e.y*2.6,i=floor(x*17.),v=n2(vec2(i*3.7,1.5)),hh=.02+.21*v*v*smoothstep(.36,.62,n2(vec2(x*1.4,4.)));
  if(y<hh&&y>-.02){float wn=step(.45,fract(y*240.))*.07;c=mix(vec3(.50,.55,.61)+.13*n2(vec2(i*9.1,8.))-wn,hz,.42);}
  x=X+e.x*.9;y=H+e.y*.9;hh=.007+.012*n2(vec2(x*46.,2.))+.006*n2(vec2(x*190.,5.));
  if(y<hh&&y>-.004)c=mix(vec3(.17,.24,.14)*(.7+.6*n2(vec2(x*260.,y*420.))),hz,.13);}
 // clouds: walk the ray through the layer, lit from the sun
 float lo=1.5,hi=2.85,t0=0.,t1=26.;float iy=1./(abs(d.y)<1e-4?1e-4:d.y),a=(lo-H)*iy,b=(hi-H)*iy;t0=max(min(a,b),0.);t1=min(max(a,b),26.);
 if(t1>t0){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+T*7.3),t=t0+.05*j,tr=1.;vec3 s=vec3(0.);
  for(int i=0;i<54;i++){if(t>t1||tr<.02)break;float dt=max(.045,t*.05);vec3 q=o+d*(t+dt*j*.9);float n=den(q,t<9.?1.:0.);
   if(n>.004){float sh=den(q+SUN*.13,0.)+den(q+SUN*.34,0.)*.8,l=exp(-sh*1.55),h=(q.y-lo)/1.35;
    vec3 k=mix(vec3(.50,.59,.73),vec3(.70,.78,.89),h)*.98+vec3(.56,.50,.41)*l*(.45+.65*h);
    k=mix(k,vec3(.80,.885,.955),1.-exp(-t*.075));float al=1.-exp(-n*dt*13.);s+=k*al*tr;tr*=1.-al;}
   t+=dt;}
  c=c*tr+s;}
 if(ext&&hit<.5){for(int i=0;i<2;i++){vec2 l=vec2(-2.45,i==0?5.7:-5.7);vec2 a2=jd.yz,b2=jo.yz-l;float tt=-dot(a2,b2)/dot(a2,a2);if(tt>0.){vec3 q=jo+jd*tt;float dd=length(q.yz-l),w=.32+.018*max(-q.x,0.);
   c=mix(c,vec3(.97,.98,1.),.62*exp(-dd*dd/(w*w))*smoothstep(-13.,-30.,q.x)*exp(q.x*.006));}}}
 float f=fb(u*1.3+vec2(T*.55,T*-.12)),f2=fb(u*3.1+vec2(T*.9,2.));
 c=mix(c,mix(vec3(.80,.86,.93),vec3(1.),f*.75+f2*.35),W);
 c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.32);
 float o2=1.-smoothstep(f*.62+f2*.1,f*.62+f2*.1+.28,A);gl_FragColor=vec4(c*o2,o2);
 if(hit>.5){vec3 q=jo+jd*jt;vec2 e=vec2(.0016*jt+.004,0.);float h=jet(q).x;vec3 n=normalize(vec3(jet(q+e.xyy).x,jet(q+e.yxy).x,jet(q+e.yyx).x)-h);
  vec3 k=paint(q,n,jm.y,jd,su);k=clamp(k,0.,1.);k=mix(k,k*k*(3.-2.*k),.22);
  float w=ext?W:W*.82*(1.-A);k=mix(k,mix(vec3(.80,.86,.93),vec3(1.),f*.75+f2*.35),w);
  gl_FragColor=mix(gl_FragColor,vec4(k,1.),L);}
}`;

// Returns a function that stops every timer and observer
const mount=(root,host)=>{
const $=i=>root.getElementById(i);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};

// Sky palettes: three sky stops, tint over the city, tint strength, cloud colour
const SKY={
 night:['#080e36','#1d2869','#5350a6','#151b56',.66,'#4a529e'],
 dawn:['#4f78d4','#f2a3b6','#ffdca3','#8a5a9a',.26,'#ffe3dc'],
 day:['#1877dd','#5fb6f5','#d6f2ff','#ffffff',0,'#ffffff'],
 dusk:['#362f8e','#d9568b','#ffb468','#5a2a72',.42,'#f7a9a8']};

// Drawing kit, rebuilt for each sky so the same city can be shown at any hour
const kit=ph=>{const s=SKY[ph],c=h=>mix(h,s[3],s[4]),dark=ph==='night'||ph==='dusk';
 const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c(f)}"/>`;
 const p=(d,f)=>`<path d="${d}" fill="${c(f)}"/>`;
 const o=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c(f)}"/>`;
 const l=(x,y,w,h,n,m,f='#7fb2d8')=>{let t='';const a=w/n,b=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const on=dark&&(i*7+j*5+i*j)%5<3;t+=`<rect x="${(x+i*a+a*.2).toFixed(1)}" y="${(y+j*b+b*.2).toFixed(1)}" width="${(a*.6).toFixed(1)}" height="${(b*.55).toFixed(1)}" fill="${on?'#ffd772':c(f)}"/>`}return t};
 const t=(x,y,w,f,n=3,m=0)=>r(x,y,w,340-y,f)+l(x+2,y+6,w-4,330-y,n,m||Math.round((330-y)/14));
 const far=(a,f)=>a.map(([x,y,w])=>r(x,y,w,340-y,f)).join('');
 const sea=f=>r(0,330,300,90,f)+[[30,346,60],[180,352,80],[96,364,50],[230,372,40]].map(q=>r(...q,3,'#ffffff',1.5)).join('').replace(/<rect/g,'<rect opacity=".5"');
 return{r,p,o,l,t,far,sea,c}};

const CITY={
YYZ:k=>k.far([[20,250,36],[64,226,30],[206,214,34],[246,240,40]],'#a9cfe8')+k.t(38,262,34,'#e8edf5')+k.t(78,206,30,'#c65b4a')+k.t(196,190,30,'#efe8dc')+k.t(230,226,34,'#5c86b8')
 +k.p('M146 340L149 130h6L166 340z','#d5d2dc')+k.p('M152 130h3L166 340h-10z','#aeaabb')+k.r(150,44,4,90,'#e9e6ef')+k.r(148,96,8,30,'#d5d2dc')+k.p('M128 146q24-22 48 0l-5 14h-38z','#f4f2f7')+k.r(128,144,48,7,'#f97316',3)+k.l(133,152,38,7,8,1)
 +k.p('M86 340q0-48 52-48t52 48z','#f7f5fa')+k.p('M112 340q2-42 26-48q24 6 26 48z','#d9e4ef')+k.sea('#2f86c9'),
MIA:k=>{const palm=(x,y,h)=>k.r(x,y-h,4,h+2,'#8a6242')+k.p(`M${x+2} ${y-h}q-18-14-26 6q14-9 26-4q14-5 26 4q-8-20-26-6z`,'#3f8f58')+k.p(`M${x+2} ${y-h}q-10-16-4-26q2 14 4 18q2-4 4-18q6 10-4 26z`,'#4fa868');
 return k.far([[6,226,28],[38,196,26],[232,186,28],[266,214,30]],'#a9cfe8')+k.t(62,170,28,'#eef3f8')+k.t(96,138,26,'#7fc4d8')+k.t(178,154,30,'#f4f7fb')+k.t(212,190,26,'#9fd3e0')
 +[[6,266,'#f7b3c2'],[78,282,'#a8e3d0'],[150,272,'#f8dd8c'],[222,280,'#c9b8ef']].map(([x,y,f])=>k.r(x,y,72,340-y,f)+k.r(x+26,y-22,20,22,f)+k.r(x+31,y-34,10,12,f)+k.r(x,y+14,72,4,'#ffffff')+k.r(x+33,y-20,6,38,'#ffffff')+k.l(x+4,y+22,64,340-y-28,4,2)).join('')
 +k.r(0,334,300,22,'#f3dca8')+k.p('M0 354Q80 344 160 354T300 350v70H0z','#22b0c4')
 +k.r(196,328,3,18,'#8a6242')+k.r(214,328,3,18,'#8a6242')+k.r(191,312,31,18,'#ff8a3d',2)+k.p('M187 313L206.5 300L226 313z','#3fb6e0')+k.r(197,316,9,8,'#ffffff')
 +palm(28,344,62)+palm(126,340,48)+palm(270,342,70)},
BER:k=>k.far([[8,232,34],[48,214,28],[220,210,30],[258,236,34]],'#a9cfe8')+k.t(12,248,40,'#d8a48c')+k.t(240,238,46,'#8fb4d6')
 +k.p('M143 340L147.5 156h5L157 340z','#d5d2dc')+k.p('M150 156h2.5L157 340h-5z','#aeaabb')+k.r(148.5,50,3,72,'#e9e6ef')+[58,72,86].map(y=>k.r(148.5,y,3,6,'#e0453a')).join('')
 +k.r(146,118,8,8,'#d5d2dc')+k.o(150,140,18,18,'#c8cfdb')+k.o(145,134,9,8,'#e4e8ef')+k.l(132,136,36,6,9,1)+k.r(144,157,12,4,'#d5d2dc')
 +k.r(0,338,300,82,'#c9b9a0')+[[20,330],[42,342],[260,330],[284,342]].map(([x,y])=>k.o(x,y,16,13,'#6f8f4e')+k.o(x-5,y-5,9,7,'#8caa62')).join('')
 +k.r(60,264,180,14,'#e8d5ad')+k.r(56,276,188,6,'#f3e6c6')+k.r(96,256,108,8,'#e8d5ad')
 +[...Array(6)].map((_,i)=>k.r(68+i*30,282,12,54,'#f1e2bf')+k.r(76+i*30,282,4,54,'#cdb488')).join('')+k.r(58,334,184,8,'#d8c49c')
 +k.p('M132 256l4-10h28l4 10z','#4f7a6a')+k.r(139,236,4,12,'#4f7a6a')+k.r(157,236,4,12,'#4f7a6a')+k.o(150,240,7,5,'#4f7a6a')+k.r(149,226,2,12,'#4f7a6a'),
ATH:k=>k.p('M0 300Q60 250 120 280T300 262v90H0z','#b6c7a6')+k.p('M0 350L34 282L64 250L98 236H222L250 262L276 300L300 340v90H0z','#d9b27c')+k.p('M64 250L98 236H222L250 262L230 280L180 262L120 284z','#ecd0a0')
 +k.r(60,226,180,12,'#e9dcc2')+k.r(66,218,168,9,'#f7eeda')+k.r(74,150,152,68,'#c9ab7e')+[...Array(8)].map((_,i)=>k.r(70+i*21.4,148,11,70,'#fffaf0',2)+k.r(76+i*21.4,148,2,70,'#dccaa6')).join('')+k.r(64,136,172,13,'#f7eeda')+k.p('M58 136L150 96l92 40z','#fffaf0')+k.p('M86 131L150 104l64 27z','#e3d1ac')
 +[[24,330],[52,352],[238,326],[272,350],[210,360]].map(([x,y])=>k.o(x,y,16,13,'#6f8f4e')+k.o(x-5,y-5,9,7,'#8caa62')).join('')+[[88,340],[128,356],[164,336]].map(([x,y])=>k.r(x,y,30,34,'#fffaf0')+k.p(`M${x-4} ${y}l19-10 19 10z`,'#d0694a')+k.l(x+3,y+7,24,13,2,1)).join(''),
IST:k=>{const m=(x,y)=>k.r(x-4,y,8,340-y,'#f3ece0')+k.r(x-7,y+38,14,5,'#cdbfa9')+k.r(x-7,y+86,14,5,'#cdbfa9')+k.p(`M${x-5} ${y}L${x} ${y-34}L${x+5} ${y}z`,'#5a7894');
 return k.p('M0 320Q70 270 150 300T300 286v60H0z','#a8bfa0')+m(48,130)+m(252,130)+k.r(70,262,160,78,'#e7dac4')+k.o(150,208,50,44,'#7f9db5')+k.r(98,208,104,56,'#f3ece0')+k.r(149,146,3,20,'#e0a93a')+k.o(150.5,146,5,5,'#e0a93a')+k.p('M66 264a30 30 0 0160 0z','#7f9db5')+k.p('M174 264a30 30 0 0160 0z','#7f9db5')+k.p('M108 264a42 34 0 0184 0z','#93b0c6')+k.l(100,212,100,18,10,1)+k.l(74,272,152,22,11,1)+k.p('M136 340v-24a14 16 0 0128 0v24z','#8b5a44')+k.p('M84 340v-18a10 12 0 0120 0v18z','#a9826a')+k.p('M196 340v-18a10 12 0 0120 0v18z','#a9826a')+m(88,168)+m(212,168)+k.sea('#1f93a8')+k.p('M196 356h54l-8 14h-38z','#d8452f')+k.r(208,346,28,10,'#ffffff')},
DXB:k=>k.far([[16,250,24],[44,230,20],[196,220,22],[262,240,26]],'#c4dbe6')+k.t(92,244,24,'#8db4cf')+k.t(196,216,26,'#cfd9e6')+k.t(228,250,28,'#8db4cf')
 +k.p('M150 24l3 60h-6z','#dfe7ef')+k.r(145,80,10,260,'#dfe7ef')+k.r(138,122,24,218,'#c7d6e4')+k.r(131,168,38,172,'#dfe7ef')+k.r(124,216,52,124,'#c7d6e4')+k.r(116,264,68,76,'#dfe7ef')+k.r(150,84,5,256,'#a9bfd3')+k.l(134,174,32,160,4,14)+k.l(118,268,64,68,8,6)
 +k.p('M30 340Q28 250 72 196V340z','#ffffff')+k.p('M72 190h5v150h-5z','#5c86b8')+k.p('M40 330Q42 262 68 218V330z','#cfe4f2')+k.r(76,206,16,5,'#5c86b8',2)
 +k.r(0,326,300,20,'#f0d49b')+k.p('M0 344Q80 330 160 344T300 340v80H0z','#18a3b8')+[[206,336],[272,332],[14,336]].map(([x,y])=>k.r(x,y-30,4,32,'#8a6242')+k.p(`M${x+2} ${y-30}q-16-12-22 6q12-8 22-4q12-4 22 4q-6-18-22-6z`,'#3f8f58')).join(''),
KUL:k=>{const t=x=>k.r(x-1.5,54,3,50,'#dfe5ee')+k.p(`M${x-8} 118L${x} 84L${x+8} 118z`,'#dfe5ee')+k.r(x-11,116,22,20,'#c2ccd9')+k.r(x-16,134,32,30,'#e9eef4')+k.r(x-21,162,42,178,'#d3dce6')+k.r(x+8,162,13,178,'#aebccb')+[0,1,2,3,4,5,6,7,8,9,10].map(i=>k.r(x-22,172+i*15,44,3,'#f7fafc')).join('')+k.l(x-19,164,38,166,6,11)+k.l(x-14,138,28,24,4,2);
 return k.far([[10,240,30],[46,214,24],[232,206,28],[266,236,30]],'#a9cfe8')+k.t(20,258,34,'#e9c9a8')+k.t(244,250,36,'#8fb4d6')+k.r(120,226,60,10,'#f7fafc')+k.p('M122 236L148 270v4h4v-4L178 236h-6L150 264L128 236z','#c2ccd9')+t(104)+t(196)
 +k.r(74,318,152,24,'#e9eef4')+[10,46,84,120,158,196,234,272].map((x,i)=>k.o(x,344+i%2*8,30,24,i%2?'#2f8f5b':'#46a86c')).join('')+k.r(0,352,300,70,'#2f8f5b')+k.o(150,372,84,12,'#5fc4dc')},
SIN:k=>k.far([[8,214,28],[40,236,26],[240,204,28],[270,230,28]],'#a9cfe8')+[62,130,198].map(x=>k.p(`M${x} 340L${x+7} 176h30L${x+44} 340z`,'#e8edf3')+k.p(`M${x+22} 340V176h15L${x+44} 340z`,'#b9c8d8')+k.l(x+7,184,30,146,4,12)).join('')+k.p('M34 160Q150 144 274 158Q270 178 246 180H64Q40 178 34 160z','#f7f5fa')+k.p('M46 172Q150 164 266 170Q258 180 246 180H64Q50 180 46 172z','#b7a894')+[70,96,122,150,178,206,234].map(x=>k.o(x,153,11,7,'#46a86c')).join('')
 +k.sea('#2387b5')+[[46,292],[92,316],[250,298]].map(([x,y])=>k.p(`M${x-4} 384L${x-3} ${y+16}L${x-26} ${y}h52L${x+3} ${y+16}L${x+4} 384z`,'#9b3f7f')+k.o(x,y,27,6,'#d667a8')).join('')+k.r(0,380,300,44,'#2f8f5b'),
DMM:k=>{const palm=(x,y)=>k.r(x,y-40,4,42,'#7d5638')+k.p(`M${x+2} ${y-40}q-18-14-25 7q14-9 25-4q12-5 25 4q-7-21-25-7z`,'#4f8f4c');
 return k.far([[10,236,28],[44,212,24],[236,204,28],[268,230,28]],'#c4dbe6')+k.t(18,224,32,'#cfd9e6')+k.t(198,168,32,'#8db4cf')+k.p('M198 168l16-28 16 28z','#8db4cf')+k.t(236,208,34,'#e2d3bd')
 +k.r(58,272,92,68,'#f3ece0')+k.o(104,272,30,28,'#7fae9c')+k.r(102.5,234,3,12,'#e0a93a')+k.o(104,233,4,4,'#e0a93a')+k.l(62,282,84,12,6,1)
 +[66,92,118].map(x=>k.p(`M${x} 340v-24a12 13 0 0124 0v24z`,'#a9826a')).join('')
 +k.r(162,150,12,190,'#f3ece0')+k.r(158,196,20,5,'#cdbfa9')+k.r(158,252,20,5,'#cdbfa9')+k.p('M162 150L168 116L174 150z','#7fae9c')+k.r(167,104,2,14,'#e0a93a')
 +k.sea('#1a9fb0')+k.r(0,328,300,8,'#e7d8bc')+[36,96,236,282].map(x=>k.r(x,312,2,18,'#5c6b7a')+k.o(x+1,311,3,3,'#ffd772')).join('')+palm(14,332)+palm(150,332)+palm(258,332)},
DOH:k=>k.far([[8,238,26],[38,216,22],[240,210,26],[270,234,28]],'#b9d6e4')+k.t(20,254,30,'#8db4cf')+k.t(250,244,32,'#e2d3bd')
 +k.p('M62 340Q86 236 66 142h52Q98 236 122 340z','#d9e6f0')+k.p('M96 340Q92 236 98 142h20Q98 236 122 340z','#a9c0d4')+[...Array(12)].map((_,i)=>k.l(76,150+i*15,32,12,5,1)).join('')
 +k.p('M140 340V146q0-34 24-44q24 10 24 44v194z','#c9b48e')+k.r(163,66,2.5,38,'#c9b48e')+k.p('M170 340V104q18 12 18 42v194z','#a8926d')+k.l(143,150,42,182,6,15)+k.t(200,196,34,'#7fa6c6')+k.p('M200 196l34-30v30z','#7fa6c6')
 +k.sea('#1a9fb0')+k.p('M52 356h96q-8 22-24 22H76q-16 0-24-22z','#8a5532')+k.r(98,292,4,66,'#5f3a22')+k.p('M104 296Q148 324 146 350H104z','#fffaf0')+k.p('M96 306Q70 330 66 350h30z','#ffe9c9')};

// Sharjah, Ajman and Abu Dhabi share the UAE flag, and the mosque-by-the-sea drawing as their backup
FLAGS.SHJ=FLAGS.AUH=FLAGS.DXB;CITY.SHJ=CITY.AUH=CITY.DMM;
// Oman (emblem simplified) and Kuwait: own flags, borrowed backup drawings
const flag=s=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">${s}</svg>`);
FLAGS.MCT=flag('<path fill="#fff" d="M0 0h640v160H0z"/><path fill="#db161b" d="M0 160h640v160H0z"/><path fill="#008000" d="M0 320h640v160H0z"/><path fill="#db161b" d="M0 0h160v480H0z"/><g fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"><path d="M40 38l80 84M120 38l-80 84"/><path d="M80 30v52q0 34 28 40"/></g><path fill="#fff" d="M68 24h24v14H68zM56 76h48v14H56z"/>');
FLAGS.KWI=flag('<path fill="#007a3d" d="M0 0h640v160H0z"/><path fill="#fff" d="M0 160h640v160H0z"/><path fill="#ce1126" d="M0 320h640v160H0z"/><path d="M0 0l160 160v160L0 480z"/>');
CITY.MCT=CITY.DMM;CITY.KWI=CITY.DOH;
const star=(x,y,R,n,f,more='')=>`<path fill="${f}" ${more} d="M${[...Array(n*2)].map((_,i)=>{const a=Math.PI*i/n,q=i%2?R*(n>5?.45:.4):R;return(x+q*Math.sin(a)).toFixed(1)+' '+(y-q*Math.cos(a)).toFixed(1)}).join('L')}z"/>`;
const union='<path fill="#012169" d="M0 0h640v480H0z"/><path stroke="#fff" stroke-width="96" d="M0 0l640 480M640 0L0 480"/><path stroke="#c8102e" stroke-width="34" d="M0 0l640 480M640 0L0 480"/><path stroke="#fff" stroke-width="150" d="M320 0v480M0 240h640"/><path stroke="#c8102e" stroke-width="90" d="M320 0v480M0 240h640"/>';
const ensign='<path fill="#012169" d="M0 0h640v480H0z"/><svg width="320" height="240" viewBox="0 0 640 480">'+union+'</svg>';
FLAGS.JFK=FLAGS.MIA;FLAGS.LHR=flag(union);
FLAGS.CDG=flag('<path fill="#fff" d="M0 0h640v480H0z"/><path fill="#000091" d="M0 0h213.3v480H0z"/><path fill="#e1000f" d="M426.7 0H640v480H426.7z"/>');
FLAGS.ZRH=flag('<path fill="#d52b1e" d="M0 0h640v480H0z"/><path fill="#fff" d="M275 105h90v90h90v90h-90v90h-90v-90h-90v-90h90z"/>');
FLAGS.SYD=flag(ensign+star(160,360,72,7,'#fff')+[[480,80],[400,205],[560,180],[480,400]].map(([x,y])=>star(x,y,36,7,'#fff')).join('')+star(520,265,20,5,'#fff'));
FLAGS.AKL=flag(ensign+[[480,85,36],[405,205,36],[555,180,32],[480,390,42]].map(([x,y,R])=>star(x,y,R,5,'#c8102e','stroke="#fff" stroke-width="9"')).join(''));
const bands=(a,b,c)=>flag(`<path fill="${b}" d="M0 0h640v480H0z"/><path fill="${a}" d="M0 0h213.3v480H0z"/><path fill="${c}" d="M426.7 0H640v480H426.7z"/>`);
FLAGS.FCO=bands('#009246','#fff','#ce2b37');FLAGS.DUB=bands('#009a49','#fff','#ff7900');
// Portugal (coat of arms simplified)
FLAGS.LIS=flag('<path fill="#da291c" d="M0 0h640v480H0z"/><path fill="#046a38" d="M0 0h256v480H0z"/><circle cx="256" cy="240" r="86" fill="none" stroke="#ffe900" stroke-width="20"/><path fill="none" stroke="#ffe900" stroke-width="11" d="M170 240h172M192 180q64 44 128 0M192 300q64-44 128 0"/><path fill="#fff" stroke="#da291c" stroke-width="15" d="M206 180h100v68q0 48-50 58q-50-10-50-58z"/><path fill="#003399" d="M247 200h18v22h-18zM247 232h18v22h-18zM247 264h18v22h-18zM221 232h18v22h-18zM273 232h18v22h-18z"/>');
// Plain backup drawings: a skyline by the water, and mountains by a lake
CITY.JFK=CITY.CDG=CITY.LHR=CITY.SYD=CITY.FCO=CITY.LIS=CITY.DUB=k=>k.far([[8,226,30],[44,206,26],[214,200,28],[256,228,34]],'#a9cfe8')+k.t(24,244,38,'#d8a48c')+k.t(74,206,34,'#8fb4d6')+k.t(122,226,42,'#e9c9a8')+k.t(178,190,32,'#cfd9e6')+k.t(224,238,46,'#8fb4d6')+k.sea('#2387b5');
CITY.ZRH=CITY.AKL=k=>k.p('M0 340L62 214L104 268L166 132L224 246L254 206L300 280v60z','#8fa3b8')+k.p('M166 132L190 180L172 172L158 190L142 184z','#f7fafc')+k.p('M0 340Q70 276 150 316T300 300v40z','#5f8f63')+k.sea('#2b86a8');
const D=DESTINATIONS.map(([name,city,code,lat,lon,km,air,tz,media])=>({name,city,code,lat,lon,km,air,tz,...media}));

// Height of the sun over each city decides its sky
const sun=(d,t)=>{const q=Math.PI/180,n=(t-Date.UTC(t.getUTCFullYear(),0,0))/864e5,dec=-23.44*Math.cos(2*Math.PI*(n+10)/365)*q;
 let h=(t.getUTCHours()+t.getUTCMinutes()/60+d.lon/15-12)*15;h=((h+540)%360)-180;
 const alt=Math.asin(Math.sin(d.lat*q)*Math.sin(dec)+Math.cos(d.lat*q)*Math.cos(dec)*Math.cos(h*q))/q;
 return{h,alt,ph:alt<-8?'night':alt>9?'day':h<0?'dawn':'dusk'}};
const cloud=(x,y,s,f,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"><circle cx="0" cy="0" r="17"/><circle cx="24" cy="-11" r="24"/><circle cx="52" cy="-2" r="19"/><rect x="-17" y="-2" width="88" height="19" rx="9.5"/></g>`;
const scene=(d,s,id,extra='')=>{const K=SKY[s.ph],k=kit(s.ph),n=s.ph==='night';
 const orb=n?`<circle cx="226" cy="84" r="20" fill="#fff3c9"/><circle cx="217" cy="78" r="18" fill="${mix(K[0],K[1],.35)}"/>`+[[40,60],[84,112],[116,48],[180,40],[262,150],[60,176],[200,130],[250,40],[28,130],[150,24]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.4:2.2}" fill="#fff"/>`).join('')
 :`<circle cx="${(150+s.h/90*120).toFixed()}" cy="${Math.max(62,290-s.alt*4.2).toFixed()}" r="${s.ph==='day'?22:32}" fill="${s.ph==='day'?'#ffe25c':'#fff0b8'}"/>`;
 return`<svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${K[0]}"/><stop offset=".45" stop-color="${K[1]}"/><stop offset=".8" stop-color="${K[2]}"/></linearGradient></defs><rect width="300" height="420" fill="url(#${id})"/>${orb}<g class="drift">${cloud(16,150,.7,K[5],.75)}${cloud(222,196,.55,K[5],.7)}</g><g class="city">${CITY[d.code](k)}</g>${extra}<g class="drift low" style="animation-duration:15s">${cloud(-10,404,1.5,K[5])}${cloud(110,420,1.3,K[5])}</g>
 <g class="wing"><path d="M300 344L166 384q-10 4 0 7L300 420z" fill="${k.c('#e4e1ec')}"/><path d="M300 378L170 388q-8 1-4 3L300 420z" fill="${k.c('#b9b4c8')}"/><path d="M172 392q-16-6-24-36l12-2q6 22 22 28z" fill="${k.c('#f97316')}"/></g></svg>`};

const time=(d,t)=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:d.tz}).format(t);
$('row').innerHTML=D.map((d,i)=>`<li><button class="win" type="button" data-i="${i}" aria-label="${d.name}"><span class="pane"><span class="view"></span><span class="film"></span><span class="shade"></span></span></button></li>`).join('');
const row=$('row'),wins=[...row.children];
let cur=-1,timer=0,moving=0,boot=0,seen=false,flown=false;

const skies=()=>{const t=new Date();D.forEach((d,i)=>{const s=sun(d,t),key=s.ph+Math.round(s.alt/3);
  if(d.key!==key&&!(fly&&fly.i===i)){d.key=key;wins[i].querySelector('.view').innerHTML=scene(d,s,'s'+i)}});
  if(cur>=0&&!fly)$('now').textContent=time(D[cur],t)};
const show=i=>{if(i===cur)return;depart();cur=i;const d=D[i];
  wins.forEach((w,j)=>w.classList.toggle('on',j===i));$('count').textContent=`Route ${i+1} of ${D.length}`;
  $('country').textContent=d.name;$('flag').src=FLAGS[d.code];$('code').textContent=d.code;$('city').textContent=d.city;
  endFly();rest(0,'Ready at Mumbai','Fly there');posters();film(false,250)};

/* Mumbai before take-off: each picture drifts slowly closer and melts into the next, the last one into the runway */
let album;
const packAlbum=()=>album||=MUMBAI.map(u=>{const m=new Image();m.alt='';m.decoding='async';m.src=u.src;m.credit=u.credit||'';return m});
const openAlbum=(f,li)=>{const pics=packAlbum().filter(m=>m.complete&&m.naturalWidth);if(!pics.length)return;
  const box=document.createElement('span');box.className='home-city';box.append(...pics);li.querySelector('.shade').before(box);
  f.home={box,pics,t:0};leaf(f,0)};
const FADE=.7;
const credit=()=>{const c=$('credit');if(c){c.innerHTML='';c.hidden=true;}};
// Returns true while Mumbai still fills the window
const leaf=(f,ms)=>{const h=f.home,n=h.pics.length;h.t+=Math.min(ms,100)/1000;
  h.pics.forEach((m,i)=>{const t=h.t-i*MUMBAI_SECONDS,end=i===n-1?1-ramp(t,MUMBAI_SECONDS,MUMBAI_SECONDS+FADE):t<MUMBAI_SECONDS+FADE?1:0;
    m.style.opacity=i?Math.min(ramp(t,0,FADE),end):end;
    m.style.transform=`translateX(${(i%2?-1:1)*(1.6-t*.8)}%) scale(${1.07+Math.max(t,0)*.028})`});
  credit(h.pics[Math.min(n-1,Math.floor(h.t/MUMBAI_SECONDS))].credit);
  if(h.t>=n*MUMBAI_SECONDS+FADE){h.box.remove();f.home=null;credit()}
  return h.t<n*MUMBAI_SECONDS};

/* The realistic flight. One canvas, moved to whichever window is flying; null if this device cannot draw it */
let eye;
const lens=()=>{if(eye!==undefined)return eye;eye=null;
  const box=document.createElement('span');box.className='flight';box.innerHTML='<canvas></canvas>';
  const cv=box.firstChild,g=cv.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return null;
  const pr=g.createProgram();for(const [t,src] of [[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,VIEW]]){const h=g.createShader(t);g.shaderSource(h,src);g.compileShader(h);g.attachShader(pr,h)}
  g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
  const at0=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(at0);g.vertexAttribPointer(at0,2,g.FLOAT,false,0,0);
  // noise the clouds are carved from: green is red shifted, so one lookup gives two layers
  const px=new Uint8Array(65536*4);let z=77;for(let i=0;i<65536;i++){z=(z*1664525+1013904223)>>>0;px[i*4]=z>>>24;px[i*4+3]=255}
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)px[(y*256+x)*4+1]=px[(((y-239+256)&255)*256+((x-37+256)&255))*4];
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,px);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
  // the name on the fuselage
  const tc=document.createElement('canvas');tc.width=1024;tc.height=96;const x2=tc.getContext('2d');x2.font='700 88px Poppins,"Segoe UI",sans-serif';x2.textBaseline='middle';const w1=x2.measureText('Intern').width,w2=x2.measureText('Abroads').width,sc=Math.min(1,1010/(w1+w2));
  x2.scale(sc,1);x2.fillStyle='#0b2559';x2.fillText('Intern',4,52);x2.fillStyle='#f97316';x2.fillText('Abroads',4+w1,52);
  g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,tc);
  for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  g.uniform1i(g.getUniformLocation(pr,'U'),1);g.uniform1i(g.getUniformLocation(pr,'N'),0);g.activeTexture(g.TEXTURE0);
  const un={};for(const n of 'RTXHBPVWAMQFLC')un[n]=g.getUniformLocation(pr,n);
  cv.addEventListener('webglcontextlost',()=>{box.remove();eye=null});
  const size=w=>{cv.width=Math.round(w);cv.height=Math.round(w*1.4);g.viewport(0,0,cv.width,cv.height)};
  size(matchMedia('(pointer:coarse)').matches?230:340);
  return eye={box,cv,g,un,size,slow:0}};
// The cut: seat over the wing for take-off, chase camera above the clouds, back to the seat for the landing
const soar=(f,p,ms)=>{const e=eye,g=e.g,s=f.t/1000,out=p>.255&&p<.665,rl=ramp(p,0,.125),up=ramp(p,.115,.30);
  // a phone that struggles gets a smaller picture rather than a jerky one
  if(ms>38&&++e.slow>12&&e.cv.width>120){e.slow=0;e.size(e.cv.width*.78)}
  const v=out?.42:.006+.078*rl+.5*ramp(p,.17,.25);f.x=(f.x||0)+v*Math.min(ms,100)/1000;
  const rumble=rl*(1-ramp(p,.11,.135)),bump=(Math.sin(s*47)+Math.sin(s*71))*.0011*rumble,bank=ramp(p,.165,.20)*(1-ramp(p,.235,.26));
  const W=Math.max(ramp(p,.215,.25)*(1-ramp(p,.262,.315)),ramp(p,.605,.655)),A=ramp(p,.675,.84);
  // the chase camera swings from behind the tail round to the nose
  const c=(p-.255)/.41,a=-1.12+2.16*(c*.4+.6*ramp(c,0,1)),far=33+6.5*Math.sin(Math.PI*c)**2-3*c,hi=10-9.5*c;
  const set={T:s,X:f.x+20,H:out?3.45+.35*Math.sin(c*3):.0042+3.2*up**1.5,B:out?0:.14*ramp(p,.10,.145)*(1-ramp(p,.60,.62))+bump*.5,P:-.09-.17*bank+bump,V:v,W,A,M:out?1:0,
    Q:out?.30*(1-ramp(c,0,.5))-.10*Math.sin(c*5):0,F:.25+.75*ramp(p,.10,.17)+.05*Math.sin(s*2.3)+bump*22,L:p>.67?1-ramp(p,.955,.995):1};
  for(const k in set)g.uniform1f(e.un[k],set[k]);
  g.uniform3f(e.un.C,Math.sin(a)*far,hi,Math.cos(a)*far);g.uniform2f(e.un.R,e.cv.width,e.cv.height);g.drawArrays(g.TRIANGLES,0,3);
  // arriving: the city settles into view, with a small jolt as the wheels touch
  const k=ramp(p,.66,.96),jolt=p>.945?Math.sin(s*60)*.5*Math.exp(-(p-.945)*90):0,m=`translate(${(4.4*(1-k)).toFixed(2)}%,${(3.6*(1-k)+jolt).toFixed(2)}%) scale(1.1)`;
  f.film.style.transform=f.view.style.transform=m};

/* Real footage, layered over the drawn city. Only the centre window ever plays a video */
const broken=new Set();let arriving=false,filmTimer=0;
const box=i=>wins[i].querySelector('.film');
const posters=()=>[cur-1,cur,cur+1].forEach(n=>{const i=(n+D.length)%D.length,u=D[i].posterUrl;
  if(!u||broken.has(u)||box(i).querySelector('.snap'))return;
  const m=new Image();m.className='snap';m.alt='';m.decoding='async';m.onload=()=>m.classList.add('ready');m.onerror=()=>{broken.add(u);m.remove()};m.src=u;box(i).prepend(m)});
const drop=v=>{v.onerror=v.oncanplay=null;v.pause();v.removeAttribute('src');v.load();v.remove()};
// Fade the old video out, then free it
const retire=v=>{if(v.gone)return;v.gone=true;v.classList.remove('ready');setTimeout(()=>drop(v),600)};
const roll=v=>v.play().then(()=>{if(v.gone||!v.isConnected)return;v.classList.add('ready');const w=v.closest('li');w.classList.add('live');if(w===wins[cur]&&!stopover&&!fly)credit();
  // the previous video stays underneath until the new one covers it
  setTimeout(()=>{if(!v.gone)w.querySelectorAll('.clip').forEach(o=>o!==v&&!o.gone&&o.compareDocumentPosition(v)&4&&(o.gone=true,drop(o)))},600)}).catch(()=>{});
const film=(landing,wait=0)=>{arriving=landing;clearTimeout(filmTimer);
  wins.forEach((w,j)=>{if(j!==cur){w.classList.remove('live');w.querySelectorAll('.clip').forEach(retire)}});
  filmTimer=setTimeout(screen,wait)};
const screen=()=>{const d=D[cur],li=wins[cur];
  if(!seen||calm.matches||navigator.connection?.saveData)return;
  const url=(arriving?[d.landingVideoUrl,d.videoUrl]:[d.videoUrl]).find(u=>u&&!broken.has(u)),clips=[...li.querySelectorAll('.clip')].filter(v=>!v.gone),top=clips.at(-1);
  if(!url){li.classList.remove('live');clips.forEach(retire);return}
  if(top&&top.url===url)return void roll(top);
  const v=document.createElement('video');v.className='clip';v.url=url;
  for(const a of['autoplay','muted','loop','playsinline'])v.setAttribute(a,'');
  v.muted=true;v.preload='metadata';v.tabIndex=-1;v.setAttribute('aria-hidden','true');
  v.oncanplay=()=>{v.oncanplay=null;if(seen)roll(v)};
  v.onerror=()=>{broken.add(url);drop(v);if(wins[cur]===li)screen()};
  v.src=url;box(cur).append(v)};
const holdFilm=()=>{clearTimeout(filmTimer);root.querySelectorAll('.clip').forEach(v=>v.pause())};

// Credit for the landmark, whenever it is what the centre window shows
const sight=()=>{const d=D[cur];credit(broken.has(d.posterUrl)||wins[cur].classList.contains('live')?'':d.posterCredit)};
/* Touchdown: the airport fills the window for a moment, then melts into the landmark */
let stopover=null;
const depart=()=>{if(stopover){stopover.remove();stopover=null}};
const terminal=d=>{if(!d.airportUrl||calm.matches)return;if(!d.hall){d.hall=new Image();d.hall.alt='';d.hall.decoding='async';d.hall.src=d.airportUrl}return d.hall};
const arrive=()=>{const d=D[cur],m=terminal(d);if(!m||!m.complete||!m.naturalWidth)return false;
  const b=stopover=document.createElement('span'),time=(MUMBAI_SECONDS+FADE)*1000,edge=FADE/(MUMBAI_SECONDS+FADE);b.className='home-city';m.style.opacity=1;b.append(m);wins[cur].querySelector('.shade').before(b);credit(d.airportCredit);
  m.animate([{transform:'scale(1.07)'},{transform:'scale(1.15)'}],{duration:time,fill:'both'});
  b.animate([{opacity:0},{opacity:1,offset:edge},{opacity:1,offset:1-edge},{opacity:0}],{duration:time,fill:'both',easing:'linear'}).onfinish=()=>{if(stopover===b){depart();sight()}};
  return true};

/* The flight */
const MUM={code:'BOM',lat:19.1,lon:72.9},LONG=19000;let fly=null;
const mumbai=k=>k.far([[6,236,30],[40,210,24],[232,200,26],[262,228,34]],'#a9cfe8')+k.t(20,258,34,'#e9c9a8')+k.t(58,232,24,'#8fb4d6')+k.t(216,222,28,'#e8edf3')+k.t(250,254,40,'#d8a48c')
 +k.r(78,238,144,102,'#e3b878')+k.r(70,230,160,12,'#f0cd92')+k.r(108,212,84,20,'#e3b878')+k.p('M116 212q2-34 34-40q32 6 34 40z','#f0cd92')+k.r(148.5,160,3,14,'#b98544')
 +[74,108,182,216].map(x=>k.r(x,204,12,136,'#d3a462')+k.p(`M${x-2} 204q1-14 8-20q7 6 8 20z`,'#f0cd92')).join('')+k.p('M126 340V282q2-24 24-32q22 8 24 32v58z','#7d5230')+[90,196].map(x=>k.p(`M${x} 340v-40q1-12 8-16q7 4 8 16v40z`,'#7d5230')).join('')
 +k.r(0,338,300,16,'#4f9a5c')+k.r(0,352,300,470,'#5b5f74');
const ramp=(p,a,b)=>{const u=Math.min(Math.max((p-a)/(b-a),0),1);return u*u*(3-2*u)};
const arc=$('all'),arcLen=arc.getTotalLength();
const plot=q=>{const a=arc.getPointAtLength(arcLen*q),b=arc.getPointAtLength(arcLen*Math.min(q+.01,1)),c=arc.getPointAtLength(arcLen*Math.max(q-.01,0));
  $('jet').setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI+90})`);$('done').style.strokeDasharray=`${q} 2`;$('done').style.opacity=q>.005?1:0};
const say=(t,b)=>{if($('phase').textContent!==t)$('phase').textContent=t;if(b)$('fly').textContent=b};
const seats=(a,b,c,d,e,f)=>{['km','l1','air','l2','now','there'].forEach((id,i)=>{const v=[a,b,c,d,e,f][i];if($(id).textContent!==v)$(id).textContent=v})};
const rest=(q,t,b)=>{const d=D[cur];plot(q);say(t,b);seats(d.km.toLocaleString('en-US')+' km','from Mumbai',d.air,'in the air',time(d,new Date()),'local time');sight()};
const endFly=()=>{if(!fly)return;const f=fly;fly=null;clearTimeout(f.to);f.li.classList.remove('shut');if(eye)eye.box.remove();if(f.home){f.home.box.remove();f.home=null}credit();if(f.film)f.film.style.transform=f.view.style.transform='';f.view.innerHTML=scene(D[f.i],sun(D[f.i],new Date()),'s'+f.i)};
const landed=()=>{endFly();film(true);rest(1,`Landed in ${D[cur].city}`,'Fly again');const hall=arrive();if(timer)timer=setTimeout(leg,hall?6000:3500)};
const start=()=>{clearTimeout(boot);endFly();depart();sight();const i=cur,li=wins[i],d=D[i],f=fly={i,li,view:li.querySelector('.view'),t:0,last:0};
  const [h,m]=d.air.match(/\d+/g).map(Number);f.min=h*60+m;
  plot(0);say('Boarding in Mumbai','Skip to landing');li.classList.add('shut');film(false,450);terminal(d);
  f.to=setTimeout(()=>{if(fly!==f)return;if(!calm.matches){if(lens()){f.film=li.querySelector('.film');li.querySelector('.shade').before(eye.box);soar(f,0,0);openAlbum(f,li)}else board(f,d)}li.classList.remove('shut');requestAnimationFrame(t=>{f.last=t;frame(f,t)})},650)};
const board=(f,d)=>{const now=new Date(),a=sun(MUM,now),b=sun(d,now),A=SKY[a.ph],B=SKY[b.ph],k=kit(a.ph);
  const puff=(n,c)=>`<g class="${c}">${Array.from({length:n},()=>cloud(0,0,1,'inherit')).join('')}</g>`;
  f.view.innerHTML=scene(d,b,'s'+f.i,`<defs><linearGradient id="bom" x2="0" y2="1"><stop stop-color="${A[0]}"/><stop offset=".45" stop-color="${A[1]}"/><stop offset=".8" stop-color="${A[2]}"/></linearGradient></defs>`
   +`<rect class="osky" width="300" height="420" fill="url(#bom)"/><g class="up"></g><g class="home">${mumbai(k)}<line class="dash" x1="0" y1="376" x2="300" y2="376" stroke="${k.c('#ffffff')}" stroke-width="5" stroke-dasharray="34 26"/></g>${puff(5,'mid')}${puff(7,'deck')}<rect class="fog" width="300" height="420"/>`);
  const q=c=>f.view.querySelector('.'+c);
  f.el={sky:q('osky'),home:q('home'),dash:q('dash'),mid:q('mid'),deck:q('deck'),fog:q('fog'),city:q('city'),low:q('low'),wing:q('wing')};
  // the arriving city has to sit above the departing sky
  q('up').replaceWith(f.el.city);f.A=A[5];f.B=B[5];paint(f,0)};
const paint=(f,p)=>{const e=f.el;if(!e||f.li.classList.contains('live'))return;const s=p*LONG/1000,roll=ramp(p,.02,.16),climb=ramp(p,.12,.34),down=ramp(p,.7,.96),cruise=ramp(p,.2,.36)*(1-ramp(p,.66,.82)),mixq=ramp(p,.36,.64),tint=mix(f.A,f.B,mixq);
  e.sky.setAttribute('opacity',1-mixq);
  e.home.setAttribute('transform',`translate(${-46*roll} ${430*climb}) translate(${23*roll} 0)`);e.dash.setAttribute('stroke-dashoffset',900*roll*roll+s*60*roll);
  e.city.setAttribute('transform',`translate(${50*(1-down)} ${430*(1-down)})`);
  e.low.setAttribute('opacity',ramp(p,.88,1));
  for(const g of[e.mid,e.deck,e.fog])g.setAttribute('fill',tint);
  const wrap=(x,w)=>((x%w)+w)%w;
  const air=ramp(p,.16,.26)*(1-ramp(p,.8,.92));e.mid.setAttribute('opacity',air*.85);
  [...e.mid.children].forEach((c,i)=>c.setAttribute('transform',`translate(${wrap(i*131-s*(70+i*26),470)-100} ${70+i*57%210}) scale(${.4+i*.13})`));
  [...e.deck.children].forEach((c,i)=>c.setAttribute('transform',`translate(${wrap(i*96-s*150,672)-170} ${398+i%2*16+190*(1-cruise)}) scale(2.1)`));
  e.fog.setAttribute('opacity',.8*(Math.exp(-(((p-.27)/.045)**2))+Math.exp(-(((p-.76)/.045)**2))));
  const bank=-9*ramp(p,.12,.2)*(1-ramp(p,.3,.4))+6*ramp(p,.68,.76)*(1-ramp(p,.9,1))+Math.sin(s*1.7)*.8*air;
  e.wing.setAttribute('transform',`rotate(${bank} 330 400)`)};
const frame=(f,t)=>{if(fly!==f)return;if(!seen){f.wait=true;return}const ms=t-f.last;if(f.home&&leaf(f,ms)){f.last=t;if(eye)soar(f,0,0);requestAnimationFrame(n=>frame(f,n));return}f.t+=Math.min(ms,100);f.last=t;const p=Math.min(f.t/LONG,1),d=D[f.i];
  const q=.5*ramp(p,.1,.98)+.5*Math.min(Math.max((p-.1)/.88,0),1),alt=ramp(p,.12,.38)*(1-ramp(p,.66,.97))*37000,left=Math.round(f.min*(1-q));
  if(f.film&&eye)soar(f,p,ms);else paint(f,p);plot(q);
  say(p<.13?'Taking off from Mumbai':p<.36?'Climbing':p<.67?'Cruising':p<.9?`Descending to ${d.city}`:'Landing');
  seats((Math.round(d.km*(1-q)/10)*10).toLocaleString('en-US')+' km','to go',`${Math.floor(left/60)}h ${String(left%60).padStart(2,'0')}m`,'left',(Math.round(alt/100)*100).toLocaleString('en-US')+' ft','altitude');
  p>.74?sight():credit();
  p<1?requestAnimationFrame(n=>frame(f,n)):landed()};
const at=i=>wins[i].offsetLeft+wins[i].offsetWidth/2-row.clientWidth/2;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// Own glide: a native smooth scroll gets cancelled when snap points re-lay out midway
const land=()=>{clearTimeout(moving);moving=0;row.scrollLeft=at(cur);row.style.scrollSnapType=''};
const go=(i,jump)=>{i=(i+D.length)%D.length;clearTimeout(moving);show(i);row.style.scrollSnapType='none';
  if(jump||calm.matches)return land();
  const id=moving=setTimeout(land,1000),a=row.scrollLeft,b=at(i),t0=performance.now();
  const step=t=>{if(moving!==id)return;const u=Math.min(Math.max(0,t-t0)/800,1),e=u<.5?4*u**3:1-(2-2*u)**3/2;row.scrollLeft=a+(b-a)*e;u<1?requestAnimationFrame(step):land()};
  requestAnimationFrame(step)};
const stop=()=>{clearTimeout(boot);clearTimeout(timer);timer=0;$('tour').textContent='Start tour'};
const leg=()=>{go(cur+1);timer=setTimeout(start,1100)};
const user=i=>{stop();go(i)};

const nearest=()=>{if(moving)return;let b=0;wins.forEach((w,i)=>{if(Math.abs(at(i)-row.scrollLeft)<Math.abs(at(b)-row.scrollLeft))b=i});show(b)};
row.addEventListener('scroll',nearest,{passive:true});
// Only a real touch stops a glide: flight-to-about.js sends pretend ones to keep the card waiting
const grab=e=>{stop();if(moving&&e.isTrusted){clearTimeout(moving);moving=0;row.style.scrollSnapType='';nearest()}};
row.addEventListener('pointerdown',grab);row.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))grab(e)},{passive:true});
const pick=e=>{const b=e.target.closest('[data-i]');if(b&&+b.dataset.i!==cur)user(+b.dataset.i)};
row.onclick=pick;
$('prev').onclick=()=>user(cur-1);$('next').onclick=()=>user(cur+1);
$('card').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();user(cur+(e.key==='ArrowLeft'?-1:1))}});
$('tour').onclick=()=>{if(timer)return stop();$('tour').textContent='Stop tour';leg()};
$('fly').onclick=()=>{if(fly)landed();else{stop();start()}};
const startAt=Math.max(0,D.findIndex(d=>d.name===host.getAttribute('start'))); // route 1 unless start="..." names another
skies();go(startAt,true);
const clock=setInterval(skies,15000);
const ro=new ResizeObserver(()=>go(cur,true));ro.observe(row);
// First flight starts when the card is on screen; flights pause while it is off screen
const io=new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;
  if(seen&&!flown){flown=true;if(!calm.matches)boot=setTimeout(start,900)}
  if(seen&&!calm.matches)packAlbum();
  seen?screen():holdFilm();
  if(seen&&fly&&fly.wait){const f=fly;f.wait=false;requestAnimationFrame(t=>{f.last=t;frame(f,t)})}},{threshold:.35});
io.observe($('card'));
return()=>{clearInterval(clock);clearTimeout(boot);clearTimeout(timer);clearTimeout(moving);clearTimeout(filmTimer);root.querySelectorAll('.clip').forEach(drop);if(eye)eye.g.getExtension('WEBGL_lose_context')?.loseContext();if(fly)clearTimeout(fly.to);fly=null;moving=0;ro.disconnect();io.disconnect()};
};

const fonts=()=>{if([...document.fonts].some(f=>/poppins/i.test(f.family))||document.getElementById('fi-fonts'))return;
  const l=document.createElement('link');l.id='fi-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Poppins:ital,wght@0,700;1,700&display=swap';document.head.append(l)};

customElements.define('flying-interns-card',class extends HTMLElement{
  static observedAttributes=['destinations-href','departments-href'];
  connectedCallback(){fonts();const root=this.shadowRoot||this.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style>'+HTML;this.links();this.stop=mount(root,this)}
  disconnectedCallback(){this.stop?.();this.stop=null}
  attributeChangedCallback(){this.links()}
  links(){const r=this.shadowRoot;if(!r||!r.getElementById('toDest'))return;
    r.getElementById('toDest').href=this.getAttribute('destinations-href')||'#destinations';r.getElementById('toDept').href=this.getAttribute('departments-href')||'#departments'}
});
})();
