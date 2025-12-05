


export default function Btn({setNum, num}) {
  return (
    <div>
           <button
        onClick={() => {
          setNum(num + 1);
        }}>+</button>

    </div>
  )
}
