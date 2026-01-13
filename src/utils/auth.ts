export interface Employee {
  login: string;
  password: string;
}

export const employees: Employee[] = [
  { login: "user1", password: "pass1" },
  { login: "user2", password: "pass2" },
  { login: "user3", password: "pass3" },
  { login: "user4", password: "pass4" },
];

const SESSION_KEY = "employee_session";

export const authenticate = (login: string, password: string): boolean => {
  const employee = employees.find(
    (emp) => emp.login === login && emp.password === password
  );
  
  if (employee) {
    sessionStorage.setItem(SESSION_KEY, "authenticated");
    return true;
  }
  
  return false;
};

export const isAuthenticated = (): boolean => {
  return sessionStorage.getItem(SESSION_KEY) === "authenticated";
};

export const logout = (): void => {
  sessionStorage.removeItem(SESSION_KEY);
};
