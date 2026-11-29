
import { useState } from "react";
import { actualizarProducto, crearProducto, type Producto } from "../services/productosServices";


interface Props {
    productoEditar: Producto | null;
    onGuardado: () => void;
}
function ProductoForm({ productoEditar, onGuardado }: Props) {

    // VARIABLES DE ESTADO
    const [nombre, setNombre] = useState(productoEditar?.nombre ?? "");
    const [categoria, setCategoria] = useState(productoEditar?.categoria ?? "");
    const [precio, setPrecio] = useState(productoEditar?.precio.toString() ?? "");
    const [stock, setStock] = useState(productoEditar?.stock.toString() ?? "");
    const [proveedorNombre, setProveedorNombre] = useState(productoEditar?.proveedor.nombre ?? "");
    const [proveedorCiudad, setProveedorCiudad] = useState(productoEditar?.proveedor.ciudad ?? "");


    //MANEJAR SUBMIT // GUARDAR PRUDUCTO // EDITAR PRODUCTO
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validarCampos()) {
            return;
        }
        try {


            if (productoEditar) {
                const modificarProducto = {
                    id: productoEditar.id,
                    nombre,
                    categoria,
                    precio: Number(precio),
                    stock: Number(stock),
                    proveedor: {
                        nombre: proveedorNombre,
                        ciudad: proveedorCiudad
                    }
                };
                await actualizarProducto(modificarProducto);
                alert("Producto modificado con ID: " + productoEditar.id);
                
            } else {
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
            }

            limpiar();
            onGuardado();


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

            <button type="submit" className="boton">
                {productoEditar ? "Actualizar" : "Registrar"}
            </button>

        </form>
    );
};

export default ProductoForm;
