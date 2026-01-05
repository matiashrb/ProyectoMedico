using BackendMedico.Data;
using BackendMedico.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BackendMedico.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicoController : ControllerBase
    {
        //Atributo de contexto de base de datos (accedemos a la db con _context)
        private AppDbContext _context;


        //Constructor CON inyección de dependencias
        public MedicoController(AppDbContext context)
        {
            _context = context;
        }


        //METODOS HTTP (endpoints)
        [HttpGet]


        //Devuelve una lista de <Medico> que obtiene de la base de datos
        public async Task<ActionResult<IEnumerable<Medico>>> GetMedicos() { 
            return await _context.Medicos.ToListAsync(); //espera a que se complete la tarea de obtener la lista de médicos
        }

        [HttpPost]
        public async Task<ActionResult<Medico>> PostMedico(Medico medico)
        {
            _context.Medicos.Add(medico); //Agrega el nuevo médico al contexto de la base de datos
            await _context.SaveChangesAsync(); //Guarda los cambios de forma asíncrona
            return Ok(medico); //Devuelve una respuesta HTTP 200 con el médico agregado
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMedico(int id)
        {
            var medico = await _context.Medicos.FindAsync(id); //buscamos por id en la base de datos, en la tabla Medicos

            if (medico == null)
            {
                return NotFound();
            }

            _context.Medicos.Remove(medico);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutMedico(int id, Medico medico)
        {
            if (id != medico.Id)
            {
                return BadRequest();
            }
            _context.Entry(medico).State = EntityState.Modified; //Marca la entidad medico como modificada en el contexto de la base de datos


            // Guardar los cambios de forma asíncrona con manejo de concurrencia
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Medicos.Any(e => e.Id == id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }
            return NoContent();
        }
    }
}
