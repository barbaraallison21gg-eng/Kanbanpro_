const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require('./models');

const seed = async () => {
  try {
   
    await sequelize.sync({ force: true });

    const user1 = await Usuario.create({ nombre: 'David PM', email: 'david@kanban.com' });
    const tablero1 = await Tablero.create({ nombre: 'Sprint 2: Backend', UsuarioId: user1.id });
    const lista1 = await Lista.create({ nombre: 'Por hacer', TableroId: tablero1.id });
    await Tarjeta.create({ titulo: 'Configurar Sequelize', ListaId: lista1.id });

    console.log("✅ Base de datos poblada exitosamente");
    process.exit();
  } catch (error) {
    console.error("❌ Error en el seeding:", error);
    process.exit(1);
  }
};

seed();