
function Contanier({text,amount}) {
  return (
    <div className="bg-gray-200 text-black dark:text-white dark:bg-gray-800 p-4 rounded-xl md:rounded-lg shadow-md w-24 h-32  md:w-42 md:h-24 m-4 flex flex-col items-start">
      <p>{text}</p>
      <p className="font-bold text-xl md:text-3xl">${amount}</p>
    </div>
  )
}

export default Contanier
