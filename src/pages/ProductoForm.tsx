
import { useState } from "react";
import { crearProducto } from "../services/productosServices";

function ProductoForm() {

    //VARIALES DE ESTADO
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");
    const [proveedorNombre, setProveedorNombre] = useState("");
    const [proveedorCiudad, setProveedorCiudad] = useState("");


    //MANEJAR SUBMIT
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validarCampos()) {
            return;
        }
        try {

            const nuevoProducto = {
                nombre,
                categoria,
                precio: Number(precio),
                stock: Number(stock),
                proveedor: {
                    nombre: proveedorNombre,
                    ciudad: proveedorCiudad
                }
            };

            const id = await crearProducto(nuevoProducto);

            alert("Producto registrado. ID: " + id);

            limpiar();


        } catch (error) {

            console.error("Error: ", error);

        }
    };

    //FUNCION LIMPIAR CAMPOS
    function limpiar() {
        // Limpiar formulario
        setNombre("");
        setCategoria("");
        setPrecio("");
        setStock("");
        setProveedorNombre("");
        setProveedorCiudad("");
    };

    // FUNCION VALIDAR CAMPOS
    function validarCampos(): boolean {

        if (
            !nombre.trim() ||
            !categoria.trim() ||
            !precio.trim() ||
            !stock.trim() ||
            !proveedorNombre.trim() ||
            !proveedorCiudad.trim()
        ) {
            alert("Todos los campos son obligatorios");
            return false;
        }

        return true;
    }

    return (
        <form onSubmit={handleSubmit}>

            <h2>Registrar Producto</h2>

            <label>Nombre:</label>
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <br />

            <label>Categoría:</label>
            <input
                type="text"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
            />

            <br />

            <label>Precio:</label>
            <input
                type="number"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            <br />

            <label>Stock:</label>
            <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />

            <h3>Datos del proveedor</h3>

            <label>Nombre del proveedor:</label>
            <input
                type="text"
                value={proveedorNombre}
                onChange={(e) => setProveedorNombre(e.target.value)}
            />

            <br />

            <label>Ciudad:</label>
            <input
                type="text"
                value={proveedorCiudad}
                onChange={(e) => setProveedorCiudad(e.target.value)}
            />

            <br />

            <button type="submit">
                Guardar Producto
            </button>

        </form>
    );
};

export default ProductoForm;
