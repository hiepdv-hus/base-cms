import { jwtDecode } from "jwt-decode";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getAccountDetail } from "@/services/accountService";
import type { IAccountDetail } from "@/types";
import type { UserData } from "@/types";
import { isTokenValid } from "@/utils/token";
interface AuthContextProps {
  isAuthenticated: boolean;
  role: string | null;
  token: string | null;
  isChecking: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  userData: any;
  login: (token: string, role: string, id: number) => void;
  logout: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setUserData: (data: any) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [role, setRole] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserData | undefined>();

  // Initialize state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("authToken");
    const storeId = localStorage.getItem("authId");
    
    if (storedToken) {
      const isValid = isTokenValid(storedToken);
      
      if (isValid) {
        const decodedToken: { roles: string[]; sub: string } =
          jwtDecode(storedToken);
          
        if (storeId) {
          getAccountDetail(storeId)
            .then((res: IAccountDetail) => {
              setUserData({
                sub: decodedToken.sub,
                info: res,
              });
            })
            .catch(() => {
              setUserData({
                sub: decodedToken.sub,
                info: undefined,
              });
            });
        } else {
          setUserData({
            sub: decodedToken.sub,
            info: undefined,
          });
        }

        setToken(storedToken);
        setRole(decodedToken.roles[0]);
        setIsAuthenticated(true);
        setIsChecking(false);
      }
    }else{
      setIsChecking(false);
    }
  }, []);

  const login = (authToken: string, userRole: string, userId: number) => {
    setToken(authToken);
    setRole(userRole);
    setIsAuthenticated(true);

    // Save to localStorage
    localStorage.setItem("authToken", authToken);
    localStorage.setItem("authId", userId.toString());
    localStorage.setItem("authRole", userRole);
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setIsAuthenticated(false);

    // Clear localStorage
    localStorage.removeItem("authToken");
    localStorage.removeItem("authId");
    localStorage.removeItem("authRole");
  };

  
  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        role,
        token,
        userData,
        isChecking,
        login,
        logout,
        setUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
