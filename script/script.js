function toggleAdditionalMenu() {
    const menu = document.getElementById('additional-options');
    menu.style.display = (menu.style.display === 'none' || menu.style.display === '') ? 'block' : 'none';
}

function hideMenuOnMouseOut() {
    const menu = document.getElementById('additional-options');
    menu.style.display = 'none';
}

function toggleEditPopup() {
    const popup = document.getElementById('edit-profile-popup');
    popup.style.display = popup.style.display === 'flex' ? 'none' : 'flex';
}

function previewProfilePicture(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('profile-picture-preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}
