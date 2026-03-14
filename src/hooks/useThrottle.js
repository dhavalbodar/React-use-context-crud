import { useEffect, useRef, useState } from "react";

function useThrottle(value, delay) {

    const [throttledValue, setThrottledValue] = useState(value);
    const lastExecuted = useRef(0);

    useEffect(() => {
        const now = Date.now();
        const timeElapsed = now - lastExecuted.current;
        const timeRemaining = delay - timeElapsed;

        const timerId = setTimeout(() => {
            setThrottledValue(value);
            lastExecuted.current = Date.now();
        }, Math.max(timeRemaining, 0));

        return () => clearTimeout(timerId);
    }, [value, delay]);

    return throttledValue;
}

export default useThrottle;