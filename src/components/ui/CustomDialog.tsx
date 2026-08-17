import { Dialog, DialogContent, DialogTitle } from "@mui/material";


export default function CustomDialog({isOpen, title, children}){

    return(
        <Dialog open={isOpen}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                {children}
            </DialogContent>
        </Dialog>
    )
}