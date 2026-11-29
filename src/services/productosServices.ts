import { db } from "../firebase";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";

//FORMA /INTERFAZ DEFINIDA DE UN PRODUCTO
export interface Producto {
    id: string;
    nombre: string;
    categoria:string;
    precio: number;
    stock: number;
    proveedor:{
        nombre:string;
        ciudad:string;
    }
}

// CREAR PRODUCTO
export const crearProducto = async (producto:Omit< Producto, "id">) => {

    const docRef = await addDoc(collection(db, "productos"),producto);
    
    return docRef.id;
};

//OBTENER LISTA PRODCUTOS
export const obtenerProductos=async():Promise<Producto[]>=>{

    const referencia=await getDocs(collection(db,"productos"));

    const productos=referencia.docs.map((doc)=>({
        id:doc.id,
        ...doc.data() // realiza una copia de los campos
    })) as Producto[];

    return productos;
}


//MODIFICAR UN DOCUMENTO MEDIANTE ID
export const actualizarProducto = async (producto:Producto) => {

    const productoRef = doc(db, "productos", producto.id);

        await updateDoc(productoRef, {
        nombre:producto.nombre,
        precio:producto.precio,
        stock:producto.stock,
        categoria:producto.categoria,
        proveedor:{
            nombre:producto.proveedor.nombre,
            ciudad:producto.proveedor.ciudad
        }
    });
}


//ELIMINAR PRODCUTO MEDIANTE ID
export const eliminarProducto = async (id: string) => {
    const productoRef = doc(db, "productos", id);
    await deleteDoc(productoRef);
    alert("Producto elimonado");
}

