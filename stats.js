(function () {
  if (location.hostname !== 'kettlebellamsterdam.nl') return;

  var events = [
    ['eversports.nl', 'klik-eversports', 'Klik naar Eversports'],
    ['wa.me', 'klik-whatsapp', 'Klik naar WhatsApp'],
    ['instagram.com/kettlebell.amsterdam', 'klik-instagram', 'Klik naar Instagram'],
    ['calendly.com', 'klik-kennismaking', 'Klik naar kennismaking']
  ];

  events.forEach(function (event) {
    document.querySelectorAll('a[href*="' + event[0] + '"]').forEach(function (link) {
      link.dataset.goatcounterClick = event[1];
      link.dataset.goatcounterTitle = event[2];
    });
  });

  window.goatcounter = { endpoint: 'https://kettlebellamsterdam.goatcounter.com/count' };

  var script = document.createElement('script');
  script.src = 'https://gc.zgo.at/count.v5.js';
  script.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
  script.crossOrigin = 'anonymous';
  document.body.appendChild(script);
})();
