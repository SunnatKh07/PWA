import { useState, FormEvent } from "react";
import { authenticate } from "../../utils/auth";
import styles from "./Login.module.css";

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    login: false,
    password: false,
  });

  const validateFields = (): boolean => {
    const errors = {
      login: !login.trim(),
      password: !password.trim(),
    };
    
    setFieldErrors(errors);
    
    if (errors.login || errors.password) {
      setError("Please fill in all fields");
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!validateFields()) {
      return;
    }

    if (authenticate(login, password)) {
      onLoginSuccess();
    } else {
      setError("Invalid login or password");
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <h2 className={styles.title}>Employee Login</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.fieldGroup}>
            <label htmlFor="login" className={styles.label}>
              Login
            </label>
            <input
              id="login"
              type="text"
              value={login}
              onChange={(e) => {
                setLogin(e.target.value);
                setFieldErrors((prev) => ({ ...prev, login: false }));
                setError("");
              }}
              className={`${styles.input} ${fieldErrors.login ? styles.inputError : ""}`}
              placeholder="Enter your login"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setFieldErrors((prev) => ({ ...prev, password: false }));
                setError("");
              }}
              className={`${styles.input} ${fieldErrors.password ? styles.inputError : ""}`}
              placeholder="Enter your password"
            />
          </div>

          {error && <div className={styles.errorMessage}>{error}</div>}

          <button type="submit" className={styles.loginButton}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};
