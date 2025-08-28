// Div to cards of tips
import CardTip from './CardTip';

const Tips = () => {
    return (
        <>
            <h2>Selecciona una opción:</h2>
            <div className='grid grid-cols-3 gap-3'>
                <CardTip label="5%" amount="5" />
                <CardTip label="10%" amount="10" />
                <CardTip label="15%" amount="15" />
                <CardTip label="25%" amount="25" />
                <CardTip label="50%" amount="50" />
                <CardTip label="100%" amount="100" />
            </div>
        </>
    )
}
export default Tips;