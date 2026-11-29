import { useState } from 'react'
import ProductoForm from './pages/ProductoForm'
import ProductoLista from './componentes/ProductosLista'
import type { Producto } from './services/productosServices';
import ProductoListaPaginacion from './componentes/ProductosListaPaginacion';

function App() {

  const [editarProducto, setEditarProducto] = useState<Producto | null>(null);


  return (
    <div className="app-shell">
      <ProductoForm
        key={editarProducto?.id ?? "Nuevo"}
        productoEditar={editarProducto}
        onGuardado={() => {
          setEditarProducto(null);
        }}
      />
      <ProductoLista
        onEditar={setEditarProducto}
      />
      <ProductoListaPaginacion
        onEditar={setEditarProducto}
      />
    </div>
  )
}

export default App
