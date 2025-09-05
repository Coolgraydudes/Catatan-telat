const input = document.getElementById('input');
const sebabNya = document.getElementById('input-sebab');
const addBtn = document.getElementById('add-btn');
const listNya = document.getElementById('list-nya');

// let catat = [
//     {id: 1, title: "Fulan", desc: "Telat Sholat maghrib"},
//     {id: 2, title: "Fulan", desc: "Tidak sholat berjamaah (Ashar)"},
//     {id: 3, title: "Fulan", desc: "Ngumpet di tangga darurat (Shubuh)"},
// ];

let catat = JSON.parse(localStorage.getItem('catat')) || [];

function saveCatat() {
    localStorage.setItem('catat', JSON.stringify(catat));
}


function renderCatatan() {
    listNya.innerHTML = '';

    catat.forEach(item => {
        const li = document.createElement('li');
        li.className = 'catat-item';

        li.innerHTML = `
            <div>
                <strong>${item.title}</strong><br>
                <small>${item.desc}</small>
            </div>
            <div>
                <button class="edit-btn" data-id="${item.id}">Edit</button>
                <button class="delete-btn" data-id="${item.id}">Hapus</button>
            </div>
        `;

        listNya.appendChild(li);
    });
}

renderCatatan();

addBtn.addEventListener('click', () => {
    const titleText = input.value.trim();
    const descText = sebabNya.value.trim();

    if (titleText !== '' && descText !== '') {
        const newCatat = {
            id: Date.now(),
            title: titleText,
            desc: descText
        };

        catat.push(newCatat);
        saveCatat();

        input.value = '';
        sebabNya.value = '';

        renderCatatan();
    } else {
        alert('Judul dan deskripsi tidak boleh kosong!');
    }
});


listNya.addEventListener('click', (event) => {
    const target = event.target;

    if (target.classList.contains('delete-btn')) {
        const idToDelete = parseInt(target.getAttribute('data-id'));
        catat = catat.filter(item => item.id !== idToDelete);
        saveCatat();
        renderCatatan();
    }

    if (target.classList.contains('edit-btn')) {
        const idToEdit = parseInt(target.getAttribute('data-id'));
        const itemToEdit = catat.find(item => item.id === idToEdit);

        const newTitle = prompt('Edit Nama', itemToEdit.title);
        const newDesc = prompt('Kenapa dia?', itemToEdit.desc);


    if (newTitle && newDesc) {
        itemToEdit.title = newTitle.trim();
        itemToEdit.desc = newDesc.trim();
        saveCatat();
        renderCatatan();
    }
        
    }
})