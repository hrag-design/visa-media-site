// Visa Media contact form -> your Gmail.
// Paste this into a new project at script.google.com while signed in to your Gmail,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Copy the web app URL and give it to Claude (or paste it into FORM_URL in index.html).

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return reply_({ ok: true }); // hidden spam-trap field

  var clean = function (v, max) { return String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max); };
  var name = clean(p.name, 100);
  var email = clean(p.email, 200);
  var firm = clean(p.firm, 150);
  var country = clean(p.country, 50);
  var question = String(p.question || '').trim().slice(0, 5000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply_({ ok: false, error: 'Please add your name and a valid email.' });
  }

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: email,
    name: 'Visa Media website',
    subject: 'New enquiry from ' + name + (firm ? ' (' + firm + ')' : ''),
    body: 'Name: ' + name + '\nEmail: ' + email + '\nLaw firm: ' + (firm || '-') +
          '\nCountry: ' + (country || '-') + '\n\n' + (question || '(no message)')
  });
  return reply_({ ok: true });
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
