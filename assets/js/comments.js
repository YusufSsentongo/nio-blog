document.querySelectorAll('.comment-form').forEach(function (form) {
  form.hidden = false;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var subject = form.dataset.subject;
    var body = form.elements.message.value.trim();
    if (!body) { form.elements.message.focus(); return; }
    window.location.href = 'mailto:' + form.dataset.recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
});
