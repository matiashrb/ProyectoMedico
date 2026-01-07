using BackendMedico.Models;
using Microsoft.EntityFrameworkCore;

namespace BackendMedico.Data
{
    // Contexto de la base de datos para la aplicación médica (DbContext para hablar con la base de datos)
    public class AppDbContext : DbContext
    {
        //constructor
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Representa la tabla de médicos en la base de datos
        public DbSet<Medico> Medicos { get; set; }
        public DbSet<Paciente> Pacientes { get; set; }
    }
}
