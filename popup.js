document.getElementById('extract').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: extractEmailsFromPage,
  }, (injectionResults) => {
    const emails = injectionResults[0].result;
    document.getElementById('emails').textContent = emails.length ? emails.join('\n') : 'No emails found.';
  });
});

function extractEmailsFromPage() {
  const bodyText = document.body.innerText;
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
  const matches = bodyText.match(emailRegex) || [];
  const uniqueEmails = [...new Set(matches)];
  return uniqueEmails;
}
