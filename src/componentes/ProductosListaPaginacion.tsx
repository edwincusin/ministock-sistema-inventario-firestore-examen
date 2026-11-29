
import { useEffect, useState } from "react";
import { eliminarProducto, escucharProductosPaginados, TAMANIO_PAGINA, type Producto } from "../services/productosServices";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";


//definicion interface
interface Props {
    onEditar: (Producto: Producto) => void;
}

type Cursor = QueryDocumentSnapshot<DocumentData> | undefined;

function ProductoListaPaginacion({ onEditar }: Props) {

    const [productos, setProductos] = useState<Producto[]>([]);
    const [ultimoDocumento, setUltimoDocumento] = useState<Cursor>(undefined);
    const [cursores, setCursores] = useState<Cursor[]>([]);
    const [numeroPagina, setNumeroPagina] = useState(0);
    const [hayMas, setHayMas] = useState(true);

    // ESCUCHAR PRODUCTOS EN TIEMPO REAL
    useEffect(() => {

        const cursorActual = cursores[numeroPagina - 1];

        const unsubscribe = escucharProductosPaginados(
            (productos, cursor) => {

                setProductos(productos);
                setUltimoDocumento(cursor);

                setHayMas(productos.length === TAMANIO_PAGINA);

            },
            cursorActual,
            (error) => {
                console.error("Error:", error);
            }
        );

        // CANCELAR ESCUCHA ANTERIOR
        return () => unsubscribe();

    }, [numeroPagina, cursores]);


    // SIGUIENTE PÁGINA
    const siguientePagina = () => {

        if (!ultimoDocumento || !hayMas) return;
        setCursores([...cursores, ultimoDocumento]);
        setNumeroPagina(numeroPagina + 1);

    };


    // PÁGINA ANTERIOR
    const regresarPagina = () => {

        if (numeroPagina <= 1) return;
        setCursores(cursores.slice(0, -1));
        setNumeroPagina(numeroPagina - 1);

    };


    // MENEJAR ELIMINAR PRODUCTO
    const manejarEliminar = async (id: string) => {

        const confirmar = window.confirm(
            "¿Está seguro de eliminar este producto?"
        );

        if (!confirmar) return;

        try {

            await eliminarProducto(id);
            alert("Producto eliminado correctamente");
        } catch (error) {
            console.error("Error al eliminar:", error);
        }

    };


    return (
        <div>
            <h2>Lista de productos paginada</h2>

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
                                    <button onClick={() => onEditar(producto)}>Editar</button>
                                    <button onClick={() => manejarEliminar(producto.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <div>
                <button type="button" onClick={regresarPagina} disabled={numeroPagina <= 1}>
                    « Anterior
                </button>
                <span> Página {numeroPagina} </span>
                <button type="button" onClick={siguientePagina} disabled={!hayMas}>
                    Siguiente »
                </button>
            </div>
        </div>
    );
}

export default ProductoListaPaginacion;

