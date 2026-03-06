using Microsoft.AspNetCore.Mvc;
using TalentTrack_Pro.Models;
using TalentTrack_Pro.Repository;

namespace TalentTrack_Pro.Controllers
{
    public class DashboardController : Controller
    {
        IEmployeeRepository _employeeRepository;
        IMasterRepository _masterRepository;

        public DashboardController(IEmployeeRepository employeeRepository, IMasterRepository masterRepository)
        {
            _employeeRepository = employeeRepository;
            _masterRepository = masterRepository;
        }

        public async Task<IActionResult> Home()
        {
            var stats = _employeeRepository.GetDashboardCounts();
            return View(stats);
        }

        public IActionResult Employee()
        {
            var employees = _employeeRepository.GetAllEmployees();
            return View(employees);
        }

        [HttpPost]
        public IActionResult Employee(Employee employee)
        {
            var res = _employeeRepository.AddEmployee(employee);
            return View(res);
        }

        public IActionResult Department()
        {
            return View();
        }

        // ========== Master Data API Endpoints ==========

        [HttpGet]
        public IActionResult GetStates()
        {
            var states = _masterRepository.GetStates();
            return Json(states);
        }

        [HttpGet]
        public IActionResult GetCitiesByState(int stateId)
        {
            var cities = _masterRepository.GetCitiesByState(stateId);
            return Json(cities);
        }

        [HttpGet]
        public IActionResult GetSkills()
        {
            var skills = _masterRepository.GetSkills();
            return Json(skills);
        }
    }
}
