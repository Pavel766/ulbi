import {useState} from "react";
import classes from './counter.module.scss'

export const Counter = () => {
    const [count, setCount] = useState(0);

    return <div>
        {count}
        <button  className={classes.btn} onClick={() => setCount(count + 1)}>+</button>
    </div>
}