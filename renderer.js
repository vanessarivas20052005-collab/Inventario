const { jsPDF } = require("jspdf");

const codigo = document.getElementById('codigo');
const producto = document.getElementById('producto');
const precio = document.getElementById('precio');
const cantidad = document.getElementById('cantidad');
const categoria = document.getElementById('categoria');

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnPDF = document.getElementById('btnPDF');

const tablaProductos = document.getElementById('tablaProductos');
const totalInventario = document.getElementById('totalInventario');

let productos = [];
let indiceEditar = null;

btnGuardar.addEventListener('click', guardarProducto);
btnLimpiar.addEventListener('click', limpiarCampos);
btnPDF.addEventListener('click', generarPDF);

function guardarProducto() {

    if (
        codigo.value.trim() === '' ||
        producto.value.trim() === '' ||
        precio.value.trim() === '' ||
        cantidad.value.trim() === '' ||
        categoria.value === ''
    ) {
        alert('Complete todos los campos');
        return;
    }

    if (
        Number(precio.value) <= 0 ||
        Number(cantidad.value) <= 0
    ) {
        alert('Precio y cantidad deben ser mayores a cero');
        return;
    }

    const nuevoProducto = {
        codigo: codigo.value,
        producto: producto.value,
        categoria: categoria.value,
        precio: Number(precio.value),
        cantidad: Number(cantidad.value)
    };

    if (indiceEditar === null) {
        productos.push(nuevoProducto);
    } else {
        productos[indiceEditar] = nuevoProducto;
        indiceEditar = null;
        btnGuardar.textContent = 'Guardar Producto';
    }

    mostrarProductos();
    limpiarCampos();
}

function mostrarProductos() {

    tablaProductos.innerHTML = '';

    let suma = 0;

    productos.forEach((item, index) => {

        const total = item.precio * item.cantidad;
        suma += total;

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.codigo}</td>
            <td>${item.producto}</td>
            <td>${item.categoria}</td>
            <td>${item.precio.toFixed(2)}</td>
            <td>${item.cantidad}</td>
            <td>${total.toFixed(2)}</td>
            <td>
                <button onclick="editarProducto(${index})">Editar</button>
                <button onclick="eliminarProducto(${index})">Eliminar</button>
            </td>
        `;

        tablaProductos.appendChild(fila);
    });

    totalInventario.textContent = suma.toFixed(2);
}

function editarProducto(index) {

    const item = productos[index];

    codigo.value = item.codigo;
    producto.value = item.producto;
    categoria.value = item.categoria;
    precio.value = item.precio;
    cantidad.value = item.cantidad;

    indiceEditar = index;

    btnGuardar.textContent = 'Actualizar Producto';
}

function eliminarProducto(index) {

    if (confirm('¿Desea eliminar este producto?')) {
        productos.splice(index, 1);
        mostrarProductos();
    }
}

function limpiarCampos() {

    codigo.value = '';
    producto.value = '';
    categoria.value = '';
    precio.value = '';
    cantidad.value = '';

    indiceEditar = null;

    btnGuardar.textContent = 'Guardar Producto';
}

window.editarProducto = editarProducto;
window.eliminarProducto = eliminarProducto;

function generarPDF() {

    if (productos.length === 0) {
        alert('No hay productos para exportar');
        return;
    }

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("REPORTE DE INVENTARIO", 20, 20);

    let y = 40;

    productos.forEach((item) => {

        const total = item.precio * item.cantidad;

        doc.text(
            `${item.codigo} | ${item.producto} | ${item.categoria} | Cant: ${item.cantidad} | L.${total.toFixed(2)}`,
            10,
            y
        );

        y += 10;

        if (y > 270) {
            doc.addPage();
            y = 20;
        }
    });

    y += 10;

    doc.text(
        `TOTAL INVENTARIO: L. ${totalInventario.textContent}`,
        10,
        y
    );

    doc.save("Inventario.pdf");
}