using System.ComponentModel.DataAnnotations;

namespace BackendMedico.DTOs
{
    public class PacienteCrearDto
    {
        [Required(ErrorMessage = "El nombre es obligatorio")]
        [StringLength(100, MinimumLength = 2, ErrorMessage = "El nombre debe tener entre 2 y 100 caracteres")]
        public string Nombre { get; set; } = string.Empty;

        [Required(ErrorMessage = "La obra social es obligatoria")]
        [StringLength(50, MinimumLength = 2, ErrorMessage = "La obra social debe tener entre 2 y 50 caracteres")]
        public string ObraSocial { get; set; } = string.Empty;

        [Required(ErrorMessage = "El ID del médico es obligatorio")]
        [Range(1, int.MaxValue, ErrorMessage = "El ID del médico debe ser un número positivo")]
        public int MedicoId { get; set; } // sabemos que medico atiende al paciente
    }
}
