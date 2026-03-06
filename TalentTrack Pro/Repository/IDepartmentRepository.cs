using TalentTrack_Pro.Models;
namespace TalentTrack_Pro.Repository
{
    public interface IDepartmentRepository
    {
        public List<Department> GetAllDepartments();
        public List<Department> GetActiveDepartments();
        public Department GetDepartmentById(int id);
        public void AddDepartment(Department department);
        public void UpdateDepartment(Department department);
        public void DeleteDepartment(int id);
    }
}
