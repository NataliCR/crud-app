import { useState, useEffect } from 'react';

const EMPTY = {
  nombre: '',
  precio: '',
  categoria: '',
  stock: ''
};

export default function ProductoForm({ onGuardar, productoEditar, onCancelar }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(productoEditar || EMPTY);
  }, [productoEditar]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.precio || !form.categoria) {
      alert('Completa los campos obligatorios');
      return;
    }

    onGuardar({
      ...form,
      precio: parseFloat(form.precio),
      stock: parseInt(form.stock) || 0
    });

    setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{productoEditar ? 'Editar Producto' : 'Nuevo Producto'}</h2>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
      />

      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={form.precio}
        onChange={handleChange}
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
      />

      <select
        name="categoria"
        value={form.categoria}
        onChange={handleChange}
      >
        <option value="">Selecciona categoría</option>
        <option>Electrónica</option>
        <option>Periféricos</option>
        <option>Software</option>
        <option>Accesorios</option>
      </select>

      <button type="submit">
        {productoEditar ? 'Actualizar' : 'Crear'}
      </button>

      {productoEditar && (
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
      )}
    </form>
  );
}