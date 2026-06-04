import React from 'react';
import { useMemo } from 'react';

function App({number}) {
    const sum = useMemo(() => {
        console.log('Calculating sum...');
        let total = 0;
        for (let i = 1; i <= number; i++) {
            total += i;
        }
        return total;
    }, [number]);
    return (<div>
            <h1>Sum of first {number} numbers is: {sum}</h1>
        </div>
    );
}

export default App;