using EMS.Entity;
using EMS.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EMS.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentController : ControllerBase
    {
        private readonly IRepository<Department> _departmentRepository;
        public DepartmentController(IRepository<Department> departmentRepository)
        {
            _departmentRepository = departmentRepository;
        }
        [HttpPost]
        public async Task<IActionResult> AddDepartment([FromBody]Department model)
        {
            await _departmentRepository.AddAsync(model);
            await _departmentRepository.SaveChangesAsync();
            return Ok();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDepartment([FromRoute] int id,[FromBody] Department model)
            {
            var department = await _departmentRepository.FindByIdAsync(id);
            department.Name = model.Name;
            _departmentRepository.Update(model);
            await _departmentRepository.SaveChangesAsync();
            return Ok();
        }
        [HttpGet]
        public async Task<IActionResult> GetAllDepartment()
        {
            var list = await _departmentRepository.GetAll();
            return Ok(list);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartment([FromRoute] int id)
        {
            await _departmentRepository.DeleteAsync(id);
            await _departmentRepository.SaveChangesAsync();
            return Ok();
        }
    }
}
