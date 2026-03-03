using Microsoft.AspNetCore.Mvc;

namespace TalentTrack_Pro.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Login()
        {
            return View();
        }
    }
}
