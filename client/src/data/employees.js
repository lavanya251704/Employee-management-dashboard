const employees = [
  { id: 1, firstName: "Aarav", lastName: "Sharma", department: "Engineering", position: "Frontend Developer", status: "Active" },
  { id: 2, firstName: "Maya", lastName: "Patel", department: "Design", position: "UI/UX Designer", status: "Active" },
  { id: 3, firstName: "Rohan", lastName: "Kumar", department: "Engineering", position: "Backend Developer", status: "Active" },
  { id: 4, firstName: "Ananya", lastName: "Singh", department: "Human Resources", position: "HR Manager", status: "Active" },
  { id: 5, firstName: "Vikram", lastName: "Reddy", department: "Sales", position: "Sales Executive", status: "Inactive" },
  { id: 6, firstName: "Priya", lastName: "Nair", department: "Marketing", position: "Marketing Specialist", status: "Active" },
  { id: 7, firstName: "Arjun", lastName: "Mehta", department: "Engineering", position: "DevOps Engineer", status: "Active" },
  { id: 8, firstName: "Sneha", lastName: "Iyer", department: "Finance", position: "Financial Analyst", status: "Active" },
  { id: 9, firstName: "Karan", lastName: "Joshi", department: "Sales", position: "Account Manager", status: "Active" },
  { id: 10, firstName: "Diya", lastName: "Gupta", department: "Design", position: "Product Designer", status: "Inactive" },
  { id: 11, firstName: "Rahul", lastName: "Verma", department: "Engineering", position: "QA Engineer", status: "Active" },
  { id: 12, firstName: "Nisha", lastName: "Kapoor", department: "Human Resources", position: "Talent Acquisition Specialist", status: "Active" },
  { id: 13, firstName: "Aditya", lastName: "Das", department: "Finance", position: "Payroll Analyst", status: "Active" },
  { id: 14, firstName: "Kavya", lastName: "Rao", department: "Marketing", position: "Content Strategist", status: "Active" },
  { id: 15, firstName: "Siddharth", lastName: "Mishra", department: "Engineering", position: "Mobile Developer", status: "Inactive" },
  { id: 16, firstName: "Meera", lastName: "Chowdhury", department: "Sales", position: "Sales Manager", status: "Active" },
  { id: 17, firstName: "Neeraj", lastName: "Malhotra", department: "Engineering", position: "Data Engineer", status: "Active" },
  { id: 18, firstName: "Ishita", lastName: "Sen", department: "Design", position: "Graphic Designer", status: "Active" },
  { id: 19, firstName: "Varun", lastName: "Bhat", department: "Finance", position: "Finance Manager", status: "Active" },
  { id: 20, firstName: "Tanvi", lastName: "Kulkarni", department: "Human Resources", position: "People Operations Specialist", status: "Inactive" },
  { id: 21, firstName: "Nikhil", lastName: "Jain", department: "Marketing", position: "SEO Analyst", status: "Active" },
  { id: 22, firstName: "Riya", lastName: "Bose", department: "Engineering", position: "Software Engineer", status: "Active" },
  { id: 23, firstName: "Manish", lastName: "Saxena", department: "Sales", position: "Business Development Executive", status: "Active" },
  { id: 24, firstName: "Aisha", lastName: "Khan", department: "Human Resources", position: "HR Business Partner", status: "Active" },
  { id: 25, firstName: "Dev", lastName: "Thakur", department: "Engineering", position: "Cloud Engineer", status: "Inactive" },
  { id: 26, firstName: "Pooja", lastName: "Shah", department: "Finance", position: "Accounts Executive", status: "Active" },
  { id: 27, firstName: "Sameer", lastName: "Pillai", department: "Marketing", position: "Brand Manager", status: "Active" },
  { id: 28, firstName: "Lavanya", lastName: "R", department: "Engineering", position: "Full Stack Developer", status: "Active" },
  { id: 29, firstName: "Harish", lastName: "Naidu", department: "Sales", position: "Sales Development Representative", status: "Inactive" },
  { id: 30, firstName: "Zoya", lastName: "Shaikh", department: "Design", position: "Design Lead", status: "Active" },
  { id: 31, firstName: "Abhishek", lastName: "Pandey", department: "Engineering", position: "Security Engineer", status: "Active" },
  { id: 32, firstName: "Shreya", lastName: "Ghosh", department: "Human Resources", position: "HR Executive", status: "Active" },
  { id: 33, firstName: "Yash", lastName: "Agarwal", department: "Finance", position: "Controller", status: "Active" },
  { id: 34, firstName: "Sana", lastName: "Ali", department: "Marketing", position: "Social Media Manager", status: "Inactive" },
  { id: 35, firstName: "Gaurav", lastName: "Chauhan", department: "Engineering", position: "Engineering Manager", status: "Active" }
].map((employee) => {
  const emailName = `${employee.firstName}.${employee.lastName}`
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, "");
  const joiningYear = 2021 + (employee.id % 5);
  const joiningMonth = String(((employee.id * 7) % 12) + 1).padStart(2, "0");
  const joiningDay = String(((employee.id * 11) % 28) + 1).padStart(2, "0");

  return {
    ...employee,
    email: `${emailName}@peopledesk.example`,
    phone: `+1-555-${String(1000 + employee.id).padStart(4, "0")}`,
    joiningDate: `${joiningYear}-${joiningMonth}-${joiningDay}`
  };
});

export default employees;