import { Dialog, DialogContent, DialogTitle } from "@mui/material";



export default function CustomDialog({isOpen, title, children}) {
  return (
    <Dialog open={isOpen}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5">
                {children}
            </form>
        </DialogContent>
    </Dialog>
  )
}
