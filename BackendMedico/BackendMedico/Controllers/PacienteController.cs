using BackendMedico.Data;
using BackendMedico.DTOs;
using BackendMedico.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BackendMedico.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PacienteController : ControllerBase
    {

        private AppDbContext _context;

        public PacienteController(AppDbContext context)
        {
            _context = context;
        }

        //METODOS HTTP (endpoints)
        [HttpGet("por-medico/{medicoId}")]
        public async Task<ActionResult<IEnumerable<Paciente>>> GetPorMedico(int medicoId)
        {
            return await _context.Pacientes.Where(p=> p.MedicoId == medicoId).ToListAsync();  //filtramos usando where para traer los q coincidan
        }

        [HttpPost]
        public async Task<ActionResult<Paciente>> Post(PacienteCrearDto dto)
        {
            var medicoExiste = await _context.Medicos.AnyAsync(m => m.Id == dto.MedicoId);

            if (!medicoExiste)
            {
                return BadRequest("El médico asociado no existe.");
            }

            var paciente = new Paciente
            {
                Nombre = dto.Nombre,
                ObraSocial = dto.ObraSocial,
                MedicoId = dto.MedicoId
            };
            _context.Pacientes.Add(paciente);
            await _context.SaveChangesAsync();
            return Ok(paciente);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var paciente = await _context.Pacientes.FindAsync(id);
            if (paciente == null)
            {
                return NotFound();
            }
            _context.Pacientes.Remove(paciente);
            await _context.SaveChangesAsync();
            return NoContent();
        }

    }
}
