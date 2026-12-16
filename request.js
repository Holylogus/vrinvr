const field=id=>document.getElementById(id);
const type=new URLSearchParams(location.search).get('tipus');
if(['privat','rendezveny','ceges'].includes(type)) field('type').value=type;
field('request').addEventListener('submit',e=>{
e.preventDefault();
const message=['Szia VRinVR!','','Ajánlatot szeretnék kérni az alábbi eseményre:','Típus: '+field('type').selectedOptions[0].textContent,'Dátum: '+field('date').value,'Játékosok száma: '+field('guests').value,'Helyszín: '+field('place').value,'Egyéb részletek: '+field('notes').value].join('\n');
location.href='mailto:vrinvrmobil@gmail.com?subject='+encodeURIComponent('VRinVR ajánlatkérés')+'&body='+encodeURIComponent(message);
});
