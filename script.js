
// Efek notifikasi saat media ditambahkan
function showNotification(message) {
    const notification = document.createElement("div");

    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        background: #2563eb;
        color: white;
        padding: 15px 22px;
        border-radius: 12px;
        box-shadow: 0 5px 20px #0002;
        z-index: 9999;
        font-size: 13px;
        animation: fadeIn 0.4s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Notifikasi ketika media berhasil ditambahkan
const originalAddFiles = addFiles;

addFiles = function(fileList) {
    const before = mediaFiles.length;

    originalAddFiles(fileList);

    const added = mediaFiles.length - before;

    if (added > 0) {
        showNotification(
            added + " file multimedia berhasil ditambahkan!"
        );
    }
};

