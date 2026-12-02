import { useState } from "react";
import Hamburger from 'hamburger-react';

export default function HamburgerMenu(){
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Hamburger />
        </div>
    )
}