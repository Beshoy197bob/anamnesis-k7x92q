self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});

self.addEventListener("push",function(e){
  var d={};try{d=e.data.json()}catch(_){}
  e.waitUntil(self.registration.showNotification(d.title||"Anamnesis",{
    body:d.body||"A new memory ✠",
    icon:"icon-192.png",
    badge:"favicon-32.png",
    data:{url:"./"}
  }));
});

self.addEventListener("notificationclick",function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){if("focus" in list[i])return list[i].focus()}
    return self.clients.openWindow("./")
  }));
});
