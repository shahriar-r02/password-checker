const input = document.getElementById('passwordInput');
const bars = [document.getElementById('b1'), document.getElementById('b2'), document.getElementById('b3'), document.getElementById('b4')];
const label = document.getElementById('strengthLabel');
const scoreNum = document.getElementById('scoreNum');

const checks = {
    length: document.getElementById('c-length'),
    upper: document.getElementById('c-upper'),
    lower: document.getElementById('c-lower'),
    number: document.getElementById('c-number'),
    special: document.getElementById('c-special'),
    long: document.getElementById('c-long'),
};

function toggleVisibility() {
    input.type = input.type === 'password' ? 'text' : 'password';
}

function analyze(pw) {
    const rules = {
        length: pw.length >= 8,
        upper: /[A-Z]/.test(pw),
        lower: /[a-z]/.test(pw),
        number: /[0-9]/.test(pw),
        special: /[^A-Za-z0-9]/.test(pw),
        long: pw.length >= 12,
    };

    Object.keys(rules).forEach(k => {
        checks[k].classList.toggle('passed', rules[k]);
    });

    const passed = Object.values(rules).filter(Boolean).length;
    const score = Math.round((passed / 6) * 100);

    let level = 0;
    let color = 'var(--muted)';
    let text = '— waiting for input';

    if (pw.length === 0) {
        level = 0;
        color = 'var(--muted)';
        text = '— waiting for input';
    } else if (passed <= 2) {
        level = 1;
        color = 'var(--weak)';
        text = '⚠ WEAK — easily cracked';
    } else if (passed <= 3) {
        level = 2;
        color = 'var(--fair)';
        text = '~ FAIR — could be stronger';
    } else if (passed <= 4) {
        level = 3;
        color = 'var(--good)';
        text = '✓ GOOD — decent protection';
    } else {
        level = 4;
        color = 'var(--strong)';
        text = '✦ STRONG — well secured';
    }

    bars.forEach((bar, i) => {
        bar.className = 'bar';
        if (i < level) {
            const cls = ['', 'weak', 'fair', 'good', 'strong'][level];
            bar.classList.add('active', cls);
        }
    });

    label.textContent = text;
    label.style.color = color;
    scoreNum.textContent = pw.length === 0 ? '0' : score;
    scoreNum.style.color = color;
}

input.addEventListener('input', () => analyze(input.value));