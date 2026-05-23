import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductoForm from './components/ProductoForm';
import ProductoList from './components/ProductoList';

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditar, setProductoEditar] = useState(null);

  // Cargar productos
  const cargar = async () => {
    try {
      const res = await axios.get(`${API}/productos`);
      setProductos(res.data);
    } catch (error) {
      console.error('Error al cargar productos');
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // Guardar (crear o actualizar)
  const guardar = async (form) => {
    try {
      if (productoEditar) {
        await axios.put(`${API}/productos/${productoEditar.id}`, form);
        setProductoEditar(null);
      } else {
        await axios.post(`${API}/productos`, form);
      }
      cargar();
    } catch (error) {
      console.error('Error al guardar');
    }
  };

  // Eliminar
  const eliminar = async (id) => {
    if (!confirm('¿Eliminar producto?')) return;
    try {
      await axios.delete(`${API}/productos/${id}`);
      cargar();
    } catch (error) {
      console.error('Error al eliminar');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Gestión de Productos</h1>

      <ProductoForm
        onGuardar={guardar}
        productoEditar={productoEditar}
        onCancelar={() => setProductoEditar(null)}
      />

      <ProductoList
        productos={productos}
        onEditar={setProductoEditar}
        onEliminar={eliminar}
      />
    </div>
  );
}