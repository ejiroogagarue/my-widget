import { createRoot } from "react-dom/client";
import Widget from './Widget'
export function mountWidget(containerId: string): void{
    const container = document.getElementById(containerId);
    if(container) {
        const root = createRoot(container);
        root.render(<Widget/>);
    }
}
