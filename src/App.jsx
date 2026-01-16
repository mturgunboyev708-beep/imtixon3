import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./store/themeSlice";

function App() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: isDark ? "black" : "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button onClick={() => dispatch(toggleTheme())}>
        button
      </button>
    </div>
  );
}

export default App;

