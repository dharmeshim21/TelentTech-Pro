using System;
using System.Collections.Generic;

namespace TalentTrack_Pro.Models;

public partial class Employee
{
    public int EmployeeId { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string PhoneNumber { get; set; } = null!;

    public int DepartmentId { get; set; }

    public int StateId { get; set; }

    public int CityId { get; set; }

    public int SkillId { get; set; }

    public bool IsActive { get; set; }

    public DateTime JoinDate { get; set; }

    public virtual City City { get; set; } = null!;

    public virtual Department Department { get; set; } = null!;

    public virtual Skill Skill { get; set; } = null!;

    public virtual State State { get; set; } = null!;
}
