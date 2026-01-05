using System.ComponentModel.DataAnnotations;

namespace BackendMedico.Models
{
    public class Medico
    {
        [Key]
        public int Id { get; set; }
        [Required(ErrorMessage = "El nombre es obligatorio")]
        [MaxLength(50)]
        public string Nombre { get; set; }

        [Required(ErrorMessage = "El apellido es obligatorio")]
        [MaxLength(50)]
        public string Apellido { get; set; }

        [Required]
        [EmailAddress(ErrorMessage = "El formato del mail no es valido")]
        public string Email { get; set; }

        [Required(ErrorMessage = "La especialidad es obligatoria")]
        public string Especialidad { get; set; }
    }
}
