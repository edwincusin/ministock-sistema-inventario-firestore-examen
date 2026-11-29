
import { useEffect, useState } from "react";
import { eliminarProducto, obtenerProductos, type Producto } from "../services/productosServices";


//definicion interface
interface Props {
    onEditar: (Producto: Producto) => void;
}

function ProductoLista({ onEditar }: Props) {

    const [productos, setProductos] = useState<Producto[]>([]);


    // CARGAR PRODUCTOS AL INICIAR EL COMPONENTE     
    // OBTENER LISTA DE PRODUCTOS
    useEffect(() => {
    const cargarProductos = async () => {
        try {
            const resultado = await obtenerProductos();
            setProductos(resultado);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        }
    };
    cargarProductos()
    }, []);

    

    return (
        <div>

            <h2>Lista de Productos-Sin Sincronizacion</h2>

            {productos.length === 0 ? (

                <p>No existen productos que mostrar</p>

            ) : (

                <table border={1}>

                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Proveedor</th>
                            <th>Ciudad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {productos.map((producto) => (

                            <tr key={producto.id}>

                                <td>{producto.nombre}</td>
                                <td>{producto.categoria}</td>
                                <td>{producto.precio.toFixed(2)}</td>
                                <td>{producto.stock}</td>
                                <td>{producto.proveedor.nombre}</td>
                                <td>{producto.proveedor.ciudad}</td>

                                <td>

                                    <button
                                        onClick={() =>onEditar(producto) }
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => eliminarProducto(producto.id)     
                                        }
                                    >
                                        Eliminar
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default ProductoLista;
