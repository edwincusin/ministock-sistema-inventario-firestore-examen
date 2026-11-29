import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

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

