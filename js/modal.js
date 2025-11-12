// Modal system
if (typeof window.canCloseModal === 'undefined') {
    window.canCloseModal = true;
}
if (typeof window.modalZone === 'undefined') {
    window.modalZone = document.createElement('div');
    window.modalZone.id = "modal-zone";
    window.modalZone.style.display = "none";
    window.modalZone.innerHTML = `
    <div class="modal-main w3-ovfl-hide w3-card-4 w3-white w3-round-large w3-animate-opacity">
      <!-- Header -->
      <div id="modal-main-header" class="w3-container w3-black">
        <h5><i class='w3-margin-right fa fa-flag'></i> <b id="modal-main-header-text">Tiêu đề</b></h5>
      </div>
      <!-- Content -->
      <div class="w3-padding">
        <div class="w3-margin-top">
          <div id="modal-main-content">...</div>
        </div>
        <div class="w3-margin-top w3-right" style="height: 48px;" id="modal-main-button-zone">
          <button class="w3-button w3-round-large w3-black"
            onclick="closeModal()">Đóng</button>
        </div>
      </div>
    </div>
`;
    document.body.appendChild(window.modalZone);
}

const openModal = (title, content, showCloseButton) => {
    const modalHeader = document.getElementById("modal-main-header");
    const modalContent = document.getElementById("modal-main-content");
    const modalButtonZone = document.getElementById("modal-main-button-zone");
    const modalHeaderText = document.getElementById("modal-main-header-text");

    // Hiển thị hoặc ẩn nút đóng
    if (showCloseButton) {
        modalButtonZone.style.display = "block";
    } else {
        modalButtonZone.style.display = "none";
    }

    // Hiển thị hoặc ẩn tiêu đề
    if (title != "") {
        modalHeaderText.innerText = title;
        modalHeader.style.display = "block";
    } else {
        modalHeader.style.display = "none";
    }

    // Hiển thị nội dung
    modalContent.innerHTML = content;
    window.modalZone.style.display = "block";
};

const openModalWait = (content) => {
    const textContent = content || "";
    const modalContent = `
        <div class="w3-center">
            <i class="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
            <p>${textContent}</p>
        </div>
    `;
    setModalClose(false);
    openModal("", modalContent, false);
};

const setModalClose = (value) => {
    window.canCloseModal = value;
};

const setModalMinWidth = (value) => {
    const modalMain = document.querySelector('.modal-main');
    modalMain.style.minWidth = value;
};

const closeModal = () => {
    if (!window.canCloseModal) {
        return;
    }
    window.modalZone.style.display = "none";
};

// Bắt sự kiện click vào modalZone để đóng :
if (window.modalZone) {
    window.modalZone.addEventListener('click', (e) => {
        if (e.target === window.modalZone) {
            closeModal();
        }
    });
}