using Microsoft.AspNetCore.Mvc;

namespace TalentTrack_Pro.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Home()
        {
            return View();
        }

        public IActionResult Employee()
        {
            return View();
        }

        public IActionResult Department()
        {
            return View();
        }
    }
}
