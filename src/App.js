import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Widget from './Widget';
function App() {
    return (_jsx(_Fragment, { children: _jsxs("div", { children: [_jsx("h1", { children: "Hello from App.tsx \uD83D\uDC4B" }), _jsx("p", { children: "This is your main app content." }), _jsx(Widget, {})] }) }));
}
export default App;
