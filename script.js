var map = L.map('map').setView([8.228, 124.2452], 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
let zones =[
    {
        name: "Zone 1",
        lat: 8.23239643793058,
        lon: 124.2453598890934, 
        color: 'yellow',
        radius: 150

    },
    {
        name: "Zone 2",
        lat: 8.230294012824977,
        lon:  124.24954413556479,
        color: 'green',
        radius: 150
    },  
      

]
let locations = [
    {
        name: "my mall",
        lat: 8.231037295718776,
        lon: 124.24229144237259
},
  {
        name: "akong unitop",
        lat: 8.229083520707318,
        lon: 124.2383217732027
},
 {
        name: "my hardware",
        lat: 8.234265250683755,
        lon: 124.24186228880953
},
{
        name: "akong jollibee",
        lat: 8.228000445608004,  
        lon: 124.23997401371982  
},
{
        name: "city high",
        lat: 8.225409548120597,
        lon: 124.2394804873019
},
];
locations.forEach(function(location) {
    L.marker([location.lat, location.lon]).addTo(map)
        .bindPopup(location.name)
        .openPopup();
}); 
zones.forEach(function(zone) {
    L.circle([zone.lat, zone.lon], {
        color: zone.color,radius: zone.radius,
        fillColor: zone.color,
        fillOpacity: 0.5,
    }).addTo(map).bindPopup(zone.name);});