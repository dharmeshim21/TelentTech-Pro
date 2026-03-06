using Microsoft.Data.SqlClient;
using System.Configuration;
using TalentTrack_Pro.Models;
using System.Data;
namespace TalentTrack_Pro.Repository
{
    public class EmployeeRepository : IEmployeeRepository
    {
        IConfiguration _conf;
        public EmployeeRepository(IConfiguration conf)
        {
            _conf = conf;
        }

        EmployeeDashboardStats IEmployeeRepository.GetDashboardCounts()
        {
            EmployeeDashboardStats stats= null;
            using (var con = new SqlConnection(_conf.GetConnectionString("DefaultConnection")))
            {
                SqlCommand cmd = new SqlCommand("sp_GetDashboardCounts", con);
                cmd.CommandType = CommandType.StoredProcedure;
                con.Open();
                SqlDataReader reader = cmd.ExecuteReader();

                if(reader.Read())
                {
                    stats = new EmployeeDashboardStats
                    {

                        TotalEmployees = Convert.ToInt32(reader["TotalEmployees"]),
                        ActiveEmployees = Convert.ToInt32(reader["ActiveEmployees"]),
                        TotalDepartments = Convert.ToInt32(reader["TotalDepartments"]),
                        ActiveDepartments = Convert.ToInt32(reader["ActiveDepartments"]),
                    };
                }
                con.Close();
                return stats;
            }
        }

        List<EmployeeViewModel> IEmployeeRepository.GetAllEmployees()
        {
            List<EmployeeViewModel> employees = new List<EmployeeViewModel>();
            using (var con = new SqlConnection(_conf.GetConnectionString("DefaultConnection")))
            {
                SqlCommand cmd = new SqlCommand("sp_GetAllEmployees", con);
                cmd.CommandType = CommandType.StoredProcedure;
                con.Open();
                SqlDataReader reader = cmd.ExecuteReader();
                while(reader.Read())
                {
                    employees.Add(new EmployeeViewModel
                    {
                        EmployeeId = Convert.ToInt32(reader["EmployeeId"]),
                        FirstName = reader["FirstName"].ToString(),
                        LastName = reader["LastName"].ToString(),
                        Email = reader["Email"].ToString(),
                        PhoneNumber = reader["PhoneNumber"].ToString(),
                        DepartmentName = reader["DepartmentName"].ToString(),
                        StateName = reader["StateName"].ToString(),
                        CityName = reader["CityName"].ToString(),
                        SkillName = reader["SkillName"].ToString(),
                        IsActive = Convert.ToBoolean(reader["IsActive"]),
                        JoinDate = Convert.ToDateTime(reader["JoinDate"])
                    });
                }
                return employees;
            }
        }
        string IEmployeeRepository.AddEmployee(Employee employee)
        {
            using (var con = new SqlConnection(_conf.GetConnectionString("DefaultConnection")))
            {
                SqlCommand cmd = new SqlCommand("sp_AddEmployee", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@FirstName", employee.FirstName);
                cmd.Parameters.AddWithValue("@LastName", employee.LastName);
                cmd.Parameters.AddWithValue("@Email", employee.Email);
                cmd.Parameters.AddWithValue("@PhoneNumber", employee.PhoneNumber);
                cmd.Parameters.AddWithValue("@DepartmentId", employee.DepartmentId);
                cmd.Parameters.AddWithValue("@StateId", employee.StateId);
                cmd.Parameters.AddWithValue("@CityId", employee.CityId);
                cmd.Parameters.AddWithValue("@SkillId", employee.SkillId);
                cmd.Parameters.AddWithValue("@IsActive", employee.IsActive);
                cmd.Parameters.AddWithValue("@JoinDate", employee.JoinDate);
                con.Open();
                var res = cmd.ExecuteNonQuery().ToString();
                if(res == "Success")
                {
                    return res;
                }
                else
                {
                    return res;
                }
            }

            
        }

        void IEmployeeRepository.DeleteEmployee(int id)
        {
            throw new NotImplementedException();
        }

        Employee IEmployeeRepository.GetEmployeeById(int id)
        {
            throw new NotImplementedException();
        }

        void IEmployeeRepository.UpdateEmployee(Employee employee)
        {
            throw new NotImplementedException();
        }

    }
}
