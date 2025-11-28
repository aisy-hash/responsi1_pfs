
let dataMahasiswa = [];

const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");

toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-closed");
});

const modal = new bootstrap.Modal(document.getElementById("exampleModal"));
const modalTitle = document.getElementById("exampleModalLabel");

const idField    = document.getElementById("id");
const nimField   = document.getElementById("nim");
const namaField  = document.getElementById("nama");
const prodiField = document.getElementById("prodi");
const emailField = document.getElementById("email");

function renderTable() {
    const tbody = document.querySelector("#dataTable tbody");
    tbody.innerHTML = "";

    dataMahasiswa.forEach((mhs, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.prodi}</td>
                <td>${mhs.email}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editData(${i})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="hapusData(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

document.getElementById("addBtn").addEventListener("click", () => {
    modalTitle.textContent = "Tambah Mahasiswa";

    idField.value = "";
    nimField.value = "";
    namaField.value = "";
    prodiField.value = "";
    emailField.value = "";

    modal.show();
});

document.getElementById("saveBtn").addEventListener("click", () => {
    const id = idField.value;

    const newData = {
        nim: nimField.value,
        nama: namaField.value,
        prodi: prodiField.value,
        email: emailField.value
    };

    if (id === "") {
        
        dataMahasiswa.push(newData);
    } else {
        
        dataMahasiswa[id] = newData;
    }

    renderTable();
    modal.hide();
});

function editData(index) {
    modalTitle.textContent = "Edit Mahasiswa";

    idField.value = index;
    nimField.value = dataMahasiswa[index].nim;
    namaField.value = dataMahasiswa[index].nama;
    prodiField.value = dataMahasiswa[index].prodi;
    emailField.value = dataMahasiswa[index].email;

    modal.show();
}


function hapusData(index) {
    if (confirm("Yakin ingin menghapus data ini?")) {
        dataMahasiswa.splice(index, 1);
        renderTable();
    }
}
