// Initialize CodeMirror editors for syntax highlighting
const htmlEditor = CodeMirror.fromTextArea(document.getElementById('htmlCode'), {
    mode: 'htmlmixed',
    theme: 'dracula',
    lineNumbers: true
});
const cssEditor = CodeMirror.fromTextArea(document.getElementById('cssCode'), {
    mode: 'css',
    theme: 'dracula',
    lineNumbers: true
});
const jsEditor = CodeMirror.fromTextArea(document.getElementById('jsCode'), {
    mode: 'javascript',
    theme: 'dracula',
    lineNumbers: true
});

// Run code on button click
document.getElementById('runBtn').addEventListener('click', function() {
    const html = htmlEditor.getValue();
    const css = cssEditor.getValue();
    const js = jsEditor.getValue();
    
    // Combine into a full HTML document
    const fullCode = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>${css}</style>
        </head>
        <body>
            ${html}
            <script>${js}</script>
        </body>
        </html>
    `;
    
    // Render in iframe
    const preview = document.getElementById('preview');
    const doc = preview.contentDocument || preview.contentWindow.document;
    doc.open();
    doc.write(fullCode);
    doc.close();
});
