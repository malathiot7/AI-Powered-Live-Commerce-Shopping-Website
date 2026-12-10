
import {
    AppBar, Toolbar, makeStyles, Box, Typography,
    withStyles, IconButton, Drawer, List
} from '@material-ui/core';

import { Link } from 'react-router-dom';
import CustomButtons from './CustomButtons';
import Search from './Search';
import { Menu } from '@material-ui/icons';
import { useState } from 'react';

const useStyle = makeStyles(theme => ({
    header: {
        background: '#172554',
        height: 65
    },
    component: {
        marginLeft: '12%',
        lineHeight: 0,
        color: '#FFFFFF',
        textDecoration: 'none'
    },
    container: {
        display: 'flex'
    },
    list: {
        width: 250
    },
    menuButton: {
        display: 'none',
        [theme.breakpoints.down('sm')]: {
            display: 'block'
        }
    },
    customButtons: {
        margin: '0 5% 0 auto',
        [theme.breakpoints.down('sm')]: {
            display: 'none'
        }
    }
}));

const ToolBar = withStyles({
    root: {
        minHeight: 55
    }
})(Toolbar);

const Header = () => {
    const classes = useStyle();
    const [open, setOpen] = useState(false);

    const handleClose = () => setOpen(false);
    const handleOpen = () => setOpen(true);

    const list = () => (
        <Box className={classes.list} onClick={handleClose}>
            <List>
                <CustomButtons />
            </List>
        </Box>
    );

    return (
        <AppBar position="fixed" className={classes.header}>
            <ToolBar>
                <IconButton
                    color="inherit"
                    className={classes.menuButton}
                    onClick={handleOpen}
                >
                    <Menu />
                </IconButton>

                <Drawer open={open} onClose={handleClose}>
                    {list()}
                </Drawer>

                <Link to="/" className={classes.component}>
                    <Typography
                        variant="h5"
                        style={{ fontWeight: 'bold', color: '#FFFFFF' }}
                    >
                        ShopOn
                    </Typography>

                    <Typography
                        style={{ fontSize: '10px', color: '#FFFFFF' }}
                    >
                        Shop • Sell • Connect
                    </Typography>
                </Link>

                <Search />

                <span className={classes.customButtons}>
                    <CustomButtons />
                </span>
            </ToolBar>
        </AppBar>
    );
};

export default Header;

