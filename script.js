function showMessage() {
    const messageElement = document.getElementById('message');
    const messages = [
        'Hello from CI/CD! 🚀',
        'Pipeline berhasil jalan! ✅',
        'GitHub Actions is awesome! 🤖',
        'Continuous Integration rocks! ⚡',
        'Deployment sukses! 🎉'
    ];
    
    // Pilih pesan random
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    messageElement.innerHTML = randomMessage;
    
    // Animasi sederhana
    messageElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        messageElement.style.transform = 'scale(1)';
    }, 200);
}

// Tambah pesan selamat datang di console
console.log('🚀 CI/CD Project is ready!');
console.log('📁 File struktur:');
console.log('  ├── index.html');
console.log('  ├── style.css');
console.log('  ├── script.js');
console.log('  └── .github/workflows/ci.yml');