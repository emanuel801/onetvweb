import AuthReducer from "./AuthReducer";
import { createContext, useEffect, useReducer } from "react";

const INITIAL_STATE = {
  user: JSON.parse(localStorage.getItem("user")) || 0,
  url: "local",
  isFetching: false,
  error: "",
};

export const AuthContext = createContext(INITIAL_STATE);

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);

  useEffect(() => {
    //console.log("inicio 2");
    //console.log(state.user);
    //console.log(state.url);
    //console.log("localstorage inicio");
    //console.log(localStorage.getItem("url"));

    localStorage.setItem("user", JSON.stringify(state.user));
     
  }, [state.user]);

  return (
    <AuthContext.Provider
      value={{                                                                                                                                                                                                                                                        
        user: state.user,
        url: state.url,
        isFetching: state.isFetching,
        error: state.error,
        dispatch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
