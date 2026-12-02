import { useContext } from "react";
import PaperContext from "./paper.context";

function usePaperContext() {
    const context = useContext(PaperContext)
    if(!context)
        throw new Error("UsePaperContext must be used within UsePaperProvider")
    return context
}

export default usePaperContext