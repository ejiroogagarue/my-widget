import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
const Widget = () => {
    const [open, setOpen] = useState(false);
    return (_jsx("div", { style: {
            fontFamily: "sans-serif",
            position: "fixed",
            bottom: "20px",
            right: "20px",
        }, children: open ? (_jsxs("div", { style: {
                width: 300,
                height: 400,
                background: "white",
                border: "1px solid #ccc",
                borderRadius: 10,
                padding: 10,
            }, children: [_jsx("h3", { children: "Booking Chat" }), _jsx("textarea", { style: { width: "100%", height: "70%" }, placeholder: "Type here...." }), _jsx("button", { style: { marginTop: 10 }, onClick: () => setOpen(false), children: "Close" })] })) : (_jsx("button", { onClick: () => setOpen(true), style: {
                background: "#0070f3",
                color: "white",
                padding: "12px 20px",
                border: "none",
                borderRadius: 50,
                cursor: "pointer",
            }, children: "\uD83D\uDCAC Chat" })) }));
};
export default Widget;
