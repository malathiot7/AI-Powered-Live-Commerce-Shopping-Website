
import React from 'react';
import { ButtonGroup, Button, makeStyles } from '@material-ui/core';

const useStyle = makeStyles({
    component: {
        marginTop: 30
    },
    button: {
        borderRadius: '50%'
    }
});

const GroupedButton = ({ counter, onIncrement, onDecrement }) => {
    const classes = useStyle();

    return (
        <ButtonGroup className={classes.component}>
            <Button
                className={classes.button}
                onClick={onDecrement}
                disabled={counter <= 1}
            >
                -
            </Button>

            <Button disabled>{counter}</Button>

            <Button
                className={classes.button}
                onClick={onIncrement}
            >
                +
            </Button>
        </ButtonGroup>
    );
};

export default GroupedButton;
