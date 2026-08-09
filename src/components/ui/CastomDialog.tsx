import { Dialog, DialogContent, DialogTitle } from "@mui/material";



export default function CastomDialog({title, children, opened}) {
    

  return (
    <Dialog open={opened}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
            {children}
        </DialogContent>
    </Dialog>
  )
}
