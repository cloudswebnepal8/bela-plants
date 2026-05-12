import { useEffect, useState } from "react"
import { Images } from "../data/images";

export default function Slider() {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(
                (prev) => (prev + 1) % Images.length
            )

        }, 3000);
        return () => clearInterval(interval)

    })

    return (
        <div className="relative right-1 h-70 w-full md:top-25 md:h-70 lg:h-96">
            <img src={Images[index].src} alt="logo" className="w-full h-full absolute transition-all rounded-2xl ease-in-out" />
        </div>
    )

}
