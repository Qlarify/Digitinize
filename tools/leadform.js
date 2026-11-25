/* Lead-form fallback: when the form service cannot be reached, offer the visitor
   an email with their own details filled in (nothing is sent until they press send). */
function leadMailto(msg, data){
  var lines = [];
  for (var k in data){ if (data[k] && k !== 'leave_blank') lines.push(k + ': ' + data[k]); }
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var label = {hi: 'इन जानकारियों के साथ ईमेल खोलिए', kn: 'ಈ ವಿವರಗಳೊಂದಿಗೆ ಇಮೇಲ್ ತೆರೆಯಿರಿ'}[lang] || 'Open an email with these details filled in';
  var a = document.createElement('a');
  a.href = 'mailto:info@digitinize.com?subject=' + encodeURIComponent('Website enquiry: ' + (data.source || 'tools')) +
           '&body=' + encodeURIComponent(lines.join('\n'));
  a.textContent = label;
  msg.appendChild(document.createTextNode(' '));
  msg.appendChild(a);
}
