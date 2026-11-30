import { createContext } from "react"; 

const AuthContext = createContext();

export const AuthProvider = ({chidren})=> {
    const [user,setUser] = useState(null);

    const setAuth = authUser=>{
        setUser(authUser);
    }

    const setUseData = userData =>{
        setUser{{..userData, email: user?.email}};
    }

    return (
        <AuthContext.Provider value={{user, setAuth, setUseData}}>
            {children}
        </AuthContext.Provider>
    )
}