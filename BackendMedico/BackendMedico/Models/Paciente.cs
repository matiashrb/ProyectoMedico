using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace BackendMedico.Models
{
    public class Paciente
    {
        public int Id { get; set; }

        [Required]
        [Column(TypeName = "VARCHAR(100)")] // Esto le dice a SQLite/SQLServer que no use TEXT infinito
        public string Nombre { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "VARCHAR(50)")]
        public string ObraSocial { get; set; } = string.Empty;

        // Relaciones
        [Required]
        public int MedicoId { get; set; }

        [JsonIgnore]
        public Medico? Medico { get; set; }
    }
}
