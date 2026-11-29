import { db } from "../firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";

//FORMA /INTERFAZ DEFINIDA DE UN PRODUCTO
export interface Producto {
    id?: string;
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
