import { useEffect } from "react";

function Component() {

    useEffect(() => {
        console.log('Компонент обновлен')
    }, [])
    // , []  - отрисовывается 1 раз при рендеринге
    
    return (
        <h1>Привет, Мир!</h1>
    )
}

export default Component;