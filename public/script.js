const form = document.getElementById('upload-form');

form.addEventListener('submit', async (event) => {
    const errorMessage = document.getElementById('error-message');
    errorMessage.hidden = true;
    event.preventDefault();
    const response = await fetch('/upload-file', {
        method: 'POST',
        body: new FormData(form)
    });
    if(response.ok) {
        const markdownContent = await response.text();
        document.getElementById('markdown-content').value = markdownContent;
    } else {
        const errorText = await response.text();
        errorMessage.hidden = false;
        errorMessage.textContent = `Error: ${errorText}`;
        errorMessage.style.color = 'red';
        document.getElementById('markdown-content').value = '';
    }

});

const copyButton = document.getElementById('copy-button');
copyButton.addEventListener('click', async () => {
    const markdownContent = document.getElementById('markdown-content');
    await navigator.clipboard.writeText(markdownContent.value);
    alert('Markdown content copied to clipboard!');
})

const downloadButton = document.getElementById('download-button');
downloadButton.addEventListener('click', () => {
    const markdownContent = document.getElementById('markdown-content').value;
    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'output.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});