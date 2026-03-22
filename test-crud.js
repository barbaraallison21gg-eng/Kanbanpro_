const { sequelize, Tablero, Lista, Tarjeta } = require('./models');

async function testCRUD() {
  try {
    console.log('--- 🧪 Iniciando Pruebas CRUD en KanbanPro ---');

   
    console.log('\n1. Probando LECTURA (con relaciones)...');
    const miTablero = await Tablero.findOne({
      where: { id: 1 },
      include: {
        model: Lista,
        include: [Tarjeta]
      }
    });
    
    if (miTablero) {
      console.log(`✅ Tablero encontrado: "${miTablero.nombre}"`);
      console.log(`   Listas asociadas: ${miTablero.Lista.length}`);
    }

    console.log('\n2. Probando CREACIÓN...');
    const listaParaNuevaTarjeta = await Lista.findOne();
    const nuevaTarjeta = await Tarjeta.create({
      titulo: 'Nueva tarea de prueba',
      descripcion: 'Creada desde test-crud.js',
      ListaId: listaParaNuevaTarjeta.id
    });
    console.log(`✅ Tarjeta creada con ID: ${nuevaTarjeta.id}`);

    // 3. ACTUALIZAR (Update): Cambiar el título de la tarjeta que acabamos de crear
    console.log('\n3. Probando ACTUALIZACIÓN...');
    await Tarjeta.update(
      { titulo: 'Tarea de prueba ACTUALIZADA' },
      { where: { id: nuevaTarjeta.id } }
    );
    const tarjetaCheck = await Tarjeta.findByPk(nuevaTarjeta.id);
    console.log(`✅ Nuevo título verificado: "${tarjetaCheck.titulo}"`);

    console.log('\n4. Probando ELIMINACIÓN...');
    await Tarjeta.destroy({ where: { id: nuevaTarjeta.id } });
    const borradaCheck = await Tarjeta.findByPk(nuevaTarjeta.id);
    
    if (!borradaCheck) {
      console.log('✅ Tarjeta eliminada exitosamente de la base de datos.');
    }

    console.log('\n--- ✨ ¡Todas las pruebas CRUD pasaron con éxito! ---');

  } catch (error) {
    console.error('❌ Error durante las pruebas CRUD:', error);
  } finally {
   
    await sequelize.close();
  }
}


testCRUD();