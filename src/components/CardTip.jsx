//card to show the tip
const CardTip = ({ label }) => {
    return (
        <div className="bg-green-950 text-white rounded-lg text-center text-2xl w-max-[20px] h-max-[20px] flex justify-center items-center">
            {label}
        </div>
    )
}
export default CardTip;