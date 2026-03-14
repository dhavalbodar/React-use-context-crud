import { useEffect, useState } from "react";

function useDebounce(value, delay) {
    console.log("debounce rendered", value)
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {

        const timer = setTimeout(() => {
            console.log("debounce search called")
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timer);

    }, [value, delay]);

    return debouncedValue;
}

export default useDebounce;