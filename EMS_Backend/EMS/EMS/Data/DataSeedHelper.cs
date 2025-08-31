using EMS.Entity;

namespace EMS.Data
{
    public class DataSeedHelper
    {
        private readonly ApplicationDbContext _dbContext;

        public DataSeedHelper(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public void InsertData()
        {
            if (!_dbContext.Employees.Any())
            {
                _dbContext.Employees.Add(new Employee { Name = "Employee1" });
                _dbContext.Employees.Add(new Employee { Name = "Employee2" });
            } 
            _dbContext.SaveChanges();
        }
    }
}
