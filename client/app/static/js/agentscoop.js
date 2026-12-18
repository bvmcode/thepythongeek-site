// Replay the example locally. The site never starts a Python process for a visitor.
const replay = document.getElementById('replay');
const steps = [...document.querySelectorAll('#trace [data-ms]')];
const summary = document.querySelector('#trace .trace-summary');
let timer;

function showStep(index) {
    const current = steps[index];
    steps.forEach((step, i) => {
        step.classList.toggle('trace-running', i === index);
        step.classList.toggle('trace-waiting', i > index);
    });
    summary.classList.toggle('trace-waiting', Boolean(current));
    replay.querySelector('span').textContent = current ? 'Finish' : 'Replay';
    if (current) {
        timer = setTimeout(() => showStep(index + 1), Number(current.dataset.ms));
    } else {
        timer = undefined;
    }
}

replay.hidden = false;
replay.addEventListener('click', () => {
    clearTimeout(timer);
    showStep(timer ? steps.length : 0);
});

document.querySelectorAll('a[href="#run-example"]').forEach((link) => {
    link.addEventListener('click', () => {
        document.getElementById('run-example').open = true;
    });
});

document.querySelectorAll('.snippet').forEach((snippet) => {
    const button = snippet.querySelector('button');
    const label = button.querySelector('span');
    const code = snippet.querySelector('code');
    let reset;
    button.hidden = false;
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(code.textContent);
            label.textContent = 'Copied!';
        } catch {
            window.getSelection().selectAllChildren(code);
            label.textContent = 'Text selected';
        }
        clearTimeout(reset);
        reset = setTimeout(() => { label.textContent = 'Copy'; }, 2000);
    });
});
