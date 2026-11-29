
import { useEffect, useState } from "react";
import { eliminarProducto, obtenerProductos, obtenerProductosCategoria, type Producto } from "../services/productosServices";


//definicion interface
interface Props {
    onEditar: (Producto: Producto) => void;
}

function ProductoLista({ onEditar }: Props) {

    const [productos, setProductos] = useState<Producto[]>([]);

    const cargarProductos = async () => {
        try {
            const resultado = await obtenerProductos();
            setProductos(resultado);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        }
    };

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

    // CONSULTAR PRODUCTOS POR CATEGORIA
    const manejarFiltrarCategoria = async () => {
        try {
            const resultado = await obtenerProductosCategoria();
            setProductos(resultado);
        } catch (error) {
            console.error("Error al consultar productos:", error);
        }
    };


    return (
        <div>

            <h2>Lista de Productos-Sin Sincronizacion</h2>

            <button onClick={() => cargarProductos()}>
                Mostrar todos
            </button>

            <button onClick={manejarFiltrarCategoria}>
                Filtrar Tecnología
            </button>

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
                                        onClick={() => onEditar(producto)}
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
