/* =====================================================================
   PRESTIGIA — envoi des formulaires (devis, contact pro, partenaire)

   Sur le site en ligne (Netlify) : la demande part directement, sans ouvrir la messagerie du client
   (Netlify Forms : chaque <form> porte data-netlify="true", un champ caché form-name et un piège à robots
   bot-field). Netlify envoie ensuite la demande par e-mail à info@prestigia.vip ; le champ caché « subject »
   devient l'objet de cet e-mail, et « recapitulatif » reprend la demande en clair.
   Puis le client arrive sur la page de confirmation (attribut action du formulaire : merci.html?type=…).

   Si l'envoi échoue (réseau, formulaires pas encore activés dans Netlify) : repli sur l'ancien système,
   un e-mail pré-rempli s'ouvre vers info@prestigia.vip, pour ne perdre aucune demande.
   En aperçu local (localhost, adresse 192.168…, fichier) : rien n'est envoyé, on montre la page de confirmation.
   ===================================================================== */
window.prestigiaEnvoyer = function(form, subject, body){
  var put = function(name, v){ var el = form.querySelector('[name="' + name + '"]'); if (el) el.value = v; };
  put('subject', subject);
  put('recapitulatif', body);
  var merci = form.getAttribute('action') || 'merci.html';
  var mailto = 'mailto:info@prestigia.vip?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  var h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) {
    location.href = merci;
    return;
  }
  var btn = form.querySelector('[type="submit"]');
  if (btn) btn.disabled = true;
  fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(new FormData(form)).toString()
  }).then(function(r){
    if (!r.ok) throw new Error(r.status);
    location.href = merci;
  }).catch(function(){
    if (btn) btn.disabled = false;
    location.href = mailto;
  });
};
