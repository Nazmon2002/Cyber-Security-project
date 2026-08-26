function gcd(a, b) {
    if (!b) return a;
    return gcd(b, a % b);
}

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function generatePrime(bits) {
    while (true) {
        let prime = Math.floor(Math.random() * (2 ** bits));
        if (isPrime(prime)) return prime;
    }
}

function modInverse(e, phi) {
    for (let d = 2; d < phi; d++) {
        if ((d * e) % phi === 1) return d;
    }
    return null;
}

function powmod(base, exponent, modulus) {
    let result = 1n;
    base = BigInt(base);
    exponent = BigInt(exponent);
    modulus = BigInt(modulus);
    while (exponent > 0) {
        if (exponent % 2n === 1n) result = (result * base) % modulus;
        exponent = exponent / 2n;
        base = (base * base) % modulus;
    }
    return result;
}

// RSA variables
let e, d, n;

// Generate Keys
function generateKeys() {
    let bits = parseInt(document.getElementById("bits").value) || 8;
    let p = generatePrime(bits);
    let q = generatePrime(bits);
    while (p === q) q = generatePrime(bits);

    n = p * q;
    let phi = (p - 1) * (q - 1);

    e = Math.floor(Math.random() * (phi - 2)) + 2;
    while (gcd(e, phi) !== 1) {
        e = Math.floor(Math.random() * (phi - 2)) + 2;
    }

    d = modInverse(e, phi);

    document.getElementById("keys").innerHTML = `
        <b>p:</b> ${p}, <b>q:</b> ${q}<br>
        <b>n:</b> ${n}<br>
        <b>phi(n):</b> ${phi}<br>
        🔑 <b>Public Key:</b> (${e}, ${n})<br>
        🔐 <b>Private Key:</b> (${d}, ${n})
    `;
}

// Encrypt Text
function encryptText() {
    let text = document.getElementById("plaintext").value;
    if (!e || !n) {
        alert("⚠️ Please generate keys first!");
        return;
    }
    if (!text) {
        alert("⚠️ Enter text to encrypt!");
        return;
    }
    let ciphertext = [];
    for (let char of text) {
        ciphertext.push(powmod(char.charCodeAt(0), e, n));
    }
    document.getElementById("ciphertext").innerText = ciphertext.join(',');
}

// Decrypt Text
function decryptText() {
    let cipherInput = document.getElementById("cipherInput").value;
    let dInput = parseInt(document.getElementById("dInput").value);
    let nInput = parseInt(document.getElementById("nInput").value);

    if (!cipherInput || !dInput || !nInput) {
        alert("⚠️ Enter all decryption values!");
        return;
    }

    let cipherArr = cipherInput.split(',').map(BigInt);
    let decrypted = '';
    for (let c of cipherArr) {
        decrypted += String.fromCharCode(Number(powmod(c, dInput, nInput)));
    }

    document.getElementById("decrypted").innerText = decrypted;
}
